// Katılımcı tablosu: her satırda check-in butonu veya check-in saati bulunur.
import { cancelRegistrationAction, checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Table } from "./ui/Table";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return <p className="muted card-padded">Henüz kayıtlı katılımcı yok.</p>;
  }

  return (
    <Table caption="Katılımcılar">
      <thead>
        <tr>
          <th>Ad soyad</th>
          <th>E-posta</th>
          <th>Check-in</th>
          <th>İptal</th>
        </tr>
      </thead>
      <tbody>
        {registrations.map((registration) => (
          <tr key={registration.id}>
            <td>{registration.fullName}</td>
            <td>{registration.email}</td>
            <td>
              <CheckInCell registration={registration} />
            </td>
            <td>
              <CancelCell registration={registration} />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt)
    return <Badge tone="success">{formatTime(checkedInAt)}</Badge>;

  return (
    <form action={checkInAction.bind(null, eventId, id)}>
      <Button variant="success" size="sm" icon="check">
        Check-in yap
      </Button>
    </form>
  );
}

function CancelCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) return null;

  return (
    <form action={cancelRegistrationAction.bind(null, eventId, id)}>
      <Button variant="ghost" size="sm" icon="trash">
        İptal et
      </Button>
    </form>
  );
}
