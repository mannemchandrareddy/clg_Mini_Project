import API from './api';

export const registerChild = (data) => API.post('/children/register', data);
export const getChildren = (params) => API.get('/children', { params });
export const getChildById = (id) => API.get(`/children/${id}`);
export const updateChildStatus = (id, data) => API.patch(`/children/${id}/status`, data);
export const bulkRegisterChildren = (data) => API.post('/children/bulk-register', data);
