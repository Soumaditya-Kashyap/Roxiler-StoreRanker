import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import './Dashboard.css';

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const params = {};
      if (search.name) params.name = search.name;
      if (search.address) params.address = search.address;
      const res = await api.get('/stores', { params });
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleRate = async (storeId, rating) => {
    try {
      if (rating === 0) {
        await api.delete(`/ratings/store/${storeId}`);
      } else {
        await api.post('/ratings', { store_id: storeId, rating });
      }
      fetchStores();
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

  const sortedStores = () => {
    if (!sortConfig.key) return stores;
    return [...stores].sort((a, b) => {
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

  return (
    <Layout>
      <h2 style={{ marginBottom: 16, fontSize: 20 }}>Stores</h2>

      <form className="filters" onSubmit={handleSearch}>
        <input
          placeholder="Search by name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
        />
        <input
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <SortHeader label="Store Name" sortKey="name" />
            <SortHeader label="Address" sortKey="address" />
            <SortHeader label="Overall Rating" sortKey="avg_rating" />
            <th>Your Rating</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {sortedStores().map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.avg_rating || 'No ratings'}</td>
              <td>{store.user_rating || '-'}</td>
              <td>
                <StarRating
                  value={store.user_rating || 0}
                  onChange={(val) => handleRate(store.id, val)}
                />
              </td>
            </tr>
          ))}
          {stores.length === 0 && (
            <tr><td colSpan="5" style={{ textAlign: 'center', color: '#999' }}>No stores found</td></tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="rating-stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= (hover || value) ? 'active' : ''}`}
          onClick={() => onChange(star === value ? 0 : star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
