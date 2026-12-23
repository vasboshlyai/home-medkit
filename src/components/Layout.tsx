import { NavLink, Outlet } from 'react-router-dom';
import { REFERENCE_DATE } from '../data/mockMedicines';
import { PageHeader } from './PageHeader';

export function Layout() {
  return (
    <div className="layout">
      <PageHeader
        title="Домашняя аптечка"
        subtitle="Учёт лекарств, остатков и сроков годности"
        referenceDate={REFERENCE_DATE}
      />

      <nav className="main-nav" aria-label="Основная навигация">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Главная
        </NavLink>
        <NavLink
          to="/medicines"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Все препараты
        </NavLink>
        <NavLink
          to="/medicines/new"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Добавить препарат
        </NavLink>
        <NavLink
          to="/analytics"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Аналитика
        </NavLink>
        <NavLink
          to="/first-aid-kits"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Чек-листы аптечек
        </NavLink>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="page-footer">
        Учебный проект «Домашняя аптечка» • Лабораторная работа №3 (Навигация)
      </footer>
    </div>
  );
}
