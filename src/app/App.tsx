import React, { useState, useEffect } from 'react';
import styles from './App.css';
import clsx from 'clsx';

type StandStatus = 'свободен' | 'занят';
type ActivityType = 'occupation' | 'free';

interface Stand {
  id: number;
  name: string;
  status: StandStatus;
  occupiedBy: string | null;
  occupiedAt: Date | null;
  purpose: string | null;
}

interface ActivityLog {
  id: string;
  message: string;
  type: ActivityType;
  timestamp: Date;
}

interface ModalState {
  isOpen: boolean;
  standId: number | null;
  standName: string;
}

const convertToReadable = (iso?: string) => {
  if (!iso) {
    return;
  }
  const dateObject = new Date(iso);
  const readableDate = dateObject.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const readableTime = dateObject.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return [readableDate, ' ', readableTime];
}

const App: React.FC = () => {
  const [stands, setStands] = useState<Stand[]>([]);
  const [modal, setModal] = useState<ModalState>({ 
    isOpen: false, 
    standId: null, 
    standName: '' 
  });
  const [userName, setUserName] = useState<string>('');
  const [usagePurpose, setUsagePurpose] = useState<string>('');
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const standsResponse = await fetch('http://localhost:3001/api/stands');
        const standsData = await standsResponse.json();
        setStands(standsData);

        const activityResponse = await fetch('http://localhost:3001/api/stands/activity');
        const activityData = await activityResponse.json();
        setActivityLog(activityData.map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        })));
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
      }
    };
    fetchData();

    const intervalId = setInterval(fetchData, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const openModal = (stand: Stand): void => {
    setModal({
      isOpen: true,
      standId: stand.id,
      standName: stand.name
    });
  };

  const closeModal = (): void => {
    setModal({ isOpen: false, standId: null, standName: '' });
    setUserName('');
    setUsagePurpose('');
  };

  const occupyStand = async (): Promise<void> => {
    if (!modal.standId || !userName.trim()) return;

    const response = await fetch(`http://localhost:3001/api/stands/${modal.standId}/occupy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userName: userName.trim(),
        purpose: usagePurpose.trim() || 'Не указана'
      }),
    });

    if (response.ok) {
      const updatedStand = await response.json();
      setStands(prevStands => 
        prevStands.map(stand => 
          stand.id === updatedStand.id ? updatedStand : stand
        )
      );
      const activityResponse = await fetch('http://localhost:3001/api/stands/activity');
      const activityData = await activityResponse.json();
      setActivityLog(activityData.map((log: any) => ({
        ...log,
        timestamp: new Date(log.timestamp)
      })));
      closeModal();
    } else {
      console.error('Ошибка при занятии стенда:', await response.text());
    }
  };

  const freeStand = async (standId: number): Promise<void> => {
    const response = await fetch(`http://localhost:3001/api/stands/${standId}/free`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userName: stands.find(s => s.id === standId)?.occupiedBy || null
      }),
    });

    if (response.ok) {
      const updatedStand = await response.json();
      setStands(prevStands => 
        prevStands.map(s => 
          s.id === updatedStand.id ? updatedStand : s
        )
      );
      const activityResponse = await fetch('http://localhost:3001/api/stands/activity');
      const activityData = await activityResponse.json();
      setActivityLog(activityData.map((log: any) => ({
        ...log,
        timestamp: new Date(log.timestamp)
      })));
    } else {
      console.error('Ошибка при освобождении стенда:', await response.text());
    }
  };

  const freeStandsCount = stands.filter(s => s.status === 'свободен').length;
  const occupiedStandsCount = stands.filter(s => s.status === 'занят').length;
  const uniqueUsers = new Set(stands.filter(s => s.occupiedBy).map(s => s.occupiedBy)).size;

  return (
    <div className={styles.standManagement}>
      <div className={styles.header}>
        <h1 className={styles.title}>🎯 Система управления стендами</h1>
        <p className={styles.subtitle}>Отслеживание статуса 10 стендов в реальном времени</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={clsx(styles.statNumber, styles.textGreen)}>{freeStandsCount}</div>
          <div className={styles.statLabel}>Свободно</div>
        </div>
        <div className={styles.statCard}>
          <div className={clsx(styles.statNumber, styles.textRed)}>{occupiedStandsCount}</div>
          <div className={styles.statLabel}>Занято</div>
        </div>
        <div className={styles.statCard}>
          <div className={clsx(styles.statNumber, styles.textBlue)}>{stands.length}</div>
          <div className={styles.statLabel}>Всего стендов</div>
        </div>
        <div className={styles.statCard}>
          <div className={clsx(styles.statNumber, styles.textPurple)}>{uniqueUsers}</div>
          <div className={styles.statLabel}>Активных пользователей</div>
        </div>
      </div>

      <div className={styles.standsGrid}>
        {stands.map(stand => (
          <div key={stand.id} className={clsx({
            [styles.standCardFreely]: stand.status === 'свободен',
            [styles.standCardTaken]: stand.status === 'занят',
          },styles.standCard)}>
            <div className={styles.standHeader}>
              <h3 className={styles.standName}>{stand.name}</h3>
              <span className={clsx({
                [styles.statusBadgeFreely]: stand.status === 'свободен',
                [styles.statusBadgeTaken]: stand.status === 'занят',
              },styles.statusBadge)}>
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
                <button 
                  className={clsx(styles.btn, styles.btnFree)}
                  onClick={() => freeStand(stand.id)}
                >
                  🗑️ Освободить
                </button>
              </div>
            ) : (
              <div className={styles.standInfo}>
                <div className={styles.freeText}>✅ Стенд свободен</div>
                <button 
                  className={clsx(styles.btn, styles.btnOccupy)}
                  onClick={() => openModal(stand)}
                >
                  📌 Занять стенд
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.activitySection}>
        <h2 className={styles.sectionTitle}>📋 История действий</h2>
        <div className={styles.activityLog}>
          {activityLog.length === 0 ? (
            <div className={styles.emptyLog}>Действий пока нет</div>
          ) : (
            activityLog.map(activity => (
              <div key={activity.id} className={clsx({
                [styles.activityItemOccupation]: activity.type === 'occupation',
                [styles.activityItemFree]: activity.type === 'free',
              },styles.activityItem)}>
                <div className={styles.activityMessage}>{activity.message}</div>
                <div className={styles.activityTime}>
                  {activity.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {modal.isOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>📋 Занять {modal.standName}</h2>
            
            <div className={styles.modalInputGroup}>
              <label className={styles.inputLabel}>👤 Ваше имя *</label>
              <input
                type="text"
                className={styles.modalInput}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Введите ваше имя"
                autoFocus
              />
            </div>

            <div className={styles.modalInputGroup}>
              <label className={styles.inputLabel}>🎯 Цель использования</label>
              <textarea
                className={styles.modalTextarea}
                value={usagePurpose}
                onChange={(e) => setUsagePurpose(e.target.value)}
                placeholder="Опишите цель использования стенда"
                rows={3}
              />
            </div>

            <div className={styles.modalActions}>
              <button className={clsx(styles.btn, styles.btnCancel)} onClick={closeModal}>
                ❌ Отмена
              </button>
              <button 
                className={clsx(styles.btn, styles.btnConfirm)}
                onClick={occupyStand}
                disabled={!userName.trim()}
              >
                ✅ Подтвердить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { App };
