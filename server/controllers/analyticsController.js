const User = require('../models/User');
const Child = require('../models/Child');
const ScanLog = require('../models/ScanLog');
const Business = require('../models/Business');
const Promotion = require('../models/Promotion');

// GET /api/analytics/dashboard
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [totalChildren, totalScans, totalBusinesses, totalVolunteers] = await Promise.all([
      Child.countDocuments(),
      ScanLog.countDocuments(),
      Business.countDocuments(),
      User.countDocuments({ role: 'volunteer' })
    ]);

    const lostChildren = await Child.countDocuments({ status: 'lost' });
    const foundChildren = await Child.countDocuments({ status: 'found' });
    const safeChildren = await Child.countDocuments({ status: 'safe' });
    const approvedBusinesses = await Business.countDocuments({ approved: true });

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayScans = await ScanLog.countDocuments({ createdAt: { $gte: todayStart } });
    const todayRegistrations = await Child.countDocuments({ createdAt: { $gte: todayStart } });

    res.status(200).json({
      success: true,
      data: {
        totalChildren,
        safeChildren,
        lostChildren,
        foundChildren,
        totalScans,
        todayScans,
        todayRegistrations,
        totalBusinesses,
        approvedBusinesses,
        totalVolunteers
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/scans-per-hour
exports.getScansPerHour = async (req, res, next) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const scansPerHour = await ScanLog.aggregate([
      { $match: { createdAt: { $gte: todayStart } } },
      {
        $group: {
          _id: { $hour: '$createdAt' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    // Fill in missing hours with 0
    const hourlyData = Array.from({ length: 24 }, (_, i) => {
      const found = scansPerHour.find(s => s._id === i);
      return { hour: i, count: found ? found.count : 0 };
    });

    res.status(200).json({ success: true, data: hourlyData });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/top-promotions
exports.getTopPromotions = async (req, res, next) => {
  try {
    const topPromotions = await Promotion.find({ active: true })
      .populate('business', 'businessName')
      .sort({ scanCount: -1 })
      .limit(10);

    res.status(200).json({ success: true, data: topPromotions });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/active-volunteers
exports.getActiveVolunteers = async (req, res, next) => {
  try {
    const volunteers = await User.find({ role: 'volunteer', isActive: true })
      .select('name email phone createdAt');

    // Count registrations per volunteer
    const volunteerStats = await Promise.all(
      volunteers.map(async (v) => {
        const registrationCount = await Child.countDocuments({ registeredBy: v._id });
        return { ...v.toObject(), registrationCount };
      })
    );

    res.status(200).json({ success: true, data: volunteerStats });
  } catch (error) {
    next(error);
  }
};
