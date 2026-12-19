// Ana sayfa: genel istatistikler ve aranabilir, filtrelenebilir etkinlik listesi.
import { connection } from "next/server";
import { EventBrowser, NoEvents } from "@/components/EventBrowser";
import { StatCard } from "@/components/StatCard";
import { ButtonLink } from "@/components/ui/Button";
import { computeStats } from "@/lib/dashboard";
import { listEvents } from "@/lib/services";
import { todayDate } from "@/lib/validation";

const numberFormat = new Intl.NumberFormat("tr-TR");

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();
  const stats = computeStats(events);

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>Genel bakış</h1>
          <p>Etkinliklerinizin kayıt ve kontenjan durumu.</p>
        </div>
        <ButtonLink href="/events/new" icon="plus">
          Yeni etkinlik
        </ButtonLink>
      </div>

      <dl className="stat-grid" aria-label="İstatistikler">
        <StatCard
          icon="calendar"
          label="Toplam etkinlik"
          value={numberFormat.format(stats.totalEvents)}
          hint="Planlanan ve geçmiş tüm etkinlikler"
        />
        <StatCard
          icon="users"
          label="Kayıtlı katılımcı"
          value={numberFormat.format(stats.totalRegistered)}
          hint="Tüm etkinliklerdeki kayıtlar"
        />
        <StatCard
          icon="ticket"
          label="Boş kontenjan"
          value={numberFormat.format(stats.totalAvailable)}
          hint="Yeni kayıt alınabilecek yer"
        />
        <StatCard
          icon="gauge"
          label="Genel doluluk"
          value={`%${stats.occupancyRate}`}
          hint="Kayıtlı / toplam kontenjan"
        />
      </dl>

      {events.length === 0 ? (
        <NoEvents />
      ) : (
        <EventBrowser events={events} today={todayDate()} />
      )}
    </div>
  );
}
