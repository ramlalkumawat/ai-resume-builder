// ToastContainer renders transient notifications in the corner of the app.
import { CheckCircle2, Info, X, XCircle } from "lucide-react";

export default function ToastContainer({ onClose, toasts }) {
  const icons = {
    success: CheckCircle2,
    error: XCircle,
    info: Info,
  };

  return (
    <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || Info;
        return (
          <div
            className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-soft animate-slide-up dark:border-slate-800 dark:bg-slate-900"
            key={toast.id}
          >
            <Icon className="mt-0.5 h-5 w-5 text-teal-500" aria-hidden="true" />
            <p className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-100">{toast.message}</p>
            <button aria-label="Close notification" onClick={() => onClose(toast.id)}>
              <X className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
