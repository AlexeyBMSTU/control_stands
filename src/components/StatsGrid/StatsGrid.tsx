import clsx from 'clsx';
import styles from './StatsGrid.css';

export const StatsGrid = ({ stands }: { stands: Stand[] }) => {
  const freeStandsCount = stands.filter((s) => s.status === 'свободен').length;
  const occupiedStandsCount = stands.filter((s) => s.status === 'занят').length;
  const uniqueUsers = new Set(
    stands.filter((s) => s.occupiedBy).map((s) => s.occupiedBy)
  ).size;

  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <div className={clsx(styles.statNumber, styles.textGreen)}>
          {freeStandsCount}
        </div>
        <div className={styles.statLabel}>Свободно</div>
      </div>
      <div className={styles.statCard}>
        <div className={clsx(styles.statNumber, styles.textRed)}>
          {occupiedStandsCount}
        </div>
        <div className={styles.statLabel}>Занято</div>
      </div>
      <div className={styles.statCard}>
        <div className={clsx(styles.statNumber, styles.textBlue)}>
          {stands.length}
        </div>
        <div className={styles.statLabel}>Всего стендов</div>
      </div>
      <div className={styles.statCard}>
        <div className={clsx(styles.statNumber, styles.textPurple)}>
          {uniqueUsers}
        </div>
        <div className={styles.statLabel}>Активных пользователей</div>
      </div>
    </div>
  );
};
