// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import { CapacityBar, StatusBadge } from "@/components/CapacityBar";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { occupancyOf } from "@/lib/dashboard";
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
  const withCount = { ...event, registeredCount: summary.registered };

  return (
    <div className="stack">
      <div>
        <ButtonLink href="/" variant="ghost" size="sm" icon="arrowLeft">
          Etkinlikler
        </ButtonLink>
      </div>

      <div className="page-header">
        <div className="stack-xs">
          <div>
            <StatusBadge status={occupancyOf(withCount).status} />
          </div>
          <h1>{event.title}</h1>
          <ul className="meta-list meta-inline">
            <li>
              <Icon name="calendar" size={15} />
              {formatDate(event.date)}
            </li>
            <li>
              <Icon name="mapPin" size={15} />
              {event.location}
            </li>
            <li>
              <Icon name="users" size={15} />
              Kontenjan: {event.capacity}
            </li>
          </ul>
        </div>
      </div>

      <SummaryCard summary={summary} />

      <div className="detail-layout">
        <div className="stack">
          {event.description && (
            <Card title="Etkinlik hakkında">
              <p className="event-description">{event.description}</p>
            </Card>
          )}
          <Card
            title="Katılımcılar"
            description={`${summary.registered} kayıt · ${summary.checkedIn} check-in`}
            padded={false}
          >
            <AttendeeList registrations={registrations} />
          </Card>
        </div>

        <aside className="detail-aside stack">
          <Card title="Doluluk">
            <CapacityBar event={withCount} />
          </Card>
          <Card
            title="Katılımcı kaydı"
            description="Kayıt sonrası katılımcı listeye eklenir."
          >
            {summary.available > 0 ? (
              <RegistrationForm eventId={event.id} />
            ) : (
              <p className="notice notice-warning">
                <Icon name="alert" />
                Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor.
              </p>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
