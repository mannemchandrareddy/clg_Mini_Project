import API from './api';

export const getDashboardStats = () => API.get('/analytics/dashboard');
export const getScansPerHour = () => API.get('/analytics/scans-per-hour');
export const getTopPromotions = () => API.get('/analytics/top-promotions');
export const getActiveVolunteers = () => API.get('/analytics/active-volunteers');
