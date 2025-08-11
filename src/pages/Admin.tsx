import { useAuth } from '../context/AuthContext';

const Admin = () => {
  const { logout } = useAuth();

  return (
    <div>
      <h2>Welcome to the Admin Dashboard.</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Admin;