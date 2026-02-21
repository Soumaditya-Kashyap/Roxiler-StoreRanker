import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import './Dashboard.css';

export default function StoreOwnerDashboard() {
  const [data, setData] = useState({ store: null, avgRating: null, ratings: [] });
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/dashboard/store-owner');
      setData(res.data);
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

  const sortedRatings = () => {
    if (!sortConfig.key) return data.ratings;
    return [...data.ratings].sort((a, b) => {
      const aVal = a[sortConfig.key] || '';
      const bVal = b[sortConfig.key] || '';
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const SortHeader = ({ label, sortKey }) => (
    <th onClick={() => handleSort(sortKey)}>
      {label}
      {sortConfig.key === sortKey && (
        <span className="sort-arrow">{sortConfig.direction === 'asc' ? ' ▲' : ' ▼'}</span>
      )}
    </th>
  );

  if (!data.store) {
    return (
      <Layout>
        <h2 style={{ marginBottom: 16, fontSize: 20 }}>Store Owner Dashboard</h2>
        <p>No store assigned to your account.</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>Store Owner Dashboard</h2>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{data.store.name}</h3>
          <p>Your Store</p>
        </div>
        <div className="stat-card">
          <h3>{data.avgRating || 'N/A'}</h3>
          <p>Average Rating</p>
        </div>
        <div className="stat-card">
          <h3>{data.ratings.length}</h3>
          <p>Total Ratings</p>
        </div>
      </div>

      <h3 style={{ marginBottom: 12, fontSize: 16 }}>User Ratings</h3>
      <table className="data-table">
        <thead>
          <tr>
            <SortHeader label="User Name" sortKey="name" />
            <SortHeader label="Email" sortKey="email" />
            <SortHeader label="Rating" sortKey="rating" />
            <SortHeader label="Date" sortKey="created_at" />
          </tr>
        </thead>
        <tbody>
          {sortedRatings().map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.rating}</td>
              <td>{new Date(r.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
          {data.ratings.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: 'center', color: '#999' }}>No ratings yet</td></tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}
