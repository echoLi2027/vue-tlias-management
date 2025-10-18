import request from '@/utils/request'

export const queryEmp = (name, gender, begin, end, page, pageSize) => request.get(`/emps?name=${name}&gender=${gender}&begin=${begin}&end=${end}&page=${page}&pageSize=${pageSize}`)

export const addApi = (data) => request.post('/emps', data)

export const queryInfoApi = (id) => request.get(`/emps/${id}`)

export const updateApt = (data) => request.put('/emps', data)

export const deleteApi = (ids) => request.delete(`emps?ids=${ids}`)