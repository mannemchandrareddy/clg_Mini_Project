const Child = require('../models/Child');
const { generateQRCode } = require('../services/qrService');
const { notifyVolunteers } = require('../services/notificationService');

// POST /api/children/register
exports.registerChild = async (req, res, next) => {
  try {
    const { name, age, parentName, parentPhone, emergencyContact, notes } = req.body;

    const child = await Child.create({
      name,
      age,
      parentName,
      parentPhone,
      emergencyContact,
      notes,
      registeredBy: req.user._id,
      parent: req.user.role === 'parent' ? req.user._id : undefined
    });

    // Generate QR code linking to the child's public page
    const clientURL = process.env.CLIENT_URL || 'http://localhost:5173';
    const qrLink = `${clientURL}/child/${child._id}`;
    const qrCodeURL = await generateQRCode(qrLink);

    child.qrCodeURL = qrCodeURL;
    child.qrCodeData = qrLink;
    await child.save();

    res.status(201).json({ success: true, data: child });
  } catch (error) {
    next(error);
  }
};

// GET /api/children
exports.getChildren = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { parentName: { $regex: search, $options: 'i' } },
        { parentPhone: { $regex: search, $options: 'i' } }
      ];
    }

    // Parents see only their children
    if (req.user.role === 'parent') {
      query.parent = req.user._id;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const children = await Child.find(query)
      .populate('registeredBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Child.countDocuments(query);

    res.status(200).json({
      success: true,
      count: children.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      data: children
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/children/:id  (public — for QR scan landing)
exports.getChildById = async (req, res, next) => {
  try {
    const child = await Child.findById(req.params.id)
      .select('name age parentName parentPhone emergencyContact status photo festivalId');

    if (!child) {
      return res.status(404).json({ success: false, message: 'Child not found' });
    }

    res.status(200).json({ success: true, data: child });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/children/:id/status
exports.updateChildStatus = async (req, res, next) => {
  try {
    const { status, latitude, longitude } = req.body;

    const child = await Child.findById(req.params.id);
    if (!child) {
      return res.status(404).json({ success: false, message: 'Child not found' });
    }

    const previousStatus = child.status;
    child.status = status;

    if (latitude && longitude) {
      child.lastSeenLocation = { latitude, longitude };
    }

    await child.save();

    // Notify volunteers if child is marked as lost
    if (status === 'lost' && previousStatus !== 'lost') {
      await notifyVolunteers(
        `🚨 ALERT: Child "${child.name}" (Age: ${child.age}) has been reported LOST. Parent: ${child.parentPhone}`,
        child._id
      );
    }

    // Notify if child is found
    if (status === 'found' && previousStatus === 'lost') {
      await notifyVolunteers(
        `✅ Child "${child.name}" has been FOUND and is safe.`,
        child._id
      );
    }

    res.status(200).json({ success: true, data: child });
  } catch (error) {
    next(error);
  }
};

// POST /api/children/bulk-register
exports.bulkRegister = async (req, res, next) => {
  try {
    const { children } = req.body;
    if (!Array.isArray(children) || children.length === 0) {
      return res.status(400).json({ success: false, message: 'Provide an array of children' });
    }

    const clientURL = process.env.CLIENT_URL || 'http://localhost:5173';
    const results = [];

    for (const childData of children) {
      const child = await Child.create({
        ...childData,
        registeredBy: req.user._id
      });

      const qrLink = `${clientURL}/child/${child._id}`;
      const qrCodeURL = await generateQRCode(qrLink);
      child.qrCodeURL = qrCodeURL;
      child.qrCodeData = qrLink;
      await child.save();
      results.push(child);
    }

    res.status(201).json({ success: true, count: results.length, data: results });
  } catch (error) {
    next(error);
  }
};
