import React from 'react';
import ToolCard from './ToolCard';
import styles from './CategoryBlock.module.css';

const CategoryBlock = ({ category, color, icon, tools }) => {
  return (
    <div className={`${styles.block} ${styles[color]}`}>
      <div className={styles.header}>
        <div className={styles.pill}>
          <span className={styles.dot}></span>
          <span>{icon}</span>
          {category}
        </div>
      </div>
      <div className={styles.grid}>
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} color={color} />
        ))}
      </div>
    </div>
  );
};

export default CategoryBlock;
