// Kritik işlemler için onay penceresi. Yerel <dialog> sayesinde odak içeride kalır, Esc kapatır.
"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";

interface Props {
  open: boolean;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  pending = false,
  onConfirm,
  onClose,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onClick={(e) => {
        // Arka plana tıklanınca kapanır.
        if (e.target === e.currentTarget && !pending) onClose();
      }}
    >
      <div className="dialog-body">
        <span className="dialog-icon">
          <Icon name="alert" size={20} />
        </span>
        <div className="stack-xs">
          <h2 id={titleId}>{title}</h2>
          <div id={descriptionId} className="muted">
            {children}
          </div>
        </div>
      </div>
      <div className="dialog-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          disabled={pending}
          autoFocus
        >
          Vazgeç
        </Button>
        <Button
          type="button"
          variant="danger"
          icon="trash"
          onClick={onConfirm}
          disabled={pending}
        >
          {pending ? "İptal ediliyor…" : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
