const express = require('express');
const router = express.Router();
const {
  registerChild,
  getChildren,
  getChildById,
  updateChildStatus,
  bulkRegister
} = require('../controllers/childController');
const { protect, authorize } = require('../middleware/auth');
const { validateChild } = require('../middleware/validate');

// Public route — QR scan landing page
router.get('/:id', getChildById);

// Protected routes
router.post('/register', protect, authorize('volunteer', 'parent', 'super_admin'), validateChild, registerChild);
router.get('/', protect, authorize('volunteer', 'parent', 'super_admin'), getChildren);
router.patch('/:id/status', protect, authorize('volunteer', 'super_admin'), updateChildStatus);
router.post('/bulk-register', protect, authorize('volunteer', 'super_admin'), bulkRegister);

module.exports = router;
