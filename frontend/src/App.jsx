import { useState } from 'react';

const styles = {
  th: { padding: '10px 14px', border: '1px solid #ddd', textAlign: 'left', backgroundColor: '#f5f5f5' },
  td: { padding: '10px 14px', border: '1px solid #ddd' },
};

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const response = await fetch('/api/data');
      if (!response.ok) throw new Error(`Błąd HTTP: ${response.status}`);
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 720, margin: '60px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: 4 }}>DockerTest App</h1>
      <p style={{ color: '#555', marginBottom: 28 }}>
        Frontend (React) + Backend (NestJS) uruchomione w Dockerze.
      </p>

      <button
        onClick={fetchData}
        disabled={loading}
        style={{
          padding: '12px 28px',
          fontSize: 16,
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#93c5fd' : '#2563eb',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          transition: 'background-color 0.2s',
        }}
      >
        {loading ? 'Pobieranie...' : 'Pobierz i wyświetl'}
      </button>

      {error && (
        <div style={{ marginTop: 24, padding: '12px 16px', backgroundColor: '#fee2e2', borderRadius: 8, color: '#b91c1c' }}>
          <strong>Błąd:</strong> {error}
        </div>
      )}

      {data && (
        <div style={{ marginTop: 28 }}>
          <h2 style={{ marginBottom: 4 }}>{data.title}</h2>
          <p style={{ color: '#888', fontSize: 13, marginBottom: 16 }}>
            Wygenerowano: {new Date(data.generatedAt).toLocaleString('pl-PL')}
          </p>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Imię i Nazwisko</th>
                <th style={styles.th}>Rola</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map(user => (
                <tr key={user.id}>
                  <td style={styles.td}>{user.id}</td>
                  <td style={styles.td}>{user.name}</td>
                  <td style={styles.td}>{user.role}</td>
                  <td style={styles.td}>
                    <span style={{ color: user.active ? '#16a34a' : '#9ca3af', fontWeight: 'bold' }}>
                      {user.active ? '✓ Aktywny' : '✗ Nieaktywny'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
