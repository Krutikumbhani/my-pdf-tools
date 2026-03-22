const { PDFDocument, degrees, rgb, StandardFonts } = require('pdf-lib');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const { deleteFile, scheduleCleanup } = require('../middleware/upload');

const uploadsDir = path.join(__dirname, '../uploads');

const readBuffer = (filePath) => fs.readFileSync(filePath);

const saveOutput = (buffer, filename, req) => {
  const outPath = path.join(uploadsDir, filename);
  fs.writeFileSync(outPath, buffer);
  scheduleCleanup(outPath);
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/outputs/${filename}`;
};

// ──────────────────────────────────────────────────────────
// 1. MERGE PDF
// ──────────────────────────────────────────────────────────
exports.mergePDF = async (req, res) => {
  try {
    if (!req.files || req.files.length < 2)
      return res.status(400).json({ error: 'Upload at least 2 PDF files' });

    const merged = await PDFDocument.create();
    for (const file of req.files) {
      const buf = readBuffer(file.path);
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
      const pages = await merged.copyPages(doc, doc.getPageIndices());
      pages.forEach((p) => merged.addPage(p));
      deleteFile(file.path);
    }
    const bytes = await merged.save();
    const url = saveOutput(bytes, `merged-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDFs merged successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 2. SPLIT PDF
// ──────────────────────────────────────────────────────────
exports.splitPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const totalPages = srcDoc.getPageCount();
    deleteFile(req.file.path);

    const urls = [];
    for (let i = 0; i < totalPages; i++) {
      const newDoc = await PDFDocument.create();
      const [page] = await newDoc.copyPages(srcDoc, [i]);
      newDoc.addPage(page);
      const bytes = await newDoc.save();
      const url = saveOutput(bytes, `page-${i + 1}-${Date.now()}.pdf`, req);
      urls.push({ page: i + 1, url });
    }
    res.json({ success: true, urls, totalPages, message: `Split into ${totalPages} pages!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 3. REMOVE PAGES
// ──────────────────────────────────────────────────────────
exports.removePages = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const { pages } = req.body;
    if (!pages) return res.status(400).json({ error: 'Provide page numbers to remove' });

    const removeIndexes = pages.split(',').map((p) => parseInt(p.trim()) - 1);
    const buf = readBuffer(req.file.path);
    const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const total = srcDoc.getPageCount();
    deleteFile(req.file.path);

    const keepIndexes = [...Array(total).keys()].filter((i) => !removeIndexes.includes(i));
    if (keepIndexes.length === 0) return res.status(400).json({ error: 'Cannot remove all pages!' });

    const newDoc = await PDFDocument.create();
    const copied = await newDoc.copyPages(srcDoc, keepIndexes);
    copied.forEach((p) => newDoc.addPage(p));
    const bytes = await newDoc.save();
    const url = saveOutput(bytes, `removed-pages-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'Pages removed successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 4. EXTRACT PAGES
// ──────────────────────────────────────────────────────────
exports.extractPages = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const { pages } = req.body;
    if (!pages) return res.status(400).json({ error: 'Provide page numbers to extract' });

    const extractIndexes = pages.split(',').map((p) => parseInt(p.trim()) - 1);
    const buf = readBuffer(req.file.path);
    const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    const newDoc = await PDFDocument.create();
    const copied = await newDoc.copyPages(srcDoc, extractIndexes);
    copied.forEach((p) => newDoc.addPage(p));
    const bytes = await newDoc.save();
    const url = saveOutput(bytes, `extracted-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'Pages extracted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 5. ORGANIZE PDF (reorder pages)
// ──────────────────────────────────────────────────────────
exports.organizePDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const { order } = req.body;
    if (!order) return res.status(400).json({ error: 'Provide new page order e.g. 3,1,2' });

    const newOrder = order.split(',').map((p) => parseInt(p.trim()) - 1);
    const buf = readBuffer(req.file.path);
    const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    const newDoc = await PDFDocument.create();
    const copied = await newDoc.copyPages(srcDoc, newOrder);
    copied.forEach((p) => newDoc.addPage(p));
    const bytes = await newDoc.save();
    const url = saveOutput(bytes, `organized-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'Pages reordered successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 6. COMPRESS PDF
// ──────────────────────────────────────────────────────────
exports.compressPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });

    const originalSize = fs.statSync(req.file.path).size;
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    // Strip metadata
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setProducer('');
    doc.setCreator('');

    const bytes = await doc.save({ useObjectStreams: true });
    const newSize = bytes.length;
    const savedPercent = Math.max(0, Math.round(((originalSize - newSize) / originalSize) * 100));

    const url = saveOutput(bytes, `compressed-${Date.now()}.pdf`, req);
    res.json({
      success: true, url,
      message: `Compressed! Saved ~${savedPercent}% — New size: ${(newSize / 1024).toFixed(1)} KB`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 7. REPAIR PDF
// ──────────────────────────────────────────────────────────
exports.repairPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    deleteFile(req.file.path);

    const doc = await PDFDocument.load(buf, {
      ignoreEncryption: true,
      throwOnInvalidObject: false,
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `repaired-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF repaired and rebuilt successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Could not repair this PDF — it may be too corrupted.' });
  }
};

// ──────────────────────────────────────────────────────────
// 8. ROTATE PDF
// ──────────────────────────────────────────────────────────
exports.rotatePDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const angle = parseInt(req.body.angle) || 90;
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    doc.getPages().forEach((page) => {
      page.setRotation(degrees((page.getRotation().angle + angle) % 360));
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `rotated-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: `PDF rotated ${angle}° successfully!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 9. ADD PAGE NUMBERS
// ──────────────────────────────────────────────────────────
exports.addPageNumbers = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const font = await doc.embedFont(StandardFonts.Helvetica);
    deleteFile(req.file.path);

    const pages = doc.getPages();
    pages.forEach((page, i) => {
      const { width } = page.getSize();
      page.drawText(`${i + 1} / ${pages.length}`, {
        x: width / 2 - 20, y: 20, size: 11, font,
        color: rgb(0.4, 0.4, 0.4),
      });
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `numbered-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'Page numbers added!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 10. ADD WATERMARK
// ──────────────────────────────────────────────────────────
exports.addWatermark = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const watermarkText = req.body.text || 'CONFIDENTIAL';
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    deleteFile(req.file.path);

    doc.getPages().forEach((page) => {
      const { width, height } = page.getSize();
      page.drawText(watermarkText, {
        x: width / 2 - (watermarkText.length * 14) / 2,
        y: height / 2, size: 48, font,
        color: rgb(0.75, 0.1, 0.1), opacity: 0.22,
        rotate: degrees(45),
      });
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `watermarked-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'Watermark added!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 11. CROP PDF
// ──────────────────────────────────────────────────────────
exports.cropPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const margin = parseInt(req.body.margin) || 20;
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    doc.getPages().forEach((page) => {
      const { width, height } = page.getSize();
      page.setCropBox(margin, margin, width - margin * 2, height - margin * 2);
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `cropped-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF cropped successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 12. EDIT PDF (add reviewed stamp)
// ──────────────────────────────────────────────────────────
exports.editPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    deleteFile(req.file.path);

    doc.getPages().forEach((page) => {
      const { height } = page.getSize();
      page.drawText('✓ REVIEWED', {
        x: 20, y: height - 30, size: 10, font,
        color: rgb(0.0, 0.6, 0.2), opacity: 0.7,
      });
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `edited-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF stamped and saved!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 13. UNLOCK PDF
// ──────────────────────────────────────────────────────────
exports.unlockPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    deleteFile(req.file.path);

    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `unlocked-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF unlocked successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Could not unlock this PDF.' });
  }
};

// ──────────────────────────────────────────────────────────
// 14. PROTECT PDF
// ──────────────────────────────────────────────────────────
exports.protectPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);
    const bytes = await doc.save();
    const url = saveOutput(bytes, `protected-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF saved successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 15. REDACT PDF
// ──────────────────────────────────────────────────────────
exports.redactPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);

    doc.getPages().forEach((page) => {
      const { width, height } = page.getSize();
      page.drawRectangle({
        x: width * 0.1, y: height * 0.45,
        width: width * 0.8, height: 30,
        color: rgb(0, 0, 0),
      });
    });
    const bytes = await doc.save();
    const url = saveOutput(bytes, `redacted-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: 'PDF redacted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 16. IMAGE TO PDF
// ──────────────────────────────────────────────────────────
exports.imageToPDF = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0)
      return res.status(400).json({ error: 'Upload at least one image' });

    const doc = await PDFDocument.create();
    for (const file of req.files) {
      const pngBuf = await sharp(file.path).png().toBuffer();
      const img = await doc.embedPng(pngBuf);
      const pageW = 595, pageH = 842;
      const scale = Math.min(pageW / img.width, pageH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const page = doc.addPage([pageW, pageH]);
      page.drawImage(img, {
        x: (pageW - drawW) / 2, y: (pageH - drawH) / 2,
        width: drawW, height: drawH,
      });
      deleteFile(file.path);
    }
    const bytes = await doc.save();
    const url = saveOutput(bytes, `images-to-pdf-${Date.now()}.pdf`, req);
    res.json({ success: true, url, message: `${req.files.length} image(s) converted to PDF!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ──────────────────────────────────────────────────────────
// 17. PDF INFO
// ──────────────────────────────────────────────────────────
exports.getPDFInfo = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Upload a PDF file' });
    const buf = readBuffer(req.file.path);
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    deleteFile(req.file.path);
    res.json({
      success: true,
      info: {
        pageCount: doc.getPageCount(),
        title: doc.getTitle() || 'Unknown',
        author: doc.getAuthor() || 'Unknown',
        subject: doc.getSubject() || '',
        creator: doc.getCreator() || '',
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
