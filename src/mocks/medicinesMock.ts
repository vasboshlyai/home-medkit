import { mockMedicines } from '../data/mockMedicines';
import type { MedicineItem } from '../types/medicine';

export function fetchMedicinesMock(): Promise<MedicineItem[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockMedicines.map((item) => ({ ...item })));
    }, 700);
  });
}
