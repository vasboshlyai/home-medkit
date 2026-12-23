import { Link } from 'react-router-dom';

export function NewMedicinePage() {
  return (
    <section className="page-card">
      <h2>Добавление препарата</h2>
      <p className="page-desc">
        Страница с формой для добавления нового лекарства, витаминов или медицинских изделий в
        домашнюю аптечку (название, остаток, категория, место хранения, дата покупки и срок годности).
      </p>
      <Link to="/medicines" className="btn-secondary">
        ← Отмена и возврат в каталог
      </Link>
    </section>
  );
}
