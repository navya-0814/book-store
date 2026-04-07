import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideConfirm } from '../../redux/slices/uiSlice';
import './ConfirmDialog.css';

export default function ConfirmDialog() {
  const dispatch = useDispatch();
  const dialog = useSelector((s) => s.ui.confirmDialog);

  if (!dialog) return null;

  const handleConfirm = () => {
    dialog.onConfirm?.();
    dispatch(hideConfirm());
  };

  const handleCancel = () => {
    dialog.onCancel?.();
    dispatch(hideConfirm());
  };

  return (
    <div className="confirm-overlay" onClick={handleCancel}>
      <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-dialog__icon">
          {dialog.type === 'danger' ? '⚠️' : '❓'}
        </div>
        <h3 className="confirm-dialog__title">{dialog.title || 'Are you sure?'}</h3>
        {dialog.message && <p className="confirm-dialog__message">{dialog.message}</p>}
        <div className="confirm-dialog__actions">
          <button className="btn btn-outline" onClick={handleCancel}>
            {dialog.cancelLabel || 'Cancel'}
          </button>
          <button
            className={`btn ${dialog.type === 'danger' ? 'btn-danger' : 'btn-primary'}`}
            onClick={handleConfirm}
          >
            {dialog.confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}
