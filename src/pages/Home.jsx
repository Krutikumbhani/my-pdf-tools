import React, { useState } from 'react';
import CategoryBlock from '../components/CategoryBlock';
import { toolsData } from '../data/tools';
import styles from './Home.module.css';

const Home = () => {
  const [search, setSearch] = useState('');

  // Filter tools based on search
  const filteredData = search.trim()
    ? toolsData.map((cat) => ({
        ...cat,
        tools: cat.tools.filter((t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.desc.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter((cat) => cat.tools.length > 0)
    : toolsData;

  return (
    <main>
      {/* Ambient blobs */}
      <div className={styles.ambient1}></div>
      <div className={styles.ambient2}></div>
      <div className={styles.ambient3}></div>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          25+ PDF Tools — All Free
        </div>

        <h1 className={styles.title}>
          Every PDF Tool<br />
          You'll <span className={styles.highlight}>Ever Need.</span>
        </h1>

        <p className={styles.subtitle}>
          Merge, split, compress, convert and edit PDFs in seconds.
          No signup. No software. 100% in your browser.
        </p>

        {/* Search */}
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search a tool... e.g. Merge PDF"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[
            { num: '25+',  label: 'PDF Tools' },
            { num: '10M+', label: 'Files Processed' },
            { num: '100%', label: 'Free to Use' },
            { num: '0',    label: 'Signup Required' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOOLS ── */}
      <section className={styles.toolsSection}>
        {filteredData.length === 0 ? (
          <div className={styles.noResults}>
            <span>🔍</span>
            <p>No tools found for "<strong>{search}</strong>"</p>
            <button onClick={() => setSearch('')}>Clear Search</button>
          </div>
        ) : (
          filteredData.map((cat, i) => (
            <React.Fragment key={cat.category}>
              <CategoryBlock
                category={cat.category}
                color={cat.color}
                icon={cat.icon}
                tools={cat.tools}
              />
              {i < filteredData.length - 1 && (
                <div className={styles.divider}></div>
              )}
            </React.Fragment>
          ))
        )}
      </section>
    </main>
  );
};

export default Home;
