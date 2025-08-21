import styles from './Navbar.css';

export const Navbar = ({ standLength }: { standLength: number }) => {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>🎯 Система управления стендами</h1>
      <p className={styles.subtitle}>
        Отслеживание статуса {standLength} стендов в реальном времени
      </p>
    </div>
  );
};
