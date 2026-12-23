interface PageHeaderProps {
  title: string;
  subtitle: string;
  referenceDate: string;
}

export function PageHeader({ title, subtitle, referenceDate }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div>
        <div className="header-top">
          <h1>{title}</h1>
          <span className="mock-badge">mock-данные</span>
        </div>
        <p className="header-subtitle">{subtitle}</p>
      </div>
      <div className="header-date">Дата проверки: {referenceDate}</div>
    </header>
  );
}

