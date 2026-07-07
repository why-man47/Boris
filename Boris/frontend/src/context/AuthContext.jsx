import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001/api';
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [chargement, setChargement] = useState(true);

  // Restaurer la session au chargement
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get(`${API}/verifier-token`, { headers: { Authorization: `Bearer ${token}` } })
        .then(res => { setUser(res.data.user); })
        .catch(() => { localStorage.removeItem('token'); })
        .finally(() => setChargement(false));
    } else { setChargement(false); }
  }, []);

  const inscription = async (pseudo, email, motdepasse) => {
    const res = await axios.post(`${API}/inscription`, { pseudo, email, motdepasse });
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const connexion = async (email, motdepasse) => {
    const res = await axios.post(`${API}/connexion`, { email, motdepasse });
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const deconnexion = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, chargement, inscription, connexion, deconnexion }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);