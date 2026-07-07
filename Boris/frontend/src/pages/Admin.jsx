import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API = 'http://localhost:3001/api';

export default function Admin() {
  const { user } = useAuth();
  const [utilisateurs, setUtilisateurs] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API}/admin/utilisateurs`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUtilisateurs(res.data))
      .catch(console.error);
  }, []);

  const supprimer = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    await axios.post(`${API}/admin/supprimer-utilisateur/${id}`, {}, { headers: { Authorization: `Bearer ${token}` } });
    setUtilisateurs(prev => prev.filter(u => u._id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Panel Admin</h1>
      <h2>Utilisateurs ({utilisateurs.length})</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Pseudo</th><th>Email</th><th>IP d'inscription</th>
            <th>Dernière IP</th><th>Dernier login</th><th>Créé le</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.map(u => (
            <tr key={u._id}>
              <td>{u.pseudo}</td>
              <td>{u.email}</td>
              <td>{u.ipInscription}</td>
              <td>{u.ips?.[u.ips.length - 1]}</td>
              <td>{u.dernierLogin ? new Date(u.dernierLogin).toLocaleString() : '-'}</td>
              <td>{new Date(u.dateCreation).toLocaleString()}</td>
              <td>
                <button onClick={() => supprimer(u._id)} style={{ background: 'red', color: 'white' }}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}