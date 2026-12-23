import { useEffect, useState } from 'react';
import { DashboardStats } from '../components/DashboardStats';
import { MedicinesTable } from '../components/MedicinesTable';
import { PageHeader } from '../components/PageHeader';
import { UrgentAlert } from '../components/UrgentAlert';
import { REFERENCE_DATE } from '../data/mockMedicines';
import { fetchMedicinesMock } from '../mocks/medicinesMock';
import type { MedicineItem, MedicineStatus } from '../types/medicine';

const STATUS_LABELS: Record<MedicineStatus, string> = {
  out: 'Закончился',
  expired: 'Срок истёк',
  soon: 'Скоро истекает',
  fresh: 'Годен',
};

function getMedicineStatus(item: MedicineItem, currentDateStr: string): MedicineStatus {
  if (item.quantity <= 0) return 'out';

  const current = new Date(currentDateStr).getTime();
  const expiry = new Date(item.expiryDate).getTime();
  const diffDays = Math.ceil((expiry - current) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'expired';
  if (diffDays <= 30) return 'soon';
  return 'fresh';
}

export function DashboardPage() {
  const [medicines, setMedicines] = useState<MedicineItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchMedicinesMock()
      .then((data) => {
        if (!isCancelled) {
          setMedicines(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setError('Не удалось загрузить данные аптечки.');
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const enrichedItems = medicines.map((item) => ({
    ...item,
    status: getMedicineStatus(item, REFERENCE_DATE),
  }));

  const totalQuantity = enrichedItems.reduce((sum, item) => sum + item.quantity, 0);
  const freshItems = enrichedItems.filter((item) => item.status === 'fresh');
  const urgentItems = enrichedItems.filter(
    (item) => item.status === 'expired' || item.status === 'soon' || item.status === 'out'
  );

  return (
    <div className="layout">
      <PageHeader
        title="Домашняя аптечка"
        subtitle="Обзор запасов лекарств, остатков и сроков годности"
        referenceDate={REFERENCE_DATE}
      />

      <main className="main-content">
        {isLoading && <div className="loading-box">Загрузка...</div>}

        {error && <div className="error-box">{error}</div>}

        {!isLoading && !error && (
          <>
            <DashboardStats
              totalCount={enrichedItems.length}
              urgentCount={urgentItems.length}
              totalQuantity={totalQuantity}
              freshCount={freshItems.length}
            />

            <UrgentAlert items={urgentItems} statusLabels={STATUS_LABELS} />

            <MedicinesTable items={enrichedItems} statusLabels={STATUS_LABELS} />
          </>
        )}
      </main>

      <footer className="page-footer">
        Учебный проект «Домашняя аптечка» • Лабораторная работа №2
      </footer>
    </div>
  );
}

