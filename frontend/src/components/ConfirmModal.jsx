import { AlertCircle, CheckCircle2, X } from "lucide-react";

const ConfirmModal = ({
  isOpen,
  title = "Are you sure?",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger", 
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  const isSuccess = variant === "success";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                isSuccess ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              }`}
            >
              {isSuccess ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            </div>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 transition p-1"
            >
              <X size={18} />
            </button>
          </div>

          <h3 className="text-lg font-black text-gray-900 mt-4">{title}</h3>
          <p className="text-sm text-gray-500 mt-1">{message}</p>

          <div className="flex items-center justify-end gap-2 mt-6">
            <button
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-sm font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition"
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              className={`px-4 py-2 rounded-xl text-sm font-bold text-white transition shadow-sm ${
                isSuccess
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;