# PDFMagic 🪄

> A complete PDF tools website built with React + Node.js

## 🚀 Quick Start

### 1. Clone the repo
```bash
git clone https://github.com/Krutikumbhani/my-pdf-tools.git
cd my-pdf-tools
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Backend runs on: http://localhost:5000

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

---

## 📁 Project Structure

```
my-pdf-tools/
├── frontend/                   # React App
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── ToolCard.jsx
│       │   ├── CategoryBlock.jsx
│       │   └── FileUploader.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   └── ToolPage.jsx
│       ├── data/
│       │   └── tools.js
│       └── styles/
│           └── global.css
│
└── backend/                    # Node.js + Express
    ├── controllers/
    │   └── pdfController.js
    ├── routes/
    │   └── pdfRoutes.js
    ├── middleware/
    │   └── upload.js
    ├── uploads/               # Temp files (auto-deleted)
    └── server.js
```

---

## 🛠️ Working Tools

| Tool | Status |
|------|--------|
| Merge PDF | ✅ Working |
| Split PDF | ✅ Working |
| Remove Pages | ✅ Working |
| Extract Pages | ✅ Working |
| Rotate PDF | ✅ Working |
| Add Page Numbers | ✅ Working |
| Add Watermark | ✅ Working |
| JPG to PDF | ✅ Working |
| Protect PDF | ✅ Working |
| Compress PDF | 🚧 Coming Soon |
| Word to PDF | 🚧 Coming Soon |
| OCR PDF | 🚧 Coming Soon |

---

## 🌐 Deploy

- **Frontend**: Vercel (connect GitHub repo)
- **Backend**: Render (connect GitHub repo, start command: `node server.js`)

---

Built with ❤️ by Kruti Kumbhani
