// Yeni etkinlik oluşturma sayfası.
import { EventForm } from "@/components/EventForm";
import { Card } from "@/components/ui/Card";

export default function NewEventPage() {
  return (
    <div className="narrow">
      <div className="page-header">
        <div>
          <h1>Yeni etkinlik</h1>
          <p>Etkinlik bilgilerini girin; kayıtlar hemen açılır.</p>
        </div>
      </div>
      <Card>
        <EventForm />
      </Card>
    </div>
  );
}
