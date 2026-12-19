// Ana sayfa panosunun hesapları: doluluk durumu, genel istatistikler ve filtreler.
// Tümü saf fonksiyondur; veriler listEvents() sonucundan gelir.
import type { EventWithCount } from "./types";

export type OccupancyStatus = "available" | "almost_full" | "full";
export type DateFilter = "all" | "today" | "week" | "month" | "past";
export type ViewMode = "list" | "grid";

export interface Occupancy {
  available: number;
  rate: number; // 0-100 arası tam sayı
  status: OccupancyStatus;
}

export interface DashboardStats {
  totalEvents: number;
  totalRegistered: number;
  totalAvailable: number;
  occupancyRate: number; // 0-100 arası tam sayı
}

export interface EventFilters {
  query: string;
  date: DateFilter;
  location: string; // boş metin: tüm konumlar
  status: OccupancyStatus | "all";
}

export const EMPTY_FILTERS: EventFilters = {
  query: "",
  date: "all",
  location: "",
  status: "all",
};

// Bu oranın üstündeki etkinlikler "dolmak üzere" sayılır.
const ALMOST_FULL_RATE = 80;

export const STATUS_LABELS: Record<OccupancyStatus, string> = {
  available: "Müsait",
  almost_full: "Dolmak üzere",
  full: "Dolu",
};

export const DATE_FILTER_LABELS: Record<DateFilter, string> = {
  all: "Tüm tarihler",
  today: "Bugün",
  week: "Önümüzdeki 7 gün",
  month: "Önümüzdeki 30 gün",
  past: "Geçmiş",
};

function percent(part: number, total: number): number {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

export function occupancyOf(event: EventWithCount): Occupancy {
  const available = Math.max(event.capacity - event.registeredCount, 0);
  const rate = Math.min(percent(event.registeredCount, event.capacity), 100);
  const status: OccupancyStatus =
    available === 0
      ? "full"
      : rate >= ALMOST_FULL_RATE
        ? "almost_full"
        : "available";
  return { available, rate, status };
}

export function computeStats(events: EventWithCount[]): DashboardStats {
  const totalCapacity = events.reduce((sum, e) => sum + e.capacity, 0);
  const totalRegistered = events.reduce((sum, e) => sum + e.registeredCount, 0);
  const totalAvailable = events.reduce(
    (sum, e) => sum + occupancyOf(e).available,
    0,
  );
  return {
    totalEvents: events.length,
    totalRegistered,
    totalAvailable,
    occupancyRate: percent(totalRegistered, totalCapacity),
  };
}

function addDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

// Tarihler "2026-05-20" biçiminde olduğundan metin karşılaştırması yeterlidir.
function matchesDate(date: string, filter: DateFilter, today: string) {
  switch (filter) {
    case "today":
      return date === today;
    case "week":
      return date >= today && date <= addDays(today, 7);
    case "month":
      return date >= today && date <= addDays(today, 30);
    case "past":
      return date < today;
    default:
      return true;
  }
}

const normalize = (text: string) => text.trim().toLocaleLowerCase("tr");

export function filterEvents(
  events: EventWithCount[],
  filters: EventFilters,
  today: string,
): EventWithCount[] {
  const query = normalize(filters.query);
  return events.filter(
    (event) =>
      (query === "" || normalize(event.title).includes(query)) &&
      (filters.location === "" || event.location === filters.location) &&
      (filters.status === "all" ||
        occupancyOf(event).status === filters.status) &&
      matchesDate(event.date, filters.date, today),
  );
}

export function hasActiveFilters(filters: EventFilters): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.date !== "all" ||
    filters.location !== "" ||
    filters.status !== "all"
  );
}

export function locationsOf(events: EventWithCount[]): string[] {
  return [...new Set(events.map((event) => event.location))].sort((a, b) =>
    a.localeCompare(b, "tr"),
  );
}

export function parseViewMode(value: unknown): ViewMode {
  return value === "grid" ? "grid" : "list";
}
