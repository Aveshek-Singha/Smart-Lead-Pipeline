import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { fetchMe } from './store/authSlice.js';
import Layout from './components/Layout.jsx';
import ConfirmEmail from './pages/ConfirmEmail.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LeadDetails from './pages/LeadDetails.jsx';
import Leads from './pages/Leads.jsx';
import Login from './pages/Login.jsx';
import Pipeline from './pages/Pipeline.jsx';
import Register from './pages/Register.jsx';

function ProtectedRoute({ children }) {
  const { token, user } = useSelector((state) => state.auth);
  if (!token && !user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) dispatch(fetchMe());
  }, [dispatch, token, user]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="leads" element={<Leads />} />
        <Route path="leads/new" element={<LeadDetails mode="new" />} />
        <Route path="leads/:id" element={<LeadDetails />} />
      </Route>
    </Routes>
  );
}
