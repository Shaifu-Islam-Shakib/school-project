import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, Text, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigationState } from '@react-navigation/native';
import getHeaderTitle from '../utils/getHeaderTitle.tsx'
const CustomHeader = ({ navigation, route }) => {

  const [header, setHeader] = useState('Home')
  const navigationState = useNavigationState(state => state)

  useEffect(() => {
    const isHeaderExist = getHeaderTitle(navigationState)
    if (isHeaderExist) {
      setHeader(isHeaderExist)
    }
    // getHeaderTitle(navigationState, setHeader)
  }, [navigationState])

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.headerContainer}>
        <View style={styles.headerLeftContainer}>
          <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
            <Ionicons name="menu-outline" size={28} color="white" />
          </TouchableOpacity>
          <Text style={[styles.commonText, { fontSize: 20 }]}>{header}</Text>
        </View>
        <View style={styles.headerRightContainer}>
          <TouchableOpacity>
            <Ionicons name="notifications" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('HomeDrawer', {
            screen: 'HomeTab',
            params: { screen: 'Login' }
          })}>
            <Text style={styles.commonText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );

};

const styles = StyleSheet.create({
  container: {

    paddingTop: StatusBar.currentHeight,
    paddingBottom: StatusBar.currentHeight - 17,
    backgroundColor: 'darkblue',
    justifyContent: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  headerRightContainer: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
  headerLeftContainer: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
  commonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  btn: {
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: 'purple',
  }
})

export default CustomHeader;