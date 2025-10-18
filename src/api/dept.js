import request from '@/utils/request'

export const queryAllApi = () => request.get('/depts')

export const addDeptApi = (data) => request.post('/depts',data)

export const searchByIdApi = (id) => request.get(`/depts/${id}`)

export const updateApi = (dept) => request.put(`/depts`, dept)

export const deleteDeptApi = (id) => request.delete(`/depts?id=${id}`)



