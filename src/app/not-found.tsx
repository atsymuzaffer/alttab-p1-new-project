// Var olmayan sayfa ve etkinliklerde gösterilir.
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export default function NotFoundPage() {
  return (
    <div className="card empty-state">
      <span className="empty-state-icon">
        <Icon name="search" size={22} />
      </span>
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
