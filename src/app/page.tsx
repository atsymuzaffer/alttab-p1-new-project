// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import { Card } from "@/components/ui/Card";
import { Table } from "@/components/ui/Table";
import { formatDate } from "@/lib/format";
import { listEvents } from "@/lib/services";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Etkinlikler</h1>
          <p>Tüm etkinlikler tarihe göre sıralanır.</p>
        </div>
      </div>
      {events.length === 0 ? (
        <Card>
          <p className="muted">Henüz etkinlik yok.</p>
        </Card>
      ) : (
        <Card padded={false}>
          <Table caption="Etkinlikler">
            <thead>
              <tr>
                <th>Başlık</th>
                <th>Tarih</th>
                <th>Yer</th>
                <th>Kayıtlı / Kontenjan</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td>
                    <Link href={`/events/${event.id}`}>{event.title}</Link>
                  </td>
                  <td>{formatDate(event.date)}</td>
                  <td>{event.location}</td>
                  <td>
                    {event.registeredCount} / {event.capacity}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </>
  );
}
