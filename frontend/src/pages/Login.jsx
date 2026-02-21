import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { validateEmail, validatePassword } from '../utils/validators';
import './Auth.css';

const ROLE_LABELS = {
  admin: 'Admin',
  user: 'Normal User',
  store_owner: 'Store Owner',
};

export default function Login() {
  const [selectedRole, setSelectedRole] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!selectedRole) errs.role = 'Please select a role.';
    const emailErr = validateEmail(form.email);
    const passErr = validatePassword(form.password);
    if (emailErr) errs.email = emailErr;
    if (passErr) errs.password = passErr;
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      const res = await api.post('/auth/login', form);
      const user = res.data.user;

      if (user.role !== selectedRole) {
        setMessage(`This account is not registered as ${ROLE_LABELS[selectedRole]}.`);
        return;
      }

      login(user, res.data.token);
      navigate('/');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRole) {
    return (
      <div className="auth-page">
        <div className="auth-form">
          <h2>Login as</h2>
          <p style={{ fontSize: 13, color: '#666', marginBottom: 20 }}>
            Select your role to continue
          </p>
          {errors.role && <div className="message error">{errors.role}</div>}
          <div className="role-select-list">
            {Object.entries(ROLE_LABELS).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="role-select-btn"
                onClick={() => setSelectedRole(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="auth-link">
            <span>Don't have an account? </span>
            <Link to="/register">Register</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="login-role-badge">
          Logging in as <strong>{ROLE_LABELS[selectedRole]}</strong>
          <button
            type="button"
            className="change-role-btn"
            onClick={() => {
              setSelectedRole('');
              setForm({ email: '', password: '' });
              setErrors({});
              setMessage('');
            }}
          >
            Change
          </button>
        </div>

        <h2>Login</h2>
        {message && <div className="message error">{message}</div>}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <div className="password-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <button type="button" className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <div className="auth-link">
          <span>Don't have an account? </span>
          <Link to="/register">Register</Link>
        </div>
      </form>
    </div>
  );
}
