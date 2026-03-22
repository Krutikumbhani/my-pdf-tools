const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/upload');
const ctrl = require('../controllers/pdfController');

// ── Organize ─────────────────────────────────────────────
router.post('/merge',            upload.array('files', 20), ctrl.mergePDF);
router.post('/split',            upload.single('file'),     ctrl.splitPDF);
router.post('/remove-pages',     upload.single('file'),     ctrl.removePages);
router.post('/extract-pages',    upload.single('file'),     ctrl.extractPages);
router.post('/organize',         upload.single('file'),     ctrl.organizePDF);

// ── Optimize ─────────────────────────────────────────────
router.post('/compress',         upload.single('file'),     ctrl.compressPDF);
router.post('/repair',           upload.single('file'),     ctrl.repairPDF);

// ── Edit ─────────────────────────────────────────────────
router.post('/rotate',           upload.single('file'),     ctrl.rotatePDF);
router.post('/add-page-numbers', upload.single('file'),     ctrl.addPageNumbers);
router.post('/add-watermark',    upload.single('file'),     ctrl.addWatermark);
router.post('/crop',             upload.single('file'),     ctrl.cropPDF);
router.post('/edit',             upload.single('file'),     ctrl.editPDF);

// ── Security ─────────────────────────────────────────────
router.post('/unlock',           upload.single('file'),     ctrl.unlockPDF);
router.post('/protect',          upload.single('file'),     ctrl.protectPDF);
router.post('/redact',           upload.single('file'),     ctrl.redactPDF);

// ── Convert ──────────────────────────────────────────────
router.post('/image-to-pdf',     upload.array('files', 20), ctrl.imageToPDF);

// ── Info ─────────────────────────────────────────────────
router.post('/info',             upload.single('file'),     ctrl.getPDFInfo);

module.exports = router;
