import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardData } from '../services/dashboardService';

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardData()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  if (!data || data.scans.length === 0) {
    return (
      <div>
        <h2>Dashboard</h2>
        <p>No scans yet — <Link to="/scan">scan your first product</Link>.</p>
      </div>
    );
  }

  const { scans, stats } = data;
  const colorMap = { safe: 'green', caution: 'orange', unsafe: 'red' };

  return (
    <div>
      <h2>Dashboard</h2>

      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div>Total scans: {stats.total}</div>
        <div style={{ color: 'green' }}>Safe: {stats.safe}</div>
        <div style={{ color: 'orange' }}>Caution: {stats.caution}</div>
        <div style={{ color: 'red' }}>Unsafe: {stats.unsafe}</div>
      </div>

      <h3>Scan History</h3>
      <ul>
        {scans.map((scan) => (
          <li key={scan._id} style={{ marginBottom: '0.5rem' }}>
            <Link to={`/results/${scan._id}`} style={{ color: colorMap[scan.overallVerdict] }}>
              {new Date(scan.createdAt).toLocaleString()} — {scan.overallVerdict.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;