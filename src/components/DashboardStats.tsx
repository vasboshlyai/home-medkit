interface DashboardStatsProps {
  totalCount: number;
  urgentCount: number;
  totalQuantity: number;
  freshCount: number;
}

export function DashboardStats({
  totalCount,
  urgentCount,
  totalQuantity,
  freshCount,
}: DashboardStatsProps) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Всего наименований</span>
        <strong className="stat-value">{totalCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Суммарный остаток</span>
        <strong className="stat-value">{totalQuantity} ед.</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Свежие и годные</span>
        <strong className="stat-value stat-fresh">{freshCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Требуют внимания</span>
        <strong className="stat-value stat-warn">{urgentCount}</strong>
      </div>
    </section>
  );
}
