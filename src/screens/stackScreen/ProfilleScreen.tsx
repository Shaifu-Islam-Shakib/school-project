import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Button, Alert, FlatList, Image, Pressable, Modal } from 'react-native';
import axios from 'axios'
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import pickImage from '../../utils/imagePicker.tsx'
import CoverModal from '../../modal/CoverImage.tsx'
import { useDispatch, useSelector } from 'react-redux'
import { uploadImage } from '../../redux/user/userSlice.tsx'
import { fetchAuthorArticle } from '../../redux/article/articleSlice.tsx'
import updateImage from '../../utils/updateImage.tsx'


const ProfilleScreen = ({ navigation }) => {
  const [isImageModalVisible, setImageModalVisible] = useState(false);
  const dispatch = useDispatch()
  const { userInfo } = useSelector(state => state.user)
  const userId = userInfo?._id
  const coverUri = userInfo?.cover.at(-1)
  const avaterUri = userInfo?.avater[userInfo?.avater.length - 1]
  useEffect(() => {
    if (!userId) return
    (async () => {
      await dispatch(fetchAuthorArticle(userId))
    })()

  }, [dispatch, userId])

  const { authorArticles, byId } = useSelector(state => state.articles)
  const articles = authorArticles && authorArticles[userId] ? authorArticles[userId]?.map(id => byId[id]) : []

  /* upload Images */
  const handleUploads = async (fieldName) => {
    const formdata = await updateImage(fieldName)
    if (formdata) {
      await dispatch(uploadImage({ userId, formdata }))
    }
  }

  /* Handle Render Item of FlatList */

  const handleRenderItem = ({ item }) => {

    return (
      <View style={styles.content}>
        <Text style={styles.contentHeader}>{item.title}</Text>
        <Text style={styles.contentDate}>{item.updatedAt}</Text>
        <Text style={styles.contentText}>{item.body}</Text>
      </View>
    )
  }

  const handleShowAvatar = () => {
    setImageModalVisible(true)
  }

  return (
    <View style={styles.container} >
      <View style={styles.coverContainer}>
        <Menu>
          <MenuTrigger>

            <Image source={{ uri: coverUri }} style={styles.avater} />

          </MenuTrigger>
          <MenuOptions customStyles={menuStyles}>
            <MenuOption onSelect={handleShowAvatar} text="Show Cover" />
            <MenuOption onSelect={() => handleUploads('cover')} text="Change Cover" />
            <MenuOption onSelect={() => Alert.alert('Remove Avatar')} text="Remove Cover" />
          </MenuOptions>
        </Menu>



        {/* cover photo modal */}
        <CoverModal isImageModalVisible={isImageModalVisible} setImageModalVisible={setImageModalVisible} coverPhotoUri={{ uri: coverUri }} />
      </View>

      {/* Avater Section */}

      <View style={styles.avaterContainer} >
        <View style={styles.imageContainer}>

          <Menu>
            <MenuTrigger>
              <Image source={{ uri: avaterUri }} style={styles.avater} />
            </MenuTrigger>
            <MenuOptions customStyles={menuStyles}>
              <MenuOption onSelect={handleShowAvatar} text="Show Avatar" />
              <MenuOption onSelect={() => handleUploads('avater')} text="Change Avatar" />
              <MenuOption onSelect={() => Alert.alert('Remove Avatar')} text="Remove Avatar" />
            </MenuOptions>
          </Menu>

        </View>

        {
          <CoverModal
            isImageModalVisible={isImageModalVisible} setImageModalVisible={setImageModalVisible} coverPhotoUri={{ uri: avaterUri }}
          />

        }

      </View>

      {/* Info Container*/}

      <View style={styles.infoContainer}></View>
      <View style={styles.postContainer}>
        <TouchableOpacity style={styles.addPostBtn} onPress={() => navigation.navigate('Post')}>
          <Text style={[styles.modelText, { paddingVertical: 15 }]}>Add Post</Text>
        </TouchableOpacity>
      </View>

      {/*Content container*/}


      <FlatList
        data={articles}
        renderItem={handleRenderItem}
        keyExtractor={(item) => item._id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.flatListContainer}
        ListFooterComponentStyle={{ marginBottom: 20 }}

      />


    </View >
  );
};

const styles = StyleSheet.create({
  flatListContainer: {
    marginBottom: 50
  },
  container: {
    flex: 1,
    marginBottom: 100,
  },
  coverContainer: {
    height: '20%',

  },
  avaterContainer: {
    height: 130,
    width: 130,
    backgroundColor: 'darkblue',
    borderRadius: 70,

    position: 'absolute',
    top: 70,
    left: 0
  },
  coverPhoto: {
    width: '100%',
    height: '100%', // Adjust as needed
  },
  avater: {
    resizeMode: 'cover',


    width: '100%',
    height: '100%',
  },
  imageContainer: {
    borderRadius: 70,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    resizeMode: 'contain',
  },
  modalContainer: {

    width: 100,
    backgroundColor: 'gray',
    position: 'absolute',
    top: 220,
    left: 70,
    height: '50%',
  },
  modelText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  addPostBtn: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: 'plum',
    boborderRadius: 6,
  },
  content: {
    paddingHorizontal: 15,


  },
  contentHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
  },
  contentDate: {
    fontSize: 9,
  },
  contentText: {
    marginTop: 4,
  },
  postImage: {
    width: 200,
    height: 200,
  },
  separator: {
    height: 2,
    width: '100%',
  }
});
const menuStyles = {
  optionsContainer: {
    backgroundColor: '#fff',
    borderRadius: 5,
    width: 150,
    marginLeft: 300,
    marginTop: 170,
  },
  optionWrapper: {
    padding: 10,
  },
  optionText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
  contentContainer: {

  }
};

export default ProfilleScreen;