import API from './api';

export const createPromotion = (data) => API.post('/promotions/create', data);
export const getPromotions = () => API.get('/promotions');
export const getPromotionsByBusiness = (businessId) => API.get(`/promotions/business/${businessId}`);
export const updatePromotion = (id, data) => API.put(`/promotions/${id}`, data);
export const deletePromotion = (id) => API.delete(`/promotions/${id}`);
