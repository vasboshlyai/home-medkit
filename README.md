# Домашняя аптечка (Home MedKit)

Учебное web-приложение на React, TypeScript и Vite для учёта лекарств, витаминов и медицинских изделий дома. Позволяет отслеживать остатки препаратов, сроки годности и места хранения.

## Стек технологий
- React
- TypeScript
- Vite
- CSS

## Структура проекта
- `src/components/` — переиспользуемые UI-компоненты (`PageHeader`, `DashboardStats`, `UrgentAlert`, `MedicinesTable`)
- `src/pages/` — компоненты страниц (`DashboardPage`)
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

