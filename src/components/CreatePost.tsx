
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import InputComponent from '../utils/InputComponent.tsx'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import pickImage from '../utils/imagePicker.tsx'
import useSendPostData from '../utils/sendPostData.tsx';
const CreatePost = () => {
  const [postData, setPostData] = useState({
    title: '',
    body: ''
  })
  const [image, setImage] = useState(null)
  const sendPostData = useSendPostData()

  const handlePostData = (field, value) => {
    setPostData({ ...postData, [field]: value })
  }
  const handleImage = async () => {
    try {
      const imageUri = await pickImage()
      setImage(imageUri)
    } catch (err) {
      console.error('Error:', err.message);

    }
  }
  const submitData = async () => {
    try {
      if (!image) return null
      const {
        code
      } = await sendPostData(image, postData);
      if (code === 201) {
        setPostData({
          title: '',
          body: ''
        })
      }
    } catch (err) {
      console.log(err)
      console.log('submisdiom error')
      //  console.error('Error:', err.response?.data);

    }
  }
  return (
    <View style={styles.container}>
      <View style={styles.postContainer}>
        <InputComponent
          placeholder='Enter title'
          value={postData.title}
          onChangeText={(text) => handlePostData('title', text)}
        />
        <InputComponent
          placeholder='Enter body'
          value={postData.body}
          onChangeText={(text) => handlePostData('body', text)}
        />
        <TouchableOpacity onPress={handleImage}>
          <MaterialIcons name="add-photo-alternate" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitBtn} onPress={() => submitData()}>
          <Text style={styles.btnText}>Submit Data</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  postContainer: {
    gap: 10,
    width: '80%',

  },
  submitBtn: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: 'purple',
    borderRadius: 8,

  },
  btnText: {
    fontSize: 15,
    fontWeight: 'bold',
  }
});

export default CreatePost;