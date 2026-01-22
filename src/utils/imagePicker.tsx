import * as ImagePicker from 'expo-image-picker';
import { View, Text, StyleSheet, Alert } from 'react-native';

const requestPermission = async () => {
  const { status } = await ImagePicker.getMediaLibraryPermissionsAsync();


  if (status !== 'granted') {
    Alert.alert(
      'Permission Required',
      'This app needs access to your media library to select images and videos.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Grant Permission', onPress: () => ImagePicker.requestMediaLibraryPermissionsAsync() }
      ]
    );
    return false;
  }
  return true;
};

const pickImage = async (setImageUri = null) => {
  try {
    // Uncomment if you want to check permissions
    const isPermissionGranted = await requestPermission();
    if (!isPermissionGranted) return null;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'], // Better than string array
      allowsEditing: false,
      quality: 1,
      aspect: [4, 3], // Fixed aspect ratio (numbers, not string)
      base64: false,
    });

    if (!result.canceled) {
      // console.log('Selected media:', result);

      // If setImageUri is a function, call it with the asset
      // if (typeof setImageUri === 'function') {
      //         setImageUri(result.assets[0].uri); // For single selection
      //       }

      return  result.assets[0].uri; // Return the selected asset
    } else {
      console.log('User cancelled the picker');
      return null;
    }
  } catch (error) {
    console.error('Error picking image:', error);
    Alert.alert('Error', 'Failed to pick media. Please try again.');
    return null;
  }
};



export default pickImage;