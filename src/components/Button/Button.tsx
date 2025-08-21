import clsx from 'clsx';
import styles from './Button.css';

const stateButton = {
  confirm: styles.btnConfirm,
  cancel: styles.btnCancel,
  occupy: styles.btnOccupy,
  free: styles.btnFree,
};

interface ButtonProps {
  children: React.ReactNode;
  disabled?: boolean;
  onClick: () => void | Promise<void>;
  type: keyof typeof stateButton;
}

export const Button = ({ children, disabled, onClick, type }: ButtonProps) => {
  return (
    <button
      className={clsx(styles.btn, stateButton[type])}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
