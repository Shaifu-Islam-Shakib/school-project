import api from "../../utils/api.tsx";

const fetchAllArticles = () => api.get('/articles')
const fetchAuthorArticles = (userId) => api.get(`/users/${userId}/articles`)
const addNewArticle = (articleData) => api.post('/articles', articleData, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
})

const updateStatus = ({ articleId, status }) => api.patch(`/articles/:${articleId}/admin/updateStatus`, status)
export {
  fetchAuthorArticles,
  fetchAllArticles,
  addNewArticle,
  updateStatus
};