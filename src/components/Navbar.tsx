import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated } = useAuth();

  return (
    <nav>
      <Link to="/">Home</Link> |{' '}
      <Link to="/admin">Admin</Link> |{' '}
      {!isAuthenticated && <Link to="/login">Login</Link>}
    </nav>
  );
};

export default Navbar;