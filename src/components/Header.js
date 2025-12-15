import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username') || 'User';

  const logout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  return (
    <div className="header">
      <h3>Welcome {username}</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Header;