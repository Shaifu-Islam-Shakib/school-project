import * as secureStorage from './secureStorage.tsx';

const storedCookie = async (cookies) => {
  try {
    if (typeof cookies === 'object') {
      await secureStorage.setValue('allCookies', JSON.stringify(cookies))
    }
    for (let [key, value] of Object.entries(cookies)) {
      if (key.includes('token') || key.includes('session')) {
        
        await secureStorage.setValue(key, value)
      }
    }
  } catch (error) {
    console.log('Error in storing cookie: ', error.message);
  }
}

const getStoredCookie = async (key) => {
  try {
    const cookie = await secureStorage.getValue(key);
    return cookie
  } catch (error) {
    console.log('Error in getting cookie: ', error);
    return null
  }

}

const deleteStoredCookie = async (key) => {
  try {
    const result = await secureStorage.deleteValue(key);
  } catch (error) {
    console.error(error);

  }
}

export {
  storedCookie,
  getStoredCookie,
  deleteStoredCookie
};