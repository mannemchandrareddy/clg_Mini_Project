const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
  business: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Promotion title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    default: '',
    maxlength: 1000
  },
  couponCode: {
    type: String,
    required: [true, 'Coupon code is required'],
    uppercase: true,
    trim: true
  },
  expiryDate: {
    type: Date,
    required: [true, 'Expiry date is required']
  },
  scanLimit: {
    type: Number,
    default: 0 // 0 = unlimited
  },
  scanCount: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  imageURL: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

promotionSchema.methods.isValid = function () {
  if (!this.active) return false;
  if (new Date() > this.expiryDate) return false;
  if (this.scanLimit > 0 && this.scanCount >= this.scanLimit) return false;
  return true;
};

module.exports = mongoose.model('Promotion', promotionSchema);
