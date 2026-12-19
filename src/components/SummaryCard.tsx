// Etkinliğin kayıtlı, check-in yapan ve boş kontenjan sayılarını gösterir.
import type { EventSummary } from "@/lib/types";
import { StatCard } from "./StatCard";

export function SummaryCard({ summary }: { summary: EventSummary }) {
  const checkInRate =
    summary.registered > 0
      ? Math.round((summary.checkedIn / summary.registered) * 100)
      : 0;

  return (
    <dl className="stat-grid stat-grid-3" aria-label="Özet">
      <StatCard
        icon="users"
        label="Kayıtlı"
        value={String(summary.registered)}
        hint="Etkinliğe kayıtlı kişi"
      />
      <StatCard
        icon="checkCircle"
        label="Check-in yapan"
        value={String(summary.checkedIn)}
        hint={`Kayıtlıların %${checkInRate} kadarı geldi`}
      />
      <StatCard
        icon="ticket"
        label="Boş kontenjan"
        value={String(summary.available)}
        hint="Yeni kayıt alınabilecek yer"
      />
    </dl>
  );
}
