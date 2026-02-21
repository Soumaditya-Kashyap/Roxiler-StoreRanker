const { pool } = require('../config/db');

// Admin dashboard stats
const getAdminStats = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');
    const [[{ totalStores }]] = await pool.query('SELECT COUNT(*) AS totalStores FROM stores');
    const [[{ totalRatings }]] = await pool.query('SELECT COUNT(*) AS totalRatings FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Store owner: get ratings for their store
const getStoreOwnerDashboard = async (req, res) => {
  const ownerId = req.user.id;

  try {
    const [stores] = await pool.query(
      'SELECT id, name FROM stores WHERE owner_id = ?',
      [ownerId]
    );

    if (stores.length === 0) {
      return res.json({ store: null, avgRating: null, ratings: [] });
    }

    const store = stores[0];

    const [[{ avgRating }]] = await pool.query(
      'SELECT ROUND(AVG(rating), 2) AS avgRating FROM ratings WHERE store_id = ?',
      [store.id]
    );

    const [ratings] = await pool.query(
      `SELECT r.id, r.rating, r.created_at, u.name, u.email
       FROM ratings r
       JOIN users u ON u.id = r.user_id
       WHERE r.store_id = ?
       ORDER BY r.created_at DESC`,
      [store.id]
    );

    res.json({ store, avgRating, ratings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getAdminStats, getStoreOwnerDashboard };
