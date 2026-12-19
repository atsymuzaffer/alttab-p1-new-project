// Kontenjan doluluğunu gösteren çubuk ve durum etiketi.
import {
  occupancyOf,
  STATUS_LABELS,
  type OccupancyStatus,
} from "@/lib/dashboard";
import type { EventWithCount } from "@/lib/types";
import { Badge, type BadgeTone } from "./ui/Badge";

const STATUS_TONES: Record<OccupancyStatus, BadgeTone> = {
  available: "success",
  almost_full: "warning",
  full: "danger",
};

export function StatusBadge({ status }: { status: OccupancyStatus }) {
  return <Badge tone={STATUS_TONES[status]}>{STATUS_LABELS[status]}</Badge>;
}

export function CapacityBar({ event }: { event: EventWithCount }) {
  const { rate, status } = occupancyOf(event);
  return (
    <div className="capacity">
      <div className="capacity-text">
        <span>
          <strong>{event.registeredCount}</strong> / {event.capacity}
        </span>
        <span className="muted">%{rate}</span>
      </div>
      <div
        className={`capacity-bar capacity-${status}`}
        role="progressbar"
        aria-label={`${event.title} doluluk oranı`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rate}
        aria-valuetext={`${event.capacity} kişilik kontenjanın ${event.registeredCount} kişisi dolu`}
      >
        <span style={{ width: `${rate}%` }} />
      </div>
    </div>
  );
}
