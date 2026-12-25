import { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);

 useEffect(() => {
  const dialog = dialogRef.current;
  if (dialog && !dialog.open) dialog.showModal();
  dialog?.querySelector('[data-autofocus]')?.focus();
}, []);

  function handleBackdropClick(event) {
    // The dialog has no padding, so a click whose target is the dialog itself hit the backdrop
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="modal-content">
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}