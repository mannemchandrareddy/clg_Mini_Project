const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
  businessName: {
    type: String,
    required: [true, 'Business name is required'],
    trim: true,
    maxlength: 200
  },
  ownerName: {
    type: String,
    required: [true, 'Owner name is required'],
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    trim: true
  },
  description: {
    type: String,
    default: '',
    maxlength: 1000
  },
  category: {
    type: String,
    default: 'general'
  },
  approved: {
    type: Boolean,
    default: false
  },
  logoURL: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Business', businessSchema);
