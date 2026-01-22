import api from './api.tsx'
import { useDispatch, useSelector } from 'react-redux'
import { addNewArticles } from '../redux/article/articleSlice.tsx'
const useSendPostData = () => {
  
  const dispatch = useDispatch()
  const sendPostData = async (imageUri, data) => {

    if (!imageUri && !data) return null;
    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename)
    const type = match && ['jpeg', 'jpg', 'png', 'gif', 'webp'].some(field => field === match[1]) ? `image/${match[1]}` : `application/${match[1]}`;
    const formData = new FormData()
    const file = {
      uri: imageUri,
      type: type,
      name: filename
    }
    formData.append('file', file)
    //console.log('formData instance:', formData instanceof FormData); // Should log true
    formData.append('data', JSON.stringify(data))
    //console.log(api.defaults.baseURL); // Ensure it’s correct (e.g., http://localhost:3000)
    try {
      /* const response = await api.post('/articles', formData,{
         headers: {
                'Content-Type': "multipart/form-data"
              },
              withCredentials:true
      }) */
      
      const payload = await dispatch(addNewArticles(formData)).unwrap()
      //console.log('payload: ', payload)
      return payload
      // return response;
    } catch (error) {
      console.log('come from send post error')
      if (error.response) {
        // Server responded with a status code outside 2xx
        console.log('Server Error:', error.response.status, error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        console.log('Network Error:', error.request);
      } else {
        // Something else caused the error
        
        console.log('Error:', error.message);
      }

    }
  }
  return sendPostData
};
export default useSendPostData

/*if (!uri) return null
      const fileName = uri.split('/').pop() || 'image.jpeg'
      const match = /\.(\w+)$/.exec(fileName)
      
      const type = match && ['jpeg', 'jpg', 'png', 'gif', 'webp'].some(field => {
        
        return field === match[1]}) ? `image/${match[1]}` : `application/${match[1]}`

      const formData = new FormData();
      formData.append('file', {
        uri: uri,
        type: type,
        name: fileName

      })

*/