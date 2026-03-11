import API from './api';

export const logScan = (data) => API.post('/scan/log', data);
export const getScanStats = () => API.get('/scan/stats');
