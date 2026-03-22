import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import FileUploader from '../components/FileUploader';
import { findTool, toolsData } from '../data/tools';
import styles from './ToolPage.module.css';

// Extra options for tools that need them
const ToolOptions = ({ toolId, options, setOptions, color }) => {
  if (toolId === 'remove-pages' || toolId === 'extract-pages') {
    return (
      <div className={`${styles.optionBox} ${styles[color]}`}>
        <label>Enter page numbers (comma separated, e.g. 1,3,5)</label>
        <input
          type="text"
          placeholder="1, 3, 5"
          value={options.pages || ''}
          onChange={(e) => setOptions({ ...options, pages: e.target.value })}
        />
      </div>
    );
  }

  if (toolId === 'rotate') {
    return (
      <div className={`${styles.optionBox} ${styles[color]}`}>
        <label>Rotation Angle</label>
        <div className={styles.angleButtons}>
          {[90, 180, 270].map((a) => (
            <button
              key={a}
              className={`${styles.angleBtn} ${options.angle === a ? styles.active : ''} ${styles[color]}`}
              onClick={() => setOptions({ ...options, angle: a })}
            >
              🔄 {a}°
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (toolId === 'add-watermark') {
    return (
      <div className={`${styles.optionBox} ${styles[color]}`}>
        <label>Watermark Text</label>
        <input
          type="text"
          placeholder="CONFIDENTIAL"
          value={options.text || ''}
          onChange={(e) => setOptions({ ...options, text: e.target.value })}
        />
      </div>
    );
  }

  return null;
};

const ToolPage = () => {
  const { toolId } = useParams();
  const tool = findTool(toolId);

  const [files, setFiles] = useState([]);
  const [options, setOptions] = useState({ angle: 90 });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!tool) {
    return (
      <div className={styles.notFound}>
        <span>😕</span>
        <h2>Tool not found</h2>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  const color = tool.color;

  // Accept types based on tool
  const isImageTool = ['jpg-to-pdf', 'scan-to-pdf'].includes(toolId);
  const acceptTypes = isImageTool
    ? { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }
    : { 'application/pdf': ['.pdf'] };

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setResult(null);
  };

  const handleProcess = async () => {
    if (files.length === 0) {
      toast.error('Please upload a file first!');
      return;
    }

    if (!tool.endpoint) {
      toast.error('This tool is coming soon! 🚧');
      return;
    }

    // Validate options
    if ((toolId === 'remove-pages' || toolId === 'extract-pages') && !options.pages) {
      toast.error('Please enter page numbers!');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();

      // Attach files
      if (tool.multiple) {
        files.forEach((f) => formData.append('files', f));
      } else {
        formData.append('file', files[0]);
      }

      // Attach options
      if (options.pages) formData.append('pages', options.pages);
      if (options.angle) formData.append('angle', options.angle);
      if (options.text)  formData.append('text', options.text);

      const response = await axios.post(tool.endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setResult(response.data);
      toast.success(response.data.message || 'Done! 🎉');
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setResult(null);
    setOptions({ angle: 90 });
  };

  // Related tools (same category, exclude current)
  const relatedCategory = toolsData.find((c) => c.color === color);
  const relatedTools = relatedCategory?.tools.filter((t) => t.id !== toolId).slice(0, 4) || [];

  return (
    <main className={styles.page}>
      <div className={styles.ambient}></div>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span>›</span>
        <span className={`${styles.crumbCat} ${styles[color]}`}>{tool.category}</span>
        <span>›</span>
        <span>{tool.name}</span>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <div className={`${styles.toolIcon} ${styles[color]}`}>{tool.icon}</div>
        <div>
          <h1 className={styles.toolName}>{tool.name}</h1>
          <p className={styles.toolDesc}>{tool.desc}</p>
        </div>
      </div>

      {/* Main Card */}
      <div className={`${styles.card} ${styles[color]}`}>

        {/* Step 1: Upload */}
        <div className={styles.step}>
          <div className={`${styles.stepNum} ${styles[color]}`}>1</div>
          <div className={styles.stepContent}>
            <h3>Upload {tool.multiple ? 'files' : 'file'}</h3>
            <FileUploader
              onFilesSelected={handleFilesSelected}
              multiple={tool.multiple}
              accept={acceptTypes}
              color={color}
            />
          </div>
        </div>

        {/* Step 2: Options (if applicable) */}
        <ToolOptions
          toolId={toolId}
          options={options}
          setOptions={setOptions}
          color={color}
        />

        {/* Step 3: Process */}
        {!result && (
          <div className={styles.actions}>
            <button
              className={`${styles.processBtn} ${styles[color]} ${loading ? styles.loading : ''}`}
              onClick={handleProcess}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className={styles.spinner}></span>
                  Processing...
                </>
              ) : (
                <>✨ {tool.name}</>
              )}
            </button>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className={`${styles.result} ${styles[color]}`}>
            <div className={styles.resultIcon}>🎉</div>
            <h3>Done!</h3>
            <p>{result.message}</p>

            {/* Single download */}
            {result.url && (
              <a
                href={result.url}
                download
                className={`${styles.downloadBtn} ${styles[color]}`}
              >
                ⬇️ Download File
              </a>
            )}

            {/* Multiple downloads (split result) */}
            {result.urls && (
              <div className={styles.multiDownloads}>
                {result.urls.map((item) => (
                  <a
                    key={item.page}
                    href={item.url}
                    download
                    className={`${styles.downloadBtnSmall} ${styles[color]}`}
                  >
                    ⬇️ Page {item.page}
                  </a>
                ))}
              </div>
            )}

            <button className={styles.resetBtn} onClick={handleReset}>
              🔄 Process Another File
            </button>
          </div>
        )}
      </div>

      {/* Features */}
      <div className={styles.features}>
        {[
          { icon: '🔒', title: 'Secure', desc: 'Files deleted after 5 minutes' },
          { icon: '⚡', title: 'Fast', desc: 'Processing in seconds' },
          { icon: '🆓', title: 'Free', desc: 'No signup required' },
        ].map((f) => (
          <div key={f.title} className={styles.featureItem}>
            <span>{f.icon}</span>
            <div>
              <strong>{f.title}</strong>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <div className={styles.related}>
          <h3>Related Tools</h3>
          <div className={styles.relatedGrid}>
            {relatedTools.map((t) => (
              <Link
                key={t.id}
                to={`/tool/${t.id}`}
                className={`${styles.relatedCard} ${styles[color]}`}
              >
                <span>{t.icon}</span>
                <div>
                  <strong>{t.name}</strong>
                  <p>{t.desc}</p>
                </div>
                <span className={styles.relatedArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};

export default ToolPage;
