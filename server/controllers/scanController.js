const ScanLog = require('../models/ScanLog');
const Child = require('../models/Child');
const { notifyVolunteers } = require('../services/notificationService');

// POST /api/scan/log
exports.logScan = async (req, res, next) => {
  try {
    const { childId, action, latitude, longitude, deviceInfo } = req.body;

    const child = await Child.findById(childId);
    if (!child) {
      return res.status(404).json({ success: false, message: 'Child not found' });
    }

    const scanLog = await ScanLog.create({
      child: childId,
      scannedBy: req.body.scannedBy || 'anonymous',
      action: action || 'view',
      location: { latitude, longitude },
      deviceInfo: deviceInfo || req.headers['user-agent'] || '',
      ipAddress: req.ip
    });

    // If action is report_found, update child status and notify
    if (action === 'report_found') {
      child.status = 'found';
      if (latitude && longitude) {
        child.lastSeenLocation = { latitude, longitude };
      }
      await child.save();

      await notifyVolunteers(
        `📍 Someone scanned QR and reported child "${child.name}" as FOUND! Location logged.`,
        child._id
      );
    }

    // If child is lost and someone scans, notify volunteers
    if (child.status === 'lost' && action === 'view') {
      await notifyVolunteers(
        `👀 Lost child "${child.name}"'s QR was scanned. Someone may have found them.`,
        child._id
      );
    }

    res.status(201).json({ success: true, data: scanLog });
  } catch (error) {
    next(error);
  }
};

// GET /api/scan/stats
exports.getScanStats = async (req, res, next) => {
  try {
    const totalScans = await ScanLog.countDocuments();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayScans = await ScanLog.countDocuments({ createdAt: { $gte: todayStart } });

    const actionBreakdown = await ScanLog.aggregate([
      { $group: { _id: '$action', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: { totalScans, todayScans, actionBreakdown }
    });
  } catch (error) {
    next(error);
  }
};
