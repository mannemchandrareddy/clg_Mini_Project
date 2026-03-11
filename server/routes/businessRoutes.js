const express = require('express');
const router = express.Router();
const {
  registerBusiness,
  getBusinesses,
  approveBusiness
} = require('../controllers/businessController');
const { protect, authorize } = require('../middleware/auth');

router.post('/register', protect, authorize('business_owner', 'super_admin'), registerBusiness);
router.get('/', protect, getBusinesses);
router.patch('/:id/approve', protect, authorize('super_admin'), approveBusiness);

module.exports = router;
