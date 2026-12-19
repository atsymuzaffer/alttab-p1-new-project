// Veritabanı geçişi testleri: eski tablolar veri kaybı olmadan güncellenir.
import Database from "better-sqlite3";
import { describe, expect, test } from "vitest";
import { getDb } from "@/lib/db";
import { getEventDetail } from "@/lib/services";
import { setupTemporaryDatabase, unwrap } from "./helpers";

setupTemporaryDatabase();

describe("veritabanı geçişi", () => {
  test("açıklama kolonu olmayan eski veritabanına kolon eklenir, veri korunur", () => {
    const old = new Database(process.env.DATABASE_PATH!);
    old.exec(`
      CREATE TABLE events (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        location TEXT NOT NULL,
        capacity INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
      INSERT INTO events (title, date, location, capacity, created_at)
      VALUES ('Eski Etkinlik', '2030-01-01', 'Ankara', 5, '2026-01-01');
    `);
    old.close();

    const columns = getDb().prepare("PRAGMA table_info(events)").all();
    expect(columns).toContainEqual(
      expect.objectContaining({ name: "description" }),
    );
    expect(unwrap(getEventDetail(1)).event).toMatchObject({
      title: "Eski Etkinlik",
      description: "",
    });
  });
});
