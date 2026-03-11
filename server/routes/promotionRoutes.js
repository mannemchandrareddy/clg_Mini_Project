const express = require('express');
const router = express.Router();
const {
  createPromotion,
  getPromotions,
  getPromotionsByBusiness,
  updatePromotion,
  deletePromotion
} = require('../controllers/promotionController');
const { protect, authorize } = require('../middleware/auth');
const { validatePromotion } = require('../middleware/validate');

router.get('/', getPromotions);
router.get('/business/:businessId', protect, getPromotionsByBusiness);
router.post('/create', protect, authorize('business_owner', 'super_admin'), validatePromotion, createPromotion);
router.put('/:id', protect, authorize('business_owner', 'super_admin'), updatePromotion);
router.delete('/:id', protect, authorize('business_owner', 'super_admin'), deletePromotion);

module.exports = router;
