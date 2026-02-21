const { pool } = require('../config/db');

const submitRating = async (req, res) => {
  const { store_id, rating } = req.body;
  const user_id = req.user.id;

  if (!store_id || !rating) {
    return res.status(400).json({ message: 'store_id and rating are required.' });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
  }

  try {
    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP`,
      [user_id, store_id, rating]
    );

    res.status(201).json({ message: 'Rating submitted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

const updateRating = async (req, res) => {
  const { rating } = req.body;
  const user_id = req.user.id;
  const ratingId = req.params.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id FROM ratings WHERE id = ? AND user_id = ?',
      [ratingId, user_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Rating not found.' });
    }

    await pool.query(
      'UPDATE ratings SET rating = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [rating, ratingId]
    );

    res.json({ message: 'Rating updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

const deleteRating = async (req, res) => {
  const user_id = req.user.id;
  const store_id = req.params.storeId;

  try {
    const [result] = await pool.query(
      'DELETE FROM ratings WHERE user_id = ? AND store_id = ?',
      [user_id, store_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Rating not found.' });
    }

    res.json({ message: 'Rating removed.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { submitRating, updateRating, deleteRating };
