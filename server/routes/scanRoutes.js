const express = require('express');
const router = express.Router();
const { logScan, getScanStats } = require('../controllers/scanController');
const { protect, authorize } = require('../middleware/auth');
const { scanLimiter } = require('../middleware/rateLimiter');

// Public route — anyone can log a scan
router.post('/log', scanLimiter, logScan);

// Protected route — stats for admin
router.get('/stats', protect, authorize('super_admin', 'volunteer'), getScanStats);

module.exports = router;
