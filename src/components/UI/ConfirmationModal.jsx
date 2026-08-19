import React from 'react';

const ConfirmationModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm">
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-slate-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800">Confirm</button>
        </div>
      </div>
    </div>
  );
};
export default ConfirmationModal;