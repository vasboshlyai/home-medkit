import { Link } from 'react-router-dom';
import { mockMedicines } from '../data/mockMedicines';

export function MedicinesPage() {
  return (
    <section className="page-card">
      <div className="page-title-row">
        <h2>Все препараты</h2>
        <Link to="/medicines/new" className="btn-primary">
          + Добавить препарат
        </Link>
      </div>
      <p className="page-desc">
        Полный каталог домашней аптечки с возможностью поиска, фильтрации по категориям и местам
        хранения. Выберите препарат, чтобы открыть его карточку:
      </p>

      <ul className="links-list">
        {mockMedicines.map((item) => (
          <li key={item.id}>
            <Link to={`/medicines/${item.id}`} className="item-link">
              <strong>{item.name}</strong> — {item.category} ({item.quantity} {item.unit})
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
