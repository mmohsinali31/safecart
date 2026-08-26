import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!isLoggedIn) return null;

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/scan">Scan</Link>
      <Link to="/profile-setup">Profile</Link>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;