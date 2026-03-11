const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['super_admin', 'volunteer', 'business_owner', 'parent', 'public'])
    .withMessage('Invalid role'),
  handleValidationErrors
];

const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

const validateChild = [
  body('name').trim().notEmpty().withMessage('Child name is required'),
  body('age').isInt({ min: 0, max: 18 }).withMessage('Age must be between 0 and 18'),
  body('parentName').trim().notEmpty().withMessage('Parent name is required'),
  body('parentPhone').trim().notEmpty().withMessage('Parent phone is required'),
  body('emergencyContact').trim().notEmpty().withMessage('Emergency contact is required'),
  handleValidationErrors
];

const validatePromotion = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('couponCode').trim().notEmpty().withMessage('Coupon code is required'),
  body('expiryDate').isISO8601().withMessage('Valid expiry date is required'),
  handleValidationErrors
];

module.exports = { validateRegister, validateLogin, validateChild, validatePromotion };
