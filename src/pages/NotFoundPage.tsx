import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page-card not-found-box">
      <h2>404 — Страница не найдена</h2>
      <p className="page-desc">
        Запрашиваемый адрес не существует или страница была перемещена.
      </p>
      <Link to="/" className="btn-primary">
        Перейти на главную страницу
      </Link>
    </section>
  );
}
