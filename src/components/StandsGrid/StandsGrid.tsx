import clsx from 'clsx';
import styles from './StandsGrid.css';
import { convertToReadable } from '../../utils/utils';
import { Button } from '../Button/Button';
import { BUTTON_STATUS } from '../../consts/consts';

export const StandsGrid = ({
  stands,
  freeStand,
  openModal,
}: {
  stands: Stand[];
  freeStand: (standId: number) => Promise<void>;
  openModal: (stand: Stand) => void;
}) => {
  return (
    <div className={styles.standsGrid}>
      {stands.map((stand) => (
        <div
          key={stand.id}
          className={clsx(
            {
              [styles.standCardFreely]: stand.status === 'свободен',
              [styles.standCardTaken]: stand.status === 'занят',
            },
            styles.standCard
          )}
        >
          <div className={styles.standHeader}>
            <h3 className={styles.standName}>{stand.name}</h3>
            <span
              className={clsx(
                {
                  [styles.statusBadgeFreely]: stand.status === 'свободен',
                  [styles.statusBadgeTaken]: stand.status === 'занят',
                },
                styles.statusBadge
              )}
            >
              {stand.status}
            </span>
          </div>

          {stand.status === 'занят' ? (
            <div className={styles.standInfo}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>👤 Занято:</span>
                <span className={styles.infoValue}>{stand.occupiedBy}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>🕒 Время:</span>
                <span className={styles.infoValue}>
                  {convertToReadable(stand.occupiedAt?.toString())}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>🎯 Цель:</span>
                <span className={styles.infoValue}>{stand.purpose}</span>
              </div>
              <Button
                onClick={() => freeStand(stand.id)}
                type={BUTTON_STATUS.FREE}
              >
                🗑️ Освободить
              </Button>
            </div>
          ) : (
            <div className={styles.standInfo}>
              <div className={styles.freeText}>✅ Стенд свободен</div>
              <Button
                onClick={() => openModal(stand)}
                type={BUTTON_STATUS.OCCUPY}
              >
                📌 Занять стенд
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
