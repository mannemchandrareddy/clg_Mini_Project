const Business = require('../models/Business');

// POST /api/business/register
exports.registerBusiness = async (req, res, next) => {
  try {
    const { businessName, ownerName, phone, description, category } = req.body;

    const business = await Business.create({
      businessName,
      ownerName,
      owner: req.user._id,
      phone,
      description,
      category
    });

    res.status(201).json({ success: true, data: business });
  } catch (error) {
    next(error);
  }
};

// GET /api/business
exports.getBusinesses = async (req, res, next) => {
  try {
    const { approved } = req.query;
    const query = {};
    if (approved !== undefined) query.approved = approved === 'true';

    // Business owners see only their own
    if (req.user && req.user.role === 'business_owner') {
      query.owner = req.user._id;
    }

    const businesses = await Business.find(query)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: businesses.length, data: businesses });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/business/:id/approve
exports.approveBusiness = async (req, res, next) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );

    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    res.status(200).json({ success: true, data: business });
  } catch (error) {
    next(error);
  }
};
