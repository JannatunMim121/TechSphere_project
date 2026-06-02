import React from 'react';
import { FiGrid, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import styles from './PlaceholderRoutine.module.css';

const ROUTINE_MAKER_URL = 'http://localhost:4000';

const RoutineMaker = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className="text-headline-medium"><FiGrid /> Routine Maker</h1>
        <p className="text-body-medium">Design and manage class schedules, rooms, and sections.</p>
      </div>

      <div className={styles.redirectCard}>
        <div className={styles.redirectIcon}>
          <FiGrid size={48} />
        </div>
        <h2>Open Routine Maker</h2>
        <p>Launch the dedicated Routine Maker tool to create, edit, and manage your teaching schedules.</p>
        <a
          href={ROUTINE_MAKER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.launchBtn}
        >
          Launch Routine Maker <FiExternalLink size={18} />
        </a>
        <p className={styles.redirectHint}>
          The Routine Maker will open in a new tab. <FiArrowRight size={14} />
        </p>
      </div>
    </div>
  );
};

export default RoutineMaker;