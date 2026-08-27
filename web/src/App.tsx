import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ClosetPage } from './pages/ClosetPage';
import { OutfitsPage } from './pages/OutfitsPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppLayout } from './components/AppLayout';

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/closet" element={<ClosetPage />} />
          <Route path="/outfits" element={<OutfitsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/closet" replace />} />
    </Routes>
  );
}
