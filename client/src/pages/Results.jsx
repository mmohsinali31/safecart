import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import AlertCard from '../components/AlertCard';
import api from '../services/api';

function Results() {
  const { id } = useParams();
  const location = useLocation();

  const [scan, setScan] = useState(location.state?.scan || null);
  const [loading, setLoading] = useState(!location.state?.scan);
  const [error, setError] = useState('');

  useEffect(() => {
    if (scan) return; // already have it, no need to fetch

    const fetchScan = async () => {
      try {
        const res = await api.get(`/scan/${id}`);
        setScan(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load this scan');
      } finally {
        setLoading(false);
      }
    };

    fetchScan();
  }, [id, scan]);

  if (loading) return <p>Loading results...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!scan) return <p>No results found.</p>;

  return (
    <div>
      <AlertCard scan={scan} />

      <h3>Ingredient Breakdown</h3>
      <ul>
        {scan.ingredients.map((item, idx) => (
          <li key={idx}>
            <strong>{item.name}</strong> — {item.status}: {item.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Results;