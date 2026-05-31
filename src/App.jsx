import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Batches from './pages/Batches';
import Parameters from './pages/Parameters';
import Yield from './pages/Yield';
import Prediction from './pages/Prediction';
import Alerts from './pages/Alerts';
import Report from './pages/Report';
import AdminPanel from './pages/AdminPanel';
import AFIEIntelligence from './pages/AFIEIntelligence';
import YieldSimulator from './pages/YieldSimulator';
import ProcessTracker from './pages/ProcessTracker';
import DigitalTwin from './pages/DigitalTwin';
import HealthScore from './pages/HealthScore';

function ProtectedRoute({ children, adminOnly = false, engineerOnly = false }) {
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  if (!user) return <Navigate to="/" />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" />;
  if (engineerOnly && user.role === "operator") return <Navigate to="/dashboard" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/batches" element={<ProtectedRoute><Batches /></ProtectedRoute>} />
        <Route path="/parameters" element={<ProtectedRoute><Parameters /></ProtectedRoute>} />
        <Route path="/yield" element={<ProtectedRoute><Yield /></ProtectedRoute>} />
        <Route path="/prediction" element={<ProtectedRoute><Prediction /></ProtectedRoute>} />
        <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
        <Route path="/health" element={<ProtectedRoute><HealthScore /></ProtectedRoute>} />
        <Route path="/afie" element={<ProtectedRoute engineerOnly><AFIEIntelligence /></ProtectedRoute>} />
        <Route path="/simulator" element={<ProtectedRoute engineerOnly><YieldSimulator /></ProtectedRoute>} />
        <Route path="/tracker" element={<ProtectedRoute><ProcessTracker /></ProtectedRoute>} />
        <Route path="/twin" element={<ProtectedRoute engineerOnly><DigitalTwin /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute adminOnly><Products /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute adminOnly><Report /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}