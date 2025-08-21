import clsx from 'clsx';
import styles from './ActivitySection.css';

export const ActivitySection = ({
  activityLog,
}: {
  activityLog: ActivityLog[];
}) => {
  return (
    <div className={styles.activitySection}>
      <h2 className={styles.sectionTitle}>📋 История действий</h2>
      <div className={styles.activityLog}>
        {activityLog.length === 0 ? (
          <div className={styles.emptyLog}>Действий пока нет</div>
        ) : (
          activityLog.map((activity) => (
            <div
              key={activity.id}
              className={clsx(
                {
                  [styles.activityItemOccupation]:
                    activity.type === 'occupation',
                  [styles.activityItemFree]: activity.type === 'free',
                },
                styles.activityItem
              )}
            >
              <div className={styles.activityMessage}>{activity.message}</div>
              <div className={styles.activityTime}>
                {activity.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
