
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CreatePost from '../../components/CreatePost.tsx';
const PostArticleScreen = () => {
  return (
    <View style={styles.container}>
      <CreatePost />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {

  },
});

export default PostArticleScreen;