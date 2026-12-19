// Var olmayan sayfa ve etkinliklerde gösterilir.
import { ButtonLink } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="empty-state">
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p className="muted">
        Bağlantı hatalı olabilir ya da etkinlik silinmiş olabilir.
      </p>
      <ButtonLink href="/" variant="secondary" icon="arrowLeft">
        Etkinliklere dön
      </ButtonLink>
    </div>
  );
}
