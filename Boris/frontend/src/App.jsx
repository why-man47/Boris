import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Connexion from './pages/Connexion';
import Chat from './pages/Chat';
import Admin from './pages/Admin';

function ProtectedRoute({ children }) {
  const { user, chargement } = useAuth();
  if (chargement) return <div>Chargement...</div>;
  return user ? children : <Navigate to="/connexion" />;
}

function AdminRoute({ children }) {
  const { user, chargement } = useAuth();
  if (chargement) return <div>Chargement...</div>;
  return user?.estAdmin ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}