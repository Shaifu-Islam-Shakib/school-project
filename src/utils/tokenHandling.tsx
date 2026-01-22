const extractTokenFromResponse = (response) => {
  try {
    const cookies = {}
    let setCookieHeader;
    if (response.headers['set-cookie'] || response.headers['Set-Cookie']) {
      setCookieHeader = response.headers['set-cookie'] ?? response.headers['Set-Cookie']
    }
    if (!setCookieHeader) return null
    const cookieArray = Array.isArray(setCookieHeader) ? setCookieHeader : [setCookieHeader];
    cookieArray.forEach(cookieStr => {
      if (cookieStr) {
        console.log(cookieStr)
        const cookiePart = cookieStr.split(';')[0];
        const duration = cookieStr.split(';')[1];
        const [key, value] = cookiePart.split('=')
        if (key && value) {
          cookies[key] = value
        }

      }
    })

    return Object.keys(cookies).length > 0 ? cookies : null
  } catch (error) {
    console.error(error);
    return null
  }
}

const cookieFormatToHeader = (cookies) => { 
  return Object.entries(cookies).map(([key,value]) =>`${key}=${value}`).join('; ')
}
export default extractTokenFromResponse;