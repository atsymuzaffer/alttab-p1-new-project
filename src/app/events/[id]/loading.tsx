// Etkinlik detayı yüklenirken gösterilen iskelet görünüm.
export default function Loading() {
  return (
    <div className="stack" aria-busy="true" aria-live="polite">
      <span className="sr-only">Yükleniyor…</span>
      <div className="stack-xs">
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-title" />
      </div>
      <div className="stat-grid stat-grid-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="stat-card">
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-value" />
          </div>
        ))}
      </div>
      <div className="detail-layout">
        <div className="card card-padded stack-sm">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton skeleton-row" />
          ))}
        </div>
        <div className="card card-padded stack-sm">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="skeleton skeleton-row" />
          ))}
        </div>
      </div>
    </div>
  );
}
