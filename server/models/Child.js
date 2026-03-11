const mongoose = require('mongoose');

const childSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Child name is required'],
    trim: true,
    maxlength: 100
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: 0,
    max: 18
  },
  parentName: {
    type: String,
    required: [true, 'Parent name is required'],
    trim: true
  },
  parentPhone: {
    type: String,
    required: [true, 'Parent phone is required'],
    trim: true
  },
  emergencyContact: {
    type: String,
    required: [true, 'Emergency contact is required'],
    trim: true
  },
  photo: {
    type: String,
    default: ''
  },
  qrCodeURL: {
    type: String,
    default: ''
  },
  qrCodeData: {
    type: String,
    default: ''
  },
  festivalId: {
    type: String,
    default: 'medaram-jathara-2026'
  },
  status: {
    type: String,
    enum: ['safe', 'lost', 'found'],
    default: 'safe'
  },
  registeredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  lastSeenLocation: {
    latitude: Number,
    longitude: Number
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

childSchema.index({ status: 1 });
childSchema.index({ festivalId: 1 });

module.exports = mongoose.model('Child', childSchema);
