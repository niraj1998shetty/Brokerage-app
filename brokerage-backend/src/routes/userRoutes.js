const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Admin only routes
router.get('/', authorize(['Admin']), userController.getAllUsers);
router.post('/', authorize(['Admin']), userController.createUser);
router.delete('/:id', authorize(['Admin']), userController.deleteUser);
router.get('/vendors/all', userController.getAllVendors);

// User can access their own profile, admin can access any
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);

module.exports = router;
