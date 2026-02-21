const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { submitRating, updateRating, deleteRating } = require('../controllers/ratingController');

router.post('/', verifyToken, submitRating);
router.put('/:id', verifyToken, updateRating);
router.delete('/store/:storeId', verifyToken, deleteRating);

module.exports = router;
