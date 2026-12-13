import { CheckIcon } from './ui/Icons';
import '../styles/Toast.css';

function Toast({ showToast, toastMessage }) {
  return (
    <div className={`toast ${showToast ? 'show' : ''}`} id="toast" role="status" aria-live="polite">
      <span className="toast-icon">
        <CheckIcon size={14} />
      </span>
      <span className="toast-message">{toastMessage}</span>
    </div>
  );
}

export default Toast;
