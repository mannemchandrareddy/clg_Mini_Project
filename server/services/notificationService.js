const Notification = require('../models/Notification');
const User = require('../models/User');

const createNotification = async ({ recipientId, type, message, childId = null }) => {
  try {
    const notification = await Notification.create({
      recipient: recipientId,
      type,
      message,
      child: childId
    });
    return notification;
  } catch (error) {
    console.error('Notification creation failed:', error.message);
    return null;
  }
};

const notifyVolunteers = async (message, childId = null) => {
  try {
    const volunteers = await User.find({ role: 'volunteer', isActive: true });
    const notifications = volunteers.map(v => ({
      recipient: v._id,
      type: 'lost_child',
      message,
      child: childId
    }));
    await Notification.insertMany(notifications);
  } catch (error) {
    console.error('Volunteer notification failed:', error.message);
  }
};

const notifyAdmins = async (message, type = 'general') => {
  try {
    const admins = await User.find({ role: 'super_admin', isActive: true });
    const notifications = admins.map(a => ({
      recipient: a._id,
      type,
      message
    }));
    await Notification.insertMany(notifications);
  } catch (error) {
    console.error('Admin notification failed:', error.message);
  }
};

module.exports = { createNotification, notifyVolunteers, notifyAdmins };
