import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllArticle } from '../../redux/article/articleSlice.tsx';
const ArticleScreen = () => {
  const dispatch = useDispatch();
  const articles = useSelector(state => state.articles)
  useEffect(() => {
    (async () => {
      await dispatch(fetchAllArticle())
    })()
  }, [])

  const handleRenderItem = ({ item }) => {

    return (
      <View style={styles.content}>
        <Text style={styles.contentHeader}>{item.title}</Text>
        <Text style={styles.contentDate}>{item.updatedAt}</Text>
        <Text style={styles.contentText}>{item.body}</Text>

      </View>


    )
  }

  return (
    <View style={styles.container}>

      <FlatList
        data={articles}
        renderItem={handleRenderItem}
        keyExtractor={(item) => item._id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 15,
    marginVertical: 10,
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
  separator: {
    height: 2,
    width: '100%',
  }
});

export default ArticleScreen;