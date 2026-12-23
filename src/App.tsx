import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { DashboardPage } from './pages/DashboardPage';
import { FirstAidKitsPage } from './pages/FirstAidKitsPage';
import { MedicineDetailPage } from './pages/MedicineDetailPage';
import { MedicinesPage } from './pages/MedicinesPage';
import { NewMedicinePage } from './pages/NewMedicinePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ShoppingListPage } from './pages/ShoppingListPage';
import './App.css';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="medicines" element={<MedicinesPage />} />
          <Route path="medicines/new" element={<NewMedicinePage />} />
          <Route path="medicines/:id" element={<MedicineDetailPage />} />
          <Route path="shopping-list" element={<ShoppingListPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="first-aid-kits" element={<FirstAidKitsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
