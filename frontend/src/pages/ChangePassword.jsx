import { useState } from 'react';
import api from '../api/axios';
import { validatePassword } from '../utils/validators';
import Layout from '../components/Layout';
import './Auth.css';

export default function ChangePassword() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.oldPassword) errs.oldPassword = 'Old password is required.';
    const passErr = validatePassword(form.newPassword);
    if (passErr) errs.newPassword = passErr;
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await api.patch('/users/password', form);
      setMessage({ type: 'success', text: 'Password updated successfully.' });
      setForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update password.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div style={{ maxWidth: 400, margin: '40px auto' }}>
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Change Password</h2>
          {message.text && <div className={`message ${message.type}`}>{message.text}</div>}

          <div className="form-group">
            <label>Old Password</label>
            <div className="password-input-wrap">
              <input
                type={showOld ? 'text' : 'password'}
                name="oldPassword"
                value={form.oldPassword}
                onChange={handleChange}
              />
              <button type="button" className="pwd-toggle" onClick={() => setShowOld(!showOld)}>
                {showOld ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.oldPassword && <p className="error-text">{errors.oldPassword}</p>}
          </div>

          <div className="form-group">
            <label>New Password (8-16 chars, 1 uppercase, 1 special)</label>
            <div className="password-input-wrap">
              <input
                type={showNew ? 'text' : 'password'}
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
              />
              <button type="button" className="pwd-toggle" onClick={() => setShowNew(!showNew)}>
                {showNew ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.newPassword && <p className="error-text">{errors.newPassword}</p>}
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </Layout>
  );
}
