// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { formatDate } from "@/lib/format";
import { getEventDetail } from "@/lib/services";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const detail = getEventDetail(Number(id));
  if (!detail.ok) notFound();

  const { event, registrations, summary } = detail.value;

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{event.title}</h1>
          <p>
            {formatDate(event.date)} · {event.location} · Kontenjan:{" "}
            {event.capacity}
          </p>
        </div>
      </div>
      {event.description && (
        <Card>
          <p className="event-description">{event.description}</p>
        </Card>
      )}
      <SummaryCard summary={summary} />

      <Card title="Katılımcı kaydı">
        {summary.available > 0 ? (
          <RegistrationForm eventId={event.id} />
        ) : (
          <p className="notice notice-warning">
            <Icon name="alert" />
            Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor.
          </p>
        )}
      </Card>

      <Card title="Katılımcılar" padded={false}>
        <AttendeeList registrations={registrations} />
      </Card>
    </div>
  );
}
