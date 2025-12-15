import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from './Loader';
import { loginAPI } from '../services/api';
import '../login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ username: '', password: '' });

  const navigate = useNavigate();

  // Validation function
  const validateForm = () => {
    let isValid = true;
    const newErrors = { username: '', password: '' };

    // Username validation
    if (!username.trim()) {
      newErrors.username = 'Username is required';
      isValid = false;
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
      isValid = false;
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle Login
  const handleLogin = async () => {
    // Clear previous errors
    setErrors({ username: '', password: '' });

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Call API only after successful validation
      const response = await loginAPI(username, password);

      if (response.success) {
        // Save username to sessionStorage
        sessionStorage.setItem('username', username);
        // Navigate to employee page
        navigate('/employee');
      } else {
        alert('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('API Error: Unable to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Login</h2>

        <div>
          <label>Username</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setErrors({ ...errors, username: '' });
            }}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className={errors.username ? 'input-error' : ''}
          />
          {errors.username && (
            <span className="error-text">{errors.username}</span>
          )}
        </div>

        <div className="password-wrapper">
          <label>Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: '' });
            }}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className={errors.password ? 'input-error' : ''}
          />
          <span className="eye" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? '👁' : '👁‍🗨'}
          </span>
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        {loading ? (
          <Loader />
        ) : (
          <button onClick={handleLogin}>Log in</button>
        )}
      </div>
    </div>
  );
};

export default Login;