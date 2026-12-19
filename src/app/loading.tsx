// Sayfa verisi yüklenirken gösterilen iskelet görünüm.
export default function Loading() {
  return (
    <div className="stack" aria-busy="true" aria-live="polite">
      <span className="sr-only">Yükleniyor…</span>
      <div className="page-header">
        <div className="stack-xs">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-text" />
        </div>
      </div>
      <div className="stat-grid">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="stat-card">
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-value" />
          </div>
        ))}
      </div>
      <div className="card card-padded stack-sm">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="skeleton skeleton-row" />
        ))}
      </div>
    </div>
  );
}
