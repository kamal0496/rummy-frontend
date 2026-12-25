import { useState } from 'react';
import ErrorMessage from './ErrorMessage';
import Modal from './Modal';

export default function ConfirmDialog({
  title,
  children,
  confirmLabel = 'Confirm',
  dismissLabel = 'Cancel',
  danger = false,
  confirmDisabled = false,
  onConfirm,
  onClose,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleConfirm() {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await onConfirm(); // on success the parent closes this dialog
    } catch (err) {
      setError(err);
      setSubmitting(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <div className="confirm-body">{children}</div>
      <ErrorMessage error={error} />
      <div className="form-actions">
        <button type="button" className="button button-secondary" onClick={onClose}>
          {dismissLabel}
        </button>
        <button
          type="button"
          className={`button ${danger ? 'button-danger' : ''}`}
          disabled={submitting || confirmDisabled}
          onClick={handleConfirm}
        >
          {submitting ? 'Working...' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}