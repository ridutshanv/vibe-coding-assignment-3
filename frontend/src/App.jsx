import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PhoneShell from './components/PhoneShell';
import Toast from './components/Toast';
import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import BusinessSetupPage from './pages/BusinessSetupPage';
import CreateShiftPage from './pages/CreateShiftPage';
import RosterPage from './pages/RosterPage';
import PublishSuccessPage from './pages/PublishSuccessPage';
import WorkerDetailsPage from './pages/WorkerDetailsPage';
import AvailabilityPage from './pages/AvailabilityPage';
import WorkerRosterPage from './pages/WorkerRosterPage';
import SwapSuccessPage from './pages/SwapSuccessPage';

function RequireRole({ role, children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== role) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { toast, setToast } = useApp();

  return (
    <PhoneShell>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/manager/setup"
          element={
            <RequireRole role="manager">
              <BusinessSetupPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/create-shift"
          element={
            <RequireRole role="manager">
              <CreateShiftPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/roster"
          element={
            <RequireRole role="manager">
              <RosterPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/success"
          element={
            <RequireRole role="manager">
              <PublishSuccessPage />
            </RequireRole>
          }
        />

        <Route
          path="/worker/details"
          element={
            <RequireRole role="worker">
              <WorkerDetailsPage />
            </RequireRole>
          }
        />
        <Route
          path="/worker/availability"
          element={
            <RequireRole role="worker">
              <AvailabilityPage />
            </RequireRole>
          }
        />
        <Route
          path="/worker/roster"
          element={
            <RequireRole role="worker">
              <WorkerRosterPage />
            </RequireRole>
          }
        />
        <Route
          path="/worker/swap-success"
          element={
            <RequireRole role="worker">
              <SwapSuccessPage />
            </RequireRole>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </PhoneShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
