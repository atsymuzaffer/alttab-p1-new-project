// Bildirim (toast) listesinin durumu. Arayüzden bağımsız, saf fonksiyonlardır.

export type ToastTone = "success" | "error" | "info";

export interface Toast {
  id: number;
  tone: ToastTone;
  message: string;
}

export const MAX_TOASTS = 3;
export const TOAST_DURATION_MS = 4500;

// En yeni bildirim sona eklenir; sınır aşılınca en eskisi düşer.
export function addToast(toasts: Toast[], toast: Toast): Toast[] {
  return [...toasts, toast].slice(-MAX_TOASTS);
}

export function removeToast(toasts: Toast[], id: number): Toast[] {
  return toasts.filter((toast) => toast.id !== id);
}
