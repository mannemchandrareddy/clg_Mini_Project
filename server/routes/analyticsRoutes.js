const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getScansPerHour,
  getTopPromotions,
  getActiveVolunteers
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/dashboard', protect, authorize('super_admin'), getDashboardStats);
router.get('/scans-per-hour', protect, authorize('super_admin'), getScansPerHour);
router.get('/top-promotions', protect, authorize('super_admin', 'business_owner'), getTopPromotions);
router.get('/active-volunteers', protect, authorize('super_admin'), getActiveVolunteers);

module.exports = router;
