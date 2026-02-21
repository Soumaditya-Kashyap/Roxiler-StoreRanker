const { pool } = require('../config/db');

const getAllStores = async (req, res) => {
  const { name, address } = req.query;
  const userId = req.user.id;

  let query = `
    SELECT s.id, s.name, s.email, s.address,
      ROUND(AVG(r.rating), 2) AS avg_rating,
      COUNT(r.id) AS total_ratings,
      ur.rating AS user_rating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    LEFT JOIN ratings ur ON ur.store_id = s.id AND ur.user_id = ?
    WHERE 1=1
  `;
  const params = [userId];

  if (name) {
    query += ' AND s.name LIKE ?';
    params.push(`%${name}%`);
  }
  if (address) {
    query += ' AND s.address LIKE ?';
    params.push(`%${address}%`);
  }

  query += ' GROUP BY s.id, ur.rating ORDER BY s.name ASC';

  try {
    const [stores] = await pool.query(query, params);
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

const getStoreById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.id, s.name, s.email, s.address, s.owner_id,
        ROUND(AVG(r.rating), 2) AS avg_rating,
        COUNT(r.id) AS total_ratings
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.id = ?
       GROUP BY s.id`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Store not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

const createStore = async (req, res) => {
  const { name, email, address, owner_id } = req.body;

  if (!name || !address) {
    return res.status(400).json({ message: 'Name and address are required.' });
  }

  let emailToUse = email ? email.trim() : '';
  if (!emailToUse) {
    if (!owner_id) {
      return res.status(400).json({ message: 'Email is required when no owner is assigned.' });
    }
    const [ownerRows] = await pool.query('SELECT email FROM users WHERE id = ?', [owner_id]);
    if (ownerRows.length === 0) {
      return res.status(404).json({ message: 'Owner not found.' });
    }
    emailToUse = ownerRows[0].email;
  }

  try {
    const [existingName] = await pool.query('SELECT id FROM stores WHERE name = ?', [name]);
    if (existingName.length > 0) {
      return res.status(409).json({ message: 'A store with this name already exists.' });
    }

    const [existingEmail] = await pool.query('SELECT id FROM stores WHERE email = ?', [emailToUse]);
    if (existingEmail.length > 0) {
      return res.status(409).json({ message: 'A store with this email already exists.' });
    }

    await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, emailToUse, address, owner_id || null]
    );

    res.status(201).json({ message: 'Store created successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getAllStores, getStoreById, createStore };
