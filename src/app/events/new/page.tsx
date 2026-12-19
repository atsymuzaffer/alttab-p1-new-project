// Yeni etkinlik oluşturma sayfası.
import { connection } from "next/server";
import { EventForm } from "@/components/EventForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { todayDate } from "@/lib/validation";

export default async function NewEventPage() {
  await connection(); // "bugün" derleme anına değil isteğe göre hesaplansın
  return (
    <div className="narrow stack">
      <div>
        <ButtonLink href="/" variant="ghost" size="sm" icon="arrowLeft">
          Etkinlikler
        </ButtonLink>
      </div>
      <div className="page-header">
        <div>
          <h1>Yeni etkinlik</h1>
          <p>Etkinlik bilgilerini girin; kayıtlar hemen açılır.</p>
        </div>
      </div>
      <Card>
        <EventForm today={todayDate()} />
      </Card>
    </div>
  );
}
