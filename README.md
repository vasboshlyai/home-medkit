# Домашняя аптечка (Home MedKit)

Учебное web-приложение на React, TypeScript и Vite для учёта лекарств, витаминов и медицинских изделий дома. Позволяет отслеживать остатки препаратов, сроки годности, места хранения и формировать общий список покупок в аптеку.

## Стек технологий
- React (хуки `useState`, `useEffect`, `useContext`)
- TypeScript
- React Router (`react-router-dom`)
- Vite
- CSS

## Структура проекта
- `src/context/` — глобальное состояние через React Context (`ShoppingListContext`)
- `src/components/` — общий макет (`Layout`) и UI-компоненты (`PageHeader`, `DashboardStats`, `UrgentAlert`, `MedicinesTable`, `MedicineCard`)
- `src/pages/` — страницы приложения (`DashboardPage`, `MedicinesPage`, `MedicineDetailPage`, `ShoppingListPage`, `NewMedicinePage`, `AnalyticsPage`, `FirstAidKitsPage`, `NotFoundPage`)
- `src/mocks/` — имитация асинхронных запросов к серверу (`fetchMedicinesMock`)
- `src/data/` — демонстрационные данные препаратов
- `src/types/` — TypeScript-типы и интерфейсы предметной области
- `docs/` — проектная спецификация и отчёты по лабораторным работам

## Инструкция по запуску

1. Установить зависимости:
   ```bash
   npm install
   ```

2. Запустить в режиме разработки:
   ```bash
   npm run dev
   ```

3. Выполнить production-сборку:
   ```bash
   npm run build
   ```

4. Проверить код линтером:
   ```bash
   npm run lint
   ```

