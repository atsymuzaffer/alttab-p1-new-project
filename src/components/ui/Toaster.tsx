// Bildirim (toast) sağlayıcısı: useToast() ile her yerden başarılı/başarısız bildirim gösterilir.
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  addToast,
  removeToast,
  TOAST_DURATION_MS,
  type Toast,
  type ToastTone,
} from "@/lib/toast";
import { Icon, type IconName } from "./Icon";

type Notify = (tone: ToastTone, message: string) => void;

const ToastContext = createContext<Notify>(() => {});

export function useToast(): Notify {
  return useContext(ToastContext);
}

const ICONS: Record<ToastTone, IconName> = {
  success: "checkCircle",
  error: "alert",
  info: "info",
};

export function Toaster({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback(
    (id: number) => setToasts((current) => removeToast(current, id)),
    [],
  );
  const notify = useCallback<Notify>((tone, message) => {
    const id = nextId.current++;
    setToasts((current) => addToast(current, { id, tone, message }));
  }, []);
  const value = useMemo(() => notify, [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" aria-label="Bildirimler">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: Toast;
  onDismiss: (id: number) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div
      className={`toast toast-${toast.tone}`}
      role={toast.tone === "error" ? "alert" : "status"}
    >
      <Icon name={ICONS[toast.tone]} />
      <p>{toast.message}</p>
      <button
        type="button"
        className="toast-close"
        aria-label="Bildirimi kapat"
        onClick={() => onDismiss(toast.id)}
      >
        <Icon name="x" size={16} />
      </button>
    </div>
  );
}
