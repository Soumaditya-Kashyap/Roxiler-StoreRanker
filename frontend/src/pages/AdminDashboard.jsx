import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { validateName, validateEmail, validatePassword, validateAddress } from '../utils/validators';
import './Dashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [tab, setTab] = useState('users');
  const [showModal, setShowModal] = useState(null);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/admin');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStores = async () => {
    try {
      const res = await api.get('/stores');
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const sortData = (data) => {
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key] || '';
      const bVal = b[sortConfig.key] || '';
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const filterUsers = () => {
    return sortData(
      users.filter((u) => {
        if (filters.name && !u.name.toLowerCase().includes(filters.name.toLowerCase())) return false;
        if (filters.email && !u.email.toLowerCase().includes(filters.email.toLowerCase())) return false;
        if (filters.address && !u.address.toLowerCase().includes(filters.address.toLowerCase())) return false;
        if (filters.role && u.role !== filters.role) return false;
        return true;
      })
    );
  };

  const filterStores = () => {
    return sortData(
      stores.filter((s) => {
        if (filters.name && !s.name.toLowerCase().includes(filters.name.toLowerCase())) return false;
        if (filters.email && !s.email.toLowerCase().includes(filters.email.toLowerCase())) return false;
        if (filters.address && !s.address.toLowerCase().includes(filters.address.toLowerCase())) return false;
        return true;
      })
    );
  };

  const SortHeader = ({ label, sortKey }) => (
    <th onClick={() => handleSort(sortKey)}>
      {label}
      {sortConfig.key === sortKey && (
        <span className="sort-arrow">{sortConfig.direction === 'asc' ? ' ▲' : ' ▼'}</span>
      )}
    </th>
  );

  const refreshAll = () => {
    fetchStats();
    fetchUsers();
    fetchStores();
  };

  return (
    <Layout>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>Admin Dashboard</h2>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{stats.totalUsers}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalStores}</h3>
          <p>Total Stores</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalRatings}</h3>
          <p>Total Ratings</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button className={`btn ${tab === 'users' ? 'btn-primary' : ''}`} onClick={() => setTab('users')}>
          Users
        </button>
        <button className={`btn ${tab === 'stores' ? 'btn-primary' : ''}`} onClick={() => setTab('stores')}>
          Stores
        </button>
      </div>

      <div className="filters">
        <input
          placeholder="Filter by name"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
        />
        <input
          placeholder="Filter by email"
          value={filters.email}
          onChange={(e) => setFilters({ ...filters, email: e.target.value })}
        />
        <input
          placeholder="Filter by address"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
        />
        {tab === 'users' && (
          <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="store_owner">Store Owner</option>
          </select>
        )}
      </div>

      {tab === 'users' && (
        <>
          <div className="section-header">
            <h2>Users</h2>
            <button className="btn btn-primary" onClick={() => setShowModal('user')}>Add User</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <SortHeader label="Name" sortKey="name" />
                <SortHeader label="Email" sortKey="email" />
                <SortHeader label="Address" sortKey="address" />
                <SortHeader label="Role" sortKey="role" />
              </tr>
            </thead>
            <tbody>
              {filterUsers().map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.address}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
              {filterUsers().length === 0 && (
                <tr><td colSpan="4" style={{ textAlign: 'center', color: '#999' }}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}

      {tab === 'stores' && (
        <>
          <div className="section-header">
            <h2>Stores</h2>
            <button className="btn btn-primary" onClick={() => setShowModal('store')}>Add Store</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <SortHeader label="Name" sortKey="name" />
                <SortHeader label="Email" sortKey="email" />
                <SortHeader label="Address" sortKey="address" />
                <SortHeader label="Rating" sortKey="avg_rating" />
              </tr>
            </thead>
            <tbody>
              {filterStores().map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.address}</td>
                  <td>{s.avg_rating || 'No ratings'}</td>
                </tr>
              ))}
              {filterStores().length === 0 && (
                <tr><td colSpan="4" style={{ textAlign: 'center', color: '#999' }}>No stores found</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}

      {showModal === 'user' && (
        <AddUserModal
          onClose={() => setShowModal(null)}
          onSuccess={refreshAll}
        />
      )}

      {showModal === 'store' && (
        <AddStoreModal
          owners={users.filter((u) => u.role === 'store_owner')}
          onClose={() => setShowModal(null)}
          onSuccess={refreshAll}
        />
      )}
    </Layout>
  );
}

function AddUserModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const nameErr = validateName(form.name);
    const emailErr = validateEmail(form.email);
    const passErr = validatePassword(form.password);
    const addrErr = validateAddress(form.address);
    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (passErr) errs.password = passErr;
    if (addrErr) errs.address = addrErr;
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await api.post('/users', form);
      onSuccess();
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create user.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Add User</h3>
        {message && <div className="message error">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name (20-60 characters)</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-input-wrap">
              <input type={showPwd ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} />
              <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea name="address" rows="2" value={form.address} onChange={handleChange} />
            {errors.address && <p className="error-text">{errors.address}</p>}
          </div>
          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="user">Normal User</option>
              <option value="admin">Admin</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AddStoreModal({ owners, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'owner_id') {
      const owner = owners.find((o) => String(o.id) === value);
      if (owner) {
        setForm((prev) => ({ ...prev, owner_id: value, email: owner.email }));
        setErrors((prev) => ({ ...prev, owner_id: '', email: '' }));
        return;
      } else {
        setForm((prev) => ({ ...prev, owner_id: value, email: '' }));
        setErrors((prev) => ({ ...prev, owner_id: '', email: '' }));
        return;
      }
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const nameErr = validateName(form.name);
    if (nameErr) errs.name = nameErr;

    let emailToUse = form.email.trim();
    if (!emailToUse) {
      if (!form.owner_id) {
        errs.email = 'Email is required when no owner is assigned.';
      } else {
        const owner = owners.find((o) => String(o.id) === form.owner_id);
        emailToUse = owner ? owner.email : '';
        if (!emailToUse) errs.email = 'Could not get email from the selected owner.';
      }
    } else {
      const emailErr = validateEmail(emailToUse);
      if (emailErr) errs.email = emailErr;
    }

    const addrErr = validateAddress(form.address);
    if (addrErr) errs.address = addrErr;

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await api.post('/stores', {
        name: form.name,
        email: emailToUse,
        address: form.address,
        owner_id: form.owner_id || null,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create store.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Add Store</h3>
        {message && <div className="message error">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Store Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          <div className="form-group">
            <label>Email <span style={{ fontWeight: 400, color: '#888', fontSize: 12 }}>(optional if owner is selected)</span></label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Defaults to owner email" />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea name="address" rows="2" value={form.address} onChange={handleChange} />
            {errors.address && <p className="error-text">{errors.address}</p>}
          </div>
          <div className="form-group">
            <label>Owner (optional)</label>
            <select name="owner_id" value={form.owner_id} onChange={handleChange}>
              <option value="">No owner</option>
              {owners.map((o) => (
                <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
              ))}
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
