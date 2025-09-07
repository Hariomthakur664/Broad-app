import api from './instance';

export const getContacts = () => api.get('/api/contacts').then(r=>r.data);
export const createContact = (body) => api.post('/api/contacts', body).then(r=>r.data);
export const updateContact = (id, body) => api.put(`/api/contacts/${id}`, body).then(r=>r.data);
export const deleteContact = (id) => api.delete(`/api/contacts/${id}`).then(r=>r.data);
