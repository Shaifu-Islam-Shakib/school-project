import * as SecureStore from 'expo-secure-store';
/*class SecureStorage {
  static async setValue(key, value) {
    await SecureStore.setItemAsync(key, value)
  }
  static async getValue(key) {
    const res = await SecureStore.getItemAsync(key)
    return res
  }
  static async deleteValue(key) {
    await SecureStore.deleteItemAsync(key)
  }

}*/
const setValue = async (key, value) => {
  await SecureStore.setItemAsync(key, value)
};
const getValue = async (key) => {
  const result = await SecureStore.getItemAsync(key)
  
  if (!result) return false;
  return result
}

const deleteValue = async (key) => {
  await SecureStore.deleteItemAsync(key)
}
export { getValue, setValue, deleteValue }