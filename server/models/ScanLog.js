const mongoose = require('mongoose');

const scanLogSchema = new mongoose.Schema({
  child: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Child',
    required: true
  },
  scannedBy: {
    type: String,
    default: 'anonymous'
  },
  action: {
    type: String,
    enum: ['view', 'call_parent', 'report_found'],
    default: 'view'
  },
  location: {
    latitude: Number,
    longitude: Number
  },
  deviceInfo: {
    type: String,
    default: ''
  },
  ipAddress: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

scanLogSchema.index({ child: 1 });
scanLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ScanLog', scanLogSchema);
