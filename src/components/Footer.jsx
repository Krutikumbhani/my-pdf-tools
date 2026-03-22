import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* CTA Banner */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2>Start using PDFMagic today.</h2>
          <p>No account needed. No software. Just results.</p>
        </div>
        <Link to="/" className={styles.bannerBtn}>Try All Tools Free →</Link>
      </div>

      {/* Footer Links */}
      <div className={styles.bottom}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>✦</div>
            PDF<span>Magic</span>
          </div>
          <p className={styles.tagline}>Every PDF tool you'll ever need. Free, fast & secure.</p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <h4>Tools</h4>
            <Link to="/tool/merge">Merge PDF</Link>
            <Link to="/tool/split">Split PDF</Link>
            <Link to="/tool/compress">Compress PDF</Link>
            <Link to="/tool/rotate">Rotate PDF</Link>
          </div>
          <div className={styles.linkGroup}>
            <h4>Convert</h4>
            <Link to="/tool/jpg-to-pdf">JPG to PDF</Link>
            <Link to="/tool/pdf-to-jpg">PDF to JPG</Link>
            <Link to="/tool/word-to-pdf">Word to PDF</Link>
            <Link to="/tool/add-watermark">Add Watermark</Link>
          </div>
          <div className={styles.linkGroup}>
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Use</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        <p>© {new Date().getFullYear()} PDFMagic. All rights reserved.</p>
        <p>Built with ❤️ using React & Node.js</p>
      </div>
    </footer>
  );
};

export default Footer;
