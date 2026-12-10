import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BatchManagement from './pages/BatchManagement';
import ProcessMonitoring from './pages/ProcessMonitoring';
import AIIntelligence from './pages/AIIntelligence';
import Analytics from './pages/Analytics';
import ProcessTracker from './pages/ProcessTracker';
import Report from './pages/Report';
import AdminPanel from './pages/AdminPanel';

function ProtectedRoute({ children, adminOnly = false }) {
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  if (!user) return <Navigate to="/" />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/batch-management" element={<ProtectedRoute><BatchManagement /></ProtectedRoute>} />
        <Route path="/process-monitoring" element={<ProtectedRoute><ProcessMonitoring /></ProtectedRoute>} />
        <Route path="/ai-intelligence" element={<ProtectedRoute><AIIntelligence /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/tracker" element={<ProtectedRoute><ProcessTracker /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute adminOnly><Report /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}