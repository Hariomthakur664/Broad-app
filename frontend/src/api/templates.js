import api from './instance';

export const getTemplates = () => api.get('/api/templates').then(r=>r.data);
export const createTemplate = (body) => api.post('/api/templates', body).then(r=>r.data);
export const updateTemplate = (id, body) => api.put(`/api/templates/${id}`, body).then(r=>r.data);
export const deleteTemplate = (id) => api.delete(`/api/templates/${id}`).then(r=>r.data);
