import type { MedicineStatus } from '../types/medicine';
import type { EnrichedMedicine } from './UrgentAlert';

interface MedicinesTableProps {
  items: EnrichedMedicine[];
  statusLabels: Record<MedicineStatus, string>;
}

export function MedicinesTable({ items, statusLabels }: MedicinesTableProps) {
  if (items.length === 0) {
    return <p className="empty-state">Список препаратов пуст.</p>;
  }

  return (
    <section className="table-section">
      <h2>Содержимое домашней аптечки</h2>
      <div className="table-wrapper">
        <table className="med-table">
          <thead>
            <tr>
              <th>Препарат</th>
              <th>Категория</th>
              <th>Место хранения</th>
              <th>Остаток</th>
              <th>Срок годности</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="med-name">
                    {item.name}
                    {item.isPrescription && <span className="rx-tag">Рецепт</span>}
                  </div>
                  <div className="med-desc">{item.description}</div>
                </td>
                <td>{item.category}</td>
                <td>{item.storagePlace}</td>
                <td>
                  <strong>
                    {item.quantity} {item.unit}
                  </strong>
                </td>
                <td>{item.expiryDate}</td>
                <td>
                  <span className={`badge badge-${item.status}`}>{statusLabels[item.status]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
