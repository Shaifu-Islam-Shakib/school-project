import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  DrawerContentScrollView, useDrawerStatus, DrawerItem
} from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux'
//import { action } from '../../redux/article/articleSlice.tsx'
import Entypo from '@expo/vector-icons/Entypo';
import { Colors } from '../../static/Color.tsx'
import * as secureStorage from '../../utils/secureStorage.tsx'
import { clearAuthorArticle } from '../../redux/article/articleSlice.tsx'
console.log(clearAuthorArticle)
import { persistor } from '../../redux/store.tsx'
import { logoutState } from '../../redux/auth/authSlice.tsx'
import { clearUserInfo } from '../../redux/user/userSlice.tsx'
const CustomDrawer = (props) => {
  const dispatch = useDispatch()
  const handleLogout = async () => {
    try {

      await persistor.purge()

      dispatch(clearAuthorArticle())
      dispatch(clearUserInfo())
      const response = await dispatch(logoutState()).unwrap()

      await secureStorage.deleteValue('token')
      props.navigation.navigate('HomeDrawer', {
        screen: 'HomeTab',
        params: {
          screen: 'Login'
        }
      })
    } catch (err) {
      console.error('Error:', err.message);

    }
  }
  return (
    <View style={styles.container}>
      <DrawerContentScrollView contentContainerStyle={styles.drawerContainer}>
        {
          props.state.routes.map((route, index) => {
            const activeRoute = props.state.routeNames[props.state.index]
            return (
              <DrawerItem
                label={route.name}
                focused={activeRoute === route.name}
                activeTintColor='plum'
                activeBackgroundColor='lightgray'
                key={route.key}
                style={styles.item}
                labelStyle={styles.label}
                onPress={() => props.navigation.navigate(route.name)}
              />

            )
          })
        }
      </DrawerContentScrollView>
      {<View style={styles.logoutContainer}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => handleLogout()}
        >
          <Entypo name="log-out" size={24} color="black" />
          <Text>logout</Text>
        </TouchableOpacity>
      </View>}

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flex: 1,
    backgroundColor: Colors.lightGray,
  },
  item: {
    marginVertical: 15,
  },
  label: {
    marginLeft: 10, // Adds gap between icon and label
    fontSize: 16, // Optional: Adjust font size for better appearance
  },
  logoutContainer: {

    position: 'absolute',
    bottom: 30,
    backgroundColor: 'gray',
    width: '100%',
    height: 47,

    borderTopWidth: 1,
    borderColor: 'lightgray',
  },
  logoutBtn: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',

    gap: 20,
    marginHorizontal: 15,
  }
});

export default CustomDrawer;