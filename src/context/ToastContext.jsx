// Toast context provides lightweight notifications for saves, downloads, and validation messages.
import { createContext, useContext, useMemo, useState } from "react";
import ToastContainer from "../components/ui/ToastContainer";
import { createId } from "../utils/formatters";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function showToast(message, type = "success") {
    const toast = { id: createId("toast"), message, type };
    setToasts((current) => [...current, toast]);
    setTimeout(() => removeToast(toast.id), 3200);
  }

  function removeToast(id) {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }

  const value = useMemo(() => ({ showToast }), []);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer onClose={removeToast} toasts={toasts} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
