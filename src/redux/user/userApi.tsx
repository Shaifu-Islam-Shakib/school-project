import api from '../../utils/api.tsx'
const fetchUserProfile = (userId) => api.get(`/users/${userId}/profile`)
const upload_image = (userId,formdata) => api.patch(`/users/${userId}/uploads`,formdata,{
  headers: {
      'Content-Type': "multipart/form-data"
    },
})
export { fetchUserProfile, upload_image };