import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <span className="brand">Fitcltr</span>
      <Link to="/closet">Closet</Link>
      <Link to="/outfits">Outfits</Link>
      <span className="spacer" />
      {user && <span className="muted">{user.name}</span>}
      <button onClick={handleLogout}>Log out</button>
    </nav>
  );
}
