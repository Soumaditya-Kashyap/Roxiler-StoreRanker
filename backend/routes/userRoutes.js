const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const { getAllUsers, getUserById, createUser, updatePassword } = require('../controllers/userController');

// password route must come before /:id to avoid conflict
router.patch('/password', verifyToken, updatePassword);
router.get('/', verifyToken, isAdmin, getAllUsers);
router.post('/', verifyToken, isAdmin, createUser);
router.get('/:id', verifyToken, isAdmin, getUserById);

module.exports = router;
