import styles from './Modal.css';
import { Button } from '../Button/Button';
import { BUTTON_STATUS } from '../../consts/consts';

interface ModalProps {
  userName: string;
  setUserName: (userName: string) => void;
  usagePurpose: string;
  setUsagePurpose: (usagePurpose: string) => void;
  modal: ModalState;
  closeModal: () => void;
  occupyStand: () => Promise<void>;
}

export const Modal = ({
  userName,
  setUserName,
  usagePurpose,
  setUsagePurpose,
  modal,
  closeModal,
  occupyStand,
}: ModalProps) => {
  return (
    <div className={styles.modalOverlay} onClick={closeModal}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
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
          <Button onClick={closeModal} type={BUTTON_STATUS.CANCEL}>
            ❌ Отмена
          </Button>
          <Button
            disabled={!userName.trim()}
            onClick={occupyStand}
            type={BUTTON_STATUS.CONFIRM}
          >
            ✅ Подтвердить
          </Button>
        </div>
      </div>
    </div>
  );
};
