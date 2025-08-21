import React, { useState, useEffect } from 'react';
import styles from './App.css';
import { Navbar } from '../components/Navbar/Navbar';
import { StatsGrid } from '../components/StatsGrid/StatsGrid';
import { StandsGrid } from '../components/StandsGrid/StandsGrid';
import { ActivitySection } from '../components/ActivitySection/ActivitySection';
import { Modal } from '../components/Modal/Modal';

const App: React.FC = () => {
  const [stands, setStands] = useState<Stand[]>([]);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    standId: null,
    standName: '',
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

        const activityResponse = await fetch(
          'http://localhost:3001/api/stands/activity'
        );
        const activityData = await activityResponse.json();
        setActivityLog(
          activityData.map((log: any) => ({
            ...log,
            timestamp: new Date(log.timestamp),
          }))
        );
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
      standName: stand.name,
    });
  };

  const closeModal = (): void => {
    setModal({ isOpen: false, standId: null, standName: '' });
    setUserName('');
    setUsagePurpose('');
  };

  const occupyStand = async (): Promise<void> => {
    if (!modal.standId || !userName.trim()) return;

    const response = await fetch(
      `http://localhost:3001/api/stands/${modal.standId}/occupy`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: userName.trim(),
          purpose: usagePurpose.trim() || 'Не указана',
        }),
      }
    );

    if (response.ok) {
      const updatedStand = await response.json();
      setStands((prevStands) =>
        prevStands.map((stand) =>
          stand.id === updatedStand.id ? updatedStand : stand
        )
      );
      const activityResponse = await fetch(
        'http://localhost:3001/api/stands/activity'
      );
      const activityData = await activityResponse.json();
      setActivityLog(
        activityData.map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp),
        }))
      );
      closeModal();
    } else {
      console.error('Ошибка при занятии стенда:', await response.text());
    }
  };

  const freeStand = async (standId: number): Promise<void> => {
    const response = await fetch(
      `http://localhost:3001/api/stands/${standId}/free`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: stands.find((s) => s.id === standId)?.occupiedBy || null,
        }),
      }
    );

    if (response.ok) {
      const updatedStand = await response.json();
      setStands((prevStands) =>
        prevStands.map((s) => (s.id === updatedStand.id ? updatedStand : s))
      );
      const activityResponse = await fetch(
        'http://localhost:3001/api/stands/activity'
      );
      const activityData = await activityResponse.json();
      setActivityLog(
        activityData.map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp),
        }))
      );
    } else {
      console.error('Ошибка при освобождении стенда:', await response.text());
    }
  };

  return (
    <div className={styles.standManagement}>
      <Navbar standLength={stands.length} />
      <StatsGrid stands={stands} />
      <StandsGrid stands={stands} freeStand={freeStand} openModal={openModal} />
      <ActivitySection activityLog={activityLog} />
      {modal.isOpen && (
        <Modal
          userName={userName}
          setUserName={setUserName}
          usagePurpose={usagePurpose}
          setUsagePurpose={setUsagePurpose}
          modal={modal}
          closeModal={closeModal}
          occupyStand={occupyStand}
        />
      )}
    </div>
  );
};

export { App };
