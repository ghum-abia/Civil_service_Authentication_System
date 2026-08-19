import { api} from './api';

export const superService = {  

getDashboardStats: async () => {
    const response = await api.get('/super-admin/stats');
    return response.data;
  },
  //manage mda endpoint
  getMdas: () => api.get('/mdas'),
  createMda: (data) => api.post('/mdas', data),
  updateMda: (mdaId, data) => api.put(`/mdas/${mdaId}`, data),
  deleteMda: (mdaId) => api.delete(`/mdas/${mdaId}`),


  //manage department endpoint
  createDepartment: (mdaId, data) => api.post(`/departments`, data),
  updateDepartment: (mdaId, deptId, data) => api.put(`/departments/${deptId}`, data),
  deleteDepartment: (mdaId, deptId) => api.delete(`/departments/${deptId}`),
 
  // Unit Management
  createUnit: (mdaId, deptId, data) => 
    api.post(`/super-admin/mdas/${mdaId}/departments/${deptId}/units`, data),
  updateUnit: (unitId, data) => 
    api.put(`/super-admin/units/${unitId}`, data),
  deleteUnit: (unitId) => 
    api.delete(`/super-admin/units/${unitId}`),

  //User Management
  getUsers: () => api.get('/super-admin/users'),
 promoteUser: (id, payload) => api.put(`/super-admin/users/${id}/promote`, payload), 
 downgradeUser: (id) => api.put(`/super-admin/users/${id}/downgrade`),
  activateUser: (id) => api.put(`/super-admin/users/${id}/activate`),
  reassignUser: (id, data) => api.put(`/super-admin/users/${id}/reassign`, data),
};