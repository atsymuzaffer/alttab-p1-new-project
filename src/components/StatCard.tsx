// Panodaki tek bir istatistik: ikon, etiket, değer ve kısa açıklama.
import { Icon, type IconName } from "./ui/Icon";

export function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: IconName;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <dt>{label}</dt>
        <span className="stat-card-icon">
          <Icon name={icon} size={16} />
        </span>
      </div>
      <dd className="stat-card-value">{value}</dd>
      <dd className="stat-card-hint">{hint}</dd>
    </div>
  );
}
