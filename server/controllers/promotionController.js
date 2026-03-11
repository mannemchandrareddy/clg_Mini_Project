const Promotion = require('../models/Promotion');
const Business = require('../models/Business');

// POST /api/promotions/create
exports.createPromotion = async (req, res, next) => {
  try {
    const { businessId, title, description, couponCode, expiryDate, scanLimit } = req.body;

    const business = await Business.findById(businessId);
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    // Verify ownership
    if (business.owner.toString() !== req.user._id.toString() && req.user.role !== 'super_admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const promotion = await Promotion.create({
      business: businessId,
      title,
      description,
      couponCode: couponCode.toUpperCase(),
      expiryDate,
      scanLimit: scanLimit || 0
    });

    res.status(201).json({ success: true, data: promotion });
  } catch (error) {
    next(error);
  }
};

// GET /api/promotions
exports.getPromotions = async (req, res, next) => {
  try {
    const promotions = await Promotion.find({ active: true })
      .populate('business', 'businessName ownerName')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: promotions.length, data: promotions });
  } catch (error) {
    next(error);
  }
};

// GET /api/promotions/business/:businessId
exports.getPromotionsByBusiness = async (req, res, next) => {
  try {
    const promotions = await Promotion.find({ business: req.params.businessId })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: promotions.length, data: promotions });
  } catch (error) {
    next(error);
  }
};

// PUT /api/promotions/:id
exports.updatePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!promotion) {
      return res.status(404).json({ success: false, message: 'Promotion not found' });
    }

    res.status(200).json({ success: true, data: promotion });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/promotions/:id
exports.deletePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findByIdAndDelete(req.params.id);
    if (!promotion) {
      return res.status(404).json({ success: false, message: 'Promotion not found' });
    }

    res.status(200).json({ success: true, message: 'Promotion deleted' });
  } catch (error) {
    next(error);
  }
};
