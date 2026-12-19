// Ana sayfadaki etkinlik listesi: arama, filtreler ve liste/kart görünümü geçişi.
"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  DATE_FILTER_LABELS,
  EMPTY_FILTERS,
  filterEvents,
  hasActiveFilters,
  locationsOf,
  occupancyOf,
  parseViewMode,
  STATUS_LABELS,
  type DateFilter,
  type EventFilters,
  type OccupancyStatus,
  type ViewMode,
} from "@/lib/dashboard";
import { formatDate } from "@/lib/format";
import type { EventWithCount } from "@/lib/types";
import { CapacityBar, StatusBadge } from "./CapacityBar";
import { Button, ButtonLink } from "./ui/Button";
import { EmptyState } from "./ui/EmptyState";
import { Icon } from "./ui/Icon";
import { Table } from "./ui/Table";

const VIEW_STORAGE_KEY = "etkinlik-kayit:view";
const VIEW_EVENT = "etkinlik-kayit:view-change";

// Görünüm tercihi tarayıcıda saklanır; sunucuda her zaman liste görünümü çizilir.
function subscribeView(onChange: () => void) {
  window.addEventListener(VIEW_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VIEW_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readView(): ViewMode {
  try {
    return parseViewMode(localStorage.getItem(VIEW_STORAGE_KEY));
  } catch {
    return "list";
  }
}

function saveView(view: ViewMode) {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch {
    // Tarayıcı saklamaya izin vermezse liste görünümünde kalınır.
  }
  window.dispatchEvent(new Event(VIEW_EVENT));
}

export function EventBrowser({
  events,
  today,
}: {
  events: EventWithCount[];
  today: string;
}) {
  const [filters, setFilters] = useState<EventFilters>(EMPTY_FILTERS);
  const view = useSyncExternalStore(subscribeView, readView, () => "list");
  const locations = useMemo(() => locationsOf(events), [events]);
  const visible = useMemo(
    () => filterEvents(events, filters, today),
    [events, filters, today],
  );
  const filtered = hasActiveFilters(filters);

  const update = (changes: Partial<EventFilters>) =>
    setFilters((current) => ({ ...current, ...changes }));
  const clear = () => setFilters(EMPTY_FILTERS);

  return (
    <section className="stack-sm" aria-labelledby="events-heading">
      <div className="section-header">
        <h2 id="events-heading">Etkinlikler</h2>
        <p className="muted" aria-live="polite">
          {filtered
            ? `${events.length} etkinlikten ${visible.length} tanesi gösteriliyor`
            : `${events.length} etkinlik`}
        </p>
      </div>

      <div className="toolbar" role="search">
        <label className="search-field">
          <Icon name="search" size={16} />
          <span className="sr-only">Etkinlik adına göre ara</span>
          <input
            type="search"
            className="input"
            placeholder="Etkinlik ara…"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
          />
        </label>
        <select
          className="input select"
          aria-label="Tarih"
          value={filters.date}
          onChange={(e) => update({ date: e.target.value as DateFilter })}
        >
          {Object.entries(DATE_FILTER_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          className="input select"
          aria-label="Konum"
          value={filters.location}
          onChange={(e) => update({ location: e.target.value })}
        >
          <option value="">Tüm konumlar</option>
          {locations.map((location) => (
            <option key={location}>{location}</option>
          ))}
        </select>
        <select
          className="input select"
          aria-label="Doluluk durumu"
          value={filters.status}
          onChange={(e) =>
            update({ status: e.target.value as OccupancyStatus | "all" })
          }
        >
          <option value="all">Tüm durumlar</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {filtered && (
          <Button type="button" variant="ghost" icon="x" onClick={clear}>
            Temizle
          </Button>
        )}
        <div className="view-toggle" role="group" aria-label="Görünüm">
          <Button
            type="button"
            variant="ghost"
            icon="list"
            iconOnly
            aria-label="Liste görünümü"
            aria-pressed={view === "list"}
            onClick={() => saveView("list")}
          />
          <Button
            type="button"
            variant="ghost"
            icon="grid"
            iconOnly
            aria-label="Kart görünümü"
            aria-pressed={view === "grid"}
            onClick={() => saveView("grid")}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card">
          <EmptyState
            icon="search"
            title="Sonuç bulunamadı"
            description="Aramanızı veya filtreleri değiştirip tekrar deneyin."
            action={
              <Button type="button" variant="secondary" onClick={clear}>
                Filtreleri temizle
              </Button>
            }
          />
        </div>
      ) : view === "grid" ? (
        <EventGrid events={visible} />
      ) : (
        <EventTable events={visible} />
      )}
    </section>
  );
}

function EventTable({ events }: { events: EventWithCount[] }) {
  return (
    <div className="card">
      <Table caption="Etkinlikler">
        <thead>
          <tr>
            <th>Etkinlik</th>
            <th>Tarih</th>
            <th className="hide-sm">Yer</th>
            <th>Doluluk</th>
            <th className="hide-md">Durum</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td>
                <Link href={`/events/${event.id}`} className="row-title">
                  {event.title}
                </Link>
                <span className="row-meta show-sm">{event.location}</span>
              </td>
              <td className="nowrap">{formatDate(event.date)}</td>
              <td className="hide-sm">{event.location}</td>
              <td className="capacity-cell">
                <CapacityBar event={event} />
              </td>
              <td className="hide-md">
                <StatusBadge status={occupancyOf(event).status} />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

function EventGrid({ events }: { events: EventWithCount[] }) {
  return (
    <ul className="event-grid">
      {events.map((event) => (
        <li key={event.id} className="card event-card">
          <div className="event-card-top">
            <StatusBadge status={occupancyOf(event).status} />
          </div>
          <h3>
            <Link href={`/events/${event.id}`} className="event-card-link">
              {event.title}
            </Link>
          </h3>
          {event.description && (
            <p className="event-card-description">{event.description}</p>
          )}
          <ul className="meta-list">
            <li>
              <Icon name="calendar" size={15} />
              {formatDate(event.date)}
            </li>
            <li>
              <Icon name="mapPin" size={15} />
              {event.location}
            </li>
          </ul>
          <CapacityBar event={event} />
        </li>
      ))}
    </ul>
  );
}

export function NoEvents() {
  return (
    <div className="card">
      <EmptyState
        icon="calendar"
        title="Henüz etkinlik yok"
        description="İlk etkinliğinizi oluşturun; kayıtlar hemen açılır."
        action={
          <ButtonLink href="/events/new" icon="plus">
            Yeni etkinlik
          </ButtonLink>
        }
      />
    </div>
  );
}
