// All tools data — used by Home and routing

export const toolsData = [
  {
    category: 'Organize PDF',
    color: 'orange',
    icon: '🗂️',
    tools: [
      { id: 'merge',         name: 'Merge PDF',      icon: '🔗', desc: 'Combine multiple PDFs into one',       endpoint: '/api/pdf/merge',          multiple: true  },
      { id: 'split',         name: 'Split PDF',       icon: '✂️', desc: 'Separate pages into individual files', endpoint: '/api/pdf/split',          multiple: false },
      { id: 'remove-pages',  name: 'Remove Pages',   icon: '🗑️', desc: 'Delete specific pages from your PDF',  endpoint: '/api/pdf/remove-pages',   multiple: false },
      { id: 'extract-pages', name: 'Extract Pages',  icon: '📤', desc: 'Pull out selected pages as a new PDF', endpoint: '/api/pdf/extract-pages',  multiple: false },
      { id: 'organize',      name: 'Organize PDF',   icon: '📋', desc: 'Reorder and rearrange PDF pages',      endpoint: null,                      multiple: false },
      { id: 'scan-to-pdf',   name: 'Scan to PDF',    icon: '📸', desc: 'Convert scanned images to PDF',        endpoint: '/api/pdf/image-to-pdf',   multiple: true  },
    ],
  },
  {
    category: 'Optimize PDF',
    color: 'green',
    icon: '⚡',
    tools: [
      { id: 'compress',  name: 'Compress PDF', icon: '🗜️', desc: 'Reduce file size without quality loss',      endpoint: '/api/pdf/compress',  multiple: false },
      { id: 'repair',    name: 'Repair PDF',   icon: '🔧', desc: 'Fix corrupted or damaged PDF files',         endpoint: null,                 multiple: false },
      { id: 'ocr',       name: 'OCR PDF',      icon: '🔤', desc: 'Make scanned PDFs searchable with OCR',     endpoint: null,                 multiple: false },
    ],
  },
  {
    category: 'Convert to PDF',
    color: 'blue',
    icon: '📥',
    tools: [
      { id: 'jpg-to-pdf',        name: 'JPG to PDF',         icon: '🖼️', desc: 'Convert images to PDF',          endpoint: '/api/pdf/image-to-pdf', multiple: true  },
      { id: 'word-to-pdf',       name: 'WORD to PDF',        icon: '📝', desc: 'Convert .docx files to PDF',     endpoint: null,                    multiple: false },
      { id: 'ppt-to-pdf',        name: 'POWERPOINT to PDF',  icon: '📊', desc: 'Convert .pptx slides to PDF',    endpoint: null,                    multiple: false },
      { id: 'excel-to-pdf',      name: 'EXCEL to PDF',       icon: '📈', desc: 'Convert .xlsx sheets to PDF',    endpoint: null,                    multiple: false },
      { id: 'html-to-pdf',       name: 'HTML to PDF',        icon: '🌐', desc: 'Convert web pages to PDF',       endpoint: null,                    multiple: false },
    ],
  },
  {
    category: 'Convert from PDF',
    color: 'purple',
    icon: '📤',
    tools: [
      { id: 'pdf-to-jpg',        name: 'PDF to JPG',         icon: '🖼️', desc: 'Export PDF pages as images',    endpoint: '/api/pdf/pdf-to-image',  multiple: false },
      { id: 'pdf-to-word',       name: 'PDF to WORD',        icon: '📝', desc: 'Convert PDF to editable .docx', endpoint: null,                     multiple: false },
      { id: 'pdf-to-ppt',        name: 'PDF to POWERPOINT',  icon: '📊', desc: 'Turn PDF slides into .pptx',    endpoint: null,                     multiple: false },
      { id: 'pdf-to-excel',      name: 'PDF to EXCEL',       icon: '📈', desc: 'Extract PDF tables to .xlsx',   endpoint: null,                     multiple: false },
      { id: 'pdf-to-pdfa',       name: 'PDF to PDF/A',       icon: '📄', desc: 'Convert to archival PDF format',endpoint: null,                     multiple: false },
    ],
  },
  {
    category: 'Edit PDF',
    color: 'pink',
    icon: '✏️',
    tools: [
      { id: 'rotate',           name: 'Rotate PDF',         icon: '🔄', desc: 'Rotate pages to correct orientation', endpoint: '/api/pdf/rotate',           multiple: false },
      { id: 'add-page-numbers', name: 'Add Page Numbers',   icon: '🔢', desc: 'Insert numbered pages to your PDF',   endpoint: '/api/pdf/add-page-numbers', multiple: false },
      { id: 'add-watermark',    name: 'Add Watermark',      icon: '💧', desc: 'Stamp text watermark on pages',       endpoint: '/api/pdf/add-watermark',    multiple: false },
      { id: 'crop',             name: 'Crop PDF',           icon: '✂️', desc: 'Trim and resize PDF pages',           endpoint: null,                         multiple: false },
      { id: 'edit',             name: 'Edit PDF',           icon: '✏️', desc: 'Annotate, highlight and edit text',   endpoint: null,                         multiple: false },
    ],
  },
  {
    category: 'PDF Security',
    color: 'cyan',
    icon: '🔒',
    tools: [
      { id: 'unlock',  name: 'Unlock PDF',   icon: '🔓', desc: 'Remove password protection instantly',    endpoint: null,                 multiple: false },
      { id: 'protect', name: 'Protect PDF',  icon: '🔒', desc: 'Add password to secure your PDF',         endpoint: '/api/pdf/protect',   multiple: false },
      { id: 'sign',    name: 'Sign PDF',     icon: '✍️', desc: 'Add digital signature to documents',      endpoint: null,                 multiple: false },
      { id: 'redact',  name: 'Redact PDF',   icon: '⬛', desc: 'Permanently hide sensitive information',  endpoint: null,                 multiple: false },
      { id: 'compare', name: 'Compare PDF',  icon: '📋', desc: 'Spot differences between two PDFs',       endpoint: null,                 multiple: false },
    ],
  },
  {
    category: 'PDF Intelligence',
    color: 'yellow',
    icon: '🤖',
    tools: [
      { id: 'ai-summarizer', name: 'AI Summarizer',  icon: '🤖', desc: 'Get instant AI-powered document summary', endpoint: null, multiple: false },
      { id: 'translate',     name: 'Translate PDF',  icon: '🌍', desc: 'Translate PDF to any language with AI',   endpoint: null, multiple: false },
    ],
  },
];

// Color map for CSS variables
export const colorMap = {
  orange: 'var(--orange)',
  green:  'var(--green)',
  blue:   'var(--blue)',
  purple: 'var(--purple)',
  pink:   'var(--pink)',
  cyan:   'var(--cyan)',
  yellow: 'var(--yellow)',
};

// Find tool by id
export const findTool = (id) => {
  for (const cat of toolsData) {
    const t = cat.tools.find((t) => t.id === id);
    if (t) return { ...t, color: cat.color, category: cat.category };
  }
  return null;
};
