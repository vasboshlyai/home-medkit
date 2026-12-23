export type MedicineUnit = 'табл.' | 'мл' | 'шт.' | 'уп.';

export type MedicineCategory =
  | 'Обезболивающие'
  | 'Простуда'
  | 'Витамины'
  | 'Перевязка'
  | 'ЖКТ';

export type StoragePlace = 'Аптечный ящик' | 'Холодильник' | 'Дорожная аптечка';

export type MedicineStatus = 'out' | 'expired' | 'soon' | 'fresh';

export interface MedicineItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unit: MedicineUnit;
  category: MedicineCategory;
  storagePlace: StoragePlace;
  purchaseDate: string;
  expiryDate: string;
  isPrescription: boolean;
}
