function ConfirmModal({ message, confirmText, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={message}
        className="w-full max-w-md rounded-2xl bg-white px-14 py-10 text-center shadow-lg"
      >
        <p className="text-lg text-gray-500">{message}</p>
        <div className="mt-7 flex justify-center gap-5 text-lg">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-xl bg-gray-200 px-5 py-2.5 text-gray-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-white"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
