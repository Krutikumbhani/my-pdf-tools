import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import styles from './FileUploader.module.css';

const FileUploader = ({ onFilesSelected, multiple = false, accept = { 'application/pdf': ['.pdf'] }, color = 'orange' }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFilesSelected(acceptedFiles);
    }
  }, [onFilesSelected]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    multiple,
    accept,
  });

  return (
    <div className={styles.wrapper}>
      <div
        {...getRootProps()}
        className={`${styles.dropzone} ${styles[color]} ${isDragActive ? styles.active : ''} ${acceptedFiles.length > 0 ? styles.hasFiles : ''}`}
      >
        <input {...getInputProps()} />

        {acceptedFiles.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.uploadIcon}>
              {isDragActive ? '📂' : '☁️'}
            </div>
            <p className={styles.mainText}>
              {isDragActive ? 'Drop files here...' : 'Drag & drop files here'}
            </p>
            <p className={styles.subText}>or click to browse from your computer</p>
            <div className={styles.badge}>
              {multiple ? 'Multiple files supported' : 'Single file'} • Max 50MB
            </div>
          </div>
        ) : (
          <div className={styles.fileList}>
            <div className={styles.filesIcon}>✅</div>
            <p className={styles.mainText}>{acceptedFiles.length} file{acceptedFiles.length > 1 ? 's' : ''} selected</p>
            <ul className={styles.files}>
              {acceptedFiles.map((file, i) => (
                <li key={i} className={styles.fileItem}>
                  <span className={styles.fileIcon}>📄</span>
                  <span className={styles.fileName}>{file.name}</span>
                  <span className={styles.fileSize}>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                </li>
              ))}
            </ul>
            <p className={styles.changeText}>Click to change files</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
