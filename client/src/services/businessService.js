import API from './api';

export const registerBusiness = (data) => API.post('/business/register', data);
export const getBusinesses = (params) => API.get('/business', { params });
export const approveBusiness = (id) => API.patch(`/business/${id}/approve`);
