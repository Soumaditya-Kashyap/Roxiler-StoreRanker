const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin, isStoreOwner } = require('../middleware/authMiddleware');
const { getAdminStats, getStoreOwnerDashboard } = require('../controllers/dashboardController');

router.get('/admin', verifyToken, isAdmin, getAdminStats);
router.get('/store-owner', verifyToken, isStoreOwner, getStoreOwnerDashboard);

module.exports = router;
