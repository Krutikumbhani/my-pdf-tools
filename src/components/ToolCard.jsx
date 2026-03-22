import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ToolCard.module.css';

const ToolCard = ({ tool, color }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/tool/${tool.id}`);
  };

  return (
    <div
      className={`${styles.card} ${styles[color]}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.icon}>{tool.icon}</div>
      <div className={styles.name}>{tool.name}</div>
      <div className={styles.desc}>{tool.desc}</div>
      <div className={styles.arrow}>→</div>
    </div>
  );
};

export default ToolCard;
