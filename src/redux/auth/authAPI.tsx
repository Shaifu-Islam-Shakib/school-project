import api from '../../utils/api.tsx';

const loginApi = (data) => api.post('/auth/login',data)
const logoutApi = () => api.post('/auth/logout')
export {loginApi,logoutApi} 