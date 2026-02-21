const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const { getAllStores, getStoreById, createStore } = require('../controllers/storeController');

router.get('/', verifyToken, getAllStores);
router.get('/:id', verifyToken, getStoreById);
router.post('/', verifyToken, isAdmin, createStore);

module.exports = router;
