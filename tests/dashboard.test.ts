// Pano hesapları testleri: doluluk durumu, istatistikler ve filtreler.
import { describe, expect, test } from "vitest";
import {
  computeStats,
  EMPTY_FILTERS,
  filterEvents,
  hasActiveFilters,
  locationsOf,
  occupancyOf,
  parseViewMode,
} from "@/lib/dashboard";
import type { EventWithCount } from "@/lib/types";

const TODAY = "2030-05-20";

function event(fields: Partial<EventWithCount>): EventWithCount {
  return {
    id: 1,
    title: "Etkinlik",
    date: TODAY,
    location: "Ankara",
    capacity: 10,
    description: "",
    createdAt: "2030-01-01T00:00:00.000Z",
    registeredCount: 0,
    ...fields,
  };
}

const EVENTS = [
  event({
    id: 1,
    title: "Yapay Zeka Atölyesi",
    location: "İstanbul",
    capacity: 20,
    registeredCount: 12,
  }),
  event({
    id: 2,
    title: "Web Buluşması",
    date: "2030-05-25",
    capacity: 10,
    registeredCount: 10,
  }),
  event({
    id: 3,
    title: "Veri Bilimi",
    date: "2030-06-10",
    location: "İzmir",
    capacity: 10,
    registeredCount: 8,
  }),
  event({
    id: 4,
    title: "Eski Etkinlik",
    date: "2030-05-01",
    location: "İstanbul",
    capacity: 5,
    registeredCount: 0,
  }),
];

describe("occupancyOf", () => {
  test("boş kontenjan ve oranı hesaplar", () => {
    expect(occupancyOf(EVENTS[0])).toEqual({
      available: 8,
      rate: 60,
      status: "available",
    });
  });

  test("yüzde 80 ve üstü dolmak üzere sayılır", () => {
    expect(occupancyOf(EVENTS[2]).status).toBe("almost_full");
  });

  test("boş kontenjan kalmadıysa doludur", () => {
    expect(occupancyOf(EVENTS[1])).toEqual({
      available: 0,
      rate: 100,
      status: "full",
    });
  });

  test("kontenjan aşılmışsa negatif değer üretmez", () => {
    expect(occupancyOf(event({ capacity: 2, registeredCount: 3 }))).toEqual({
      available: 0,
      rate: 100,
      status: "full",
    });
  });
});

describe("computeStats", () => {
  test("toplamları ve genel doluluk oranını hesaplar", () => {
    expect(computeStats(EVENTS)).toEqual({
      totalEvents: 4,
      totalRegistered: 30,
      totalAvailable: 15,
      occupancyRate: 67,
    });
  });

  test("etkinlik yoksa sıfır döner", () => {
    expect(computeStats([])).toEqual({
      totalEvents: 0,
      totalRegistered: 0,
      totalAvailable: 0,
      occupancyRate: 0,
    });
  });
});

describe("filterEvents", () => {
  const ids = (filters: Partial<typeof EMPTY_FILTERS>) =>
    filterEvents(EVENTS, { ...EMPTY_FILTERS, ...filters }, TODAY).map(
      (e) => e.id,
    );

  test("filtre yoksa tüm etkinlikler döner", () => {
    expect(ids({})).toEqual([1, 2, 3, 4]);
  });

  test("başlıkta büyük/küçük harf ve Türkçe karakter duyarsız arar", () => {
    expect(ids({ query: "  YAPAY " })).toEqual([1]);
    expect(ids({ query: "atölyesİ" })).toEqual([1]);
    expect(ids({ query: "veri" })).toEqual([3]);
    expect(ids({ query: "yok" })).toEqual([]);
  });

  test("tarihe göre filtreler", () => {
    expect(ids({ date: "today" })).toEqual([1]);
    expect(ids({ date: "week" })).toEqual([1, 2]);
    expect(ids({ date: "month" })).toEqual([1, 2, 3]);
    expect(ids({ date: "past" })).toEqual([4]);
  });

  test("konuma ve doluluk durumuna göre filtreler", () => {
    expect(ids({ location: "İstanbul" })).toEqual([1, 4]);
    expect(ids({ status: "full" })).toEqual([2]);
    expect(ids({ status: "available" })).toEqual([1, 4]);
  });

  test("filtreler birlikte uygulanır", () => {
    expect(ids({ location: "İstanbul", date: "past" })).toEqual([4]);
    expect(ids({ query: "web", status: "available" })).toEqual([]);
  });
});

describe("yardımcılar", () => {
  test("hasActiveFilters boş filtrede false döner", () => {
    expect(hasActiveFilters(EMPTY_FILTERS)).toBe(false);
    expect(hasActiveFilters({ ...EMPTY_FILTERS, query: "  " })).toBe(false);
    expect(hasActiveFilters({ ...EMPTY_FILTERS, status: "full" })).toBe(true);
  });

  test("locationsOf tekrarsız ve Türkçe sıralı konumlar döner", () => {
    expect(locationsOf(EVENTS)).toEqual(["Ankara", "İstanbul", "İzmir"]);
  });

  test("parseViewMode bilinmeyen değerde liste görünümüne döner", () => {
    expect(parseViewMode("grid")).toBe("grid");
    expect(parseViewMode("list")).toBe("list");
    expect(parseViewMode(null)).toBe("list");
  });
});
