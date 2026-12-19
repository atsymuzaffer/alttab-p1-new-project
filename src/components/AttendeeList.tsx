// Katılımcı tablosu: check-in butonu veya check-in saati, onaylı kayıt iptali ve bildirimler.
"use client";

import { useState, useTransition } from "react";
import {
  cancelRegistrationAction,
  checkInAction,
  type ActionResult,
} from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { ConfirmDialog } from "./ui/ConfirmDialog";
import { EmptyState } from "./ui/EmptyState";
import { Table } from "./ui/Table";
import { useToast } from "./ui/Toaster";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  const notify = useToast();
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [toCancel, setToCancel] = useState<Registration | null>(null);
  const [isPending, startTransition] = useTransition();

  function run(
    id: number,
    action: () => Promise<ActionResult>,
    done?: () => void,
  ) {
    setPendingId(id);
    startTransition(async () => {
      try {
        const result = await action();
        notify(result.ok ? "success" : "error", result.message);
      } catch {
        notify("error", "İşlem tamamlanamadı. Lütfen tekrar deneyin.");
      } finally {
        setPendingId(null);
        done?.();
      }
    });
  }

  if (registrations.length === 0) {
    return (
      <EmptyState
        icon="users"
        title="Henüz kayıtlı katılımcı yok"
        description="Kayıt formunu kullanarak ilk katılımcıyı ekleyin."
      />
    );
  }

  return (
    <>
      <Table caption="Katılımcılar" className="table attendee-table">
        <thead>
          <tr>
            <th>Ad soyad</th>
            <th>E-posta</th>
            <th>Check-in</th>
            <th>
              <span className="sr-only">İşlemler</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => {
            const { id, eventId, fullName, email, checkedInAt } = registration;
            const busy = isPending && pendingId === id;
            return (
              <tr key={id}>
                <td className="attendee-name">
                  <span className="avatar" aria-hidden="true">
                    {initials(fullName)}
                  </span>
                  {fullName}
                </td>
                <td className="attendee-email">{email}</td>
                <td className="attendee-status">
                  {checkedInAt ? (
                    <Badge tone="success">
                      Check-in {formatTime(checkedInAt)}
                    </Badge>
                  ) : (
                    <Badge>Bekleniyor</Badge>
                  )}
                </td>
                <td className="attendee-actions">
                  {!checkedInAt && (
                    <>
                      <Button
                        type="button"
                        variant="success"
                        size="sm"
                        icon="check"
                        disabled={busy}
                        aria-label={`${fullName} için check-in yap`}
                        onClick={() =>
                          run(id, () => checkInAction(eventId, id))
                        }
                      >
                        Check-in yap
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        icon="trash"
                        disabled={busy}
                        aria-label={`${fullName} kaydını iptal et`}
                        onClick={() => setToCancel(registration)}
                      >
                        İptal et
                      </Button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <ConfirmDialog
        open={toCancel !== null}
        title="Kaydı iptal et"
        confirmLabel="Kaydı iptal et"
        pending={isPending && pendingId === toCancel?.id}
        onClose={() => setToCancel(null)}
        onConfirm={() => {
          if (!toCancel) return;
          const { id, eventId } = toCancel;
          run(
            id,
            () => cancelRegistrationAction(eventId, id),
            () => setToCancel(null),
          );
        }}
      >
        <p>
          <strong>{toCancel?.fullName}</strong> adlı katılımcının kaydı kalıcı
          olarak silinecek ve kontenjanda yer açılacak. Bu işlem geri alınamaz.
        </p>
      </ConfirmDialog>
    </>
  );
}

function initials(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("tr");
}
