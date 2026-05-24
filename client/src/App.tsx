import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SubscriptionListPage } from './pages/SubscriptionListPage';
import { SubscriptionCreatePage } from './pages/SubscriptionCreatePage';
import { SubscriptionEditPage } from './pages/SubscriptionEditPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<SubscriptionListPage />} />
          <Route path="new" element={<SubscriptionCreatePage />} />
          <Route path="edit/:id" element={<SubscriptionEditPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
