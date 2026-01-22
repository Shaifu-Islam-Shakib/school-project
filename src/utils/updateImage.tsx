import pickImage from './imagePicker.tsx'
import api from './api.tsx';

const updateImage = async (fieldName) => {
  const uri = await pickImage()
  if (!uri) return null
  const filename = uri.split('/').pop();
  const match = /\.(\w+)$/.exec(filename)
  const type = match && ['jpg', 'jpeg', 'webp', 'png', 'gif'].some(field => field === match[1]) ? `image/${match[1]}` : `application/${match[1]}`
  const file = {
    uri,
    type,
    name: filename
  }
  
  const formData = new FormData()
  formData.append(fieldName, file)
  return formData;
}
export default updateImage;