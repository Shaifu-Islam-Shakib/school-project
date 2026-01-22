import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack'
import HomeScreen from '../../screens/stackScreen/HomeScreen.tsx'
import RegisterScreen from '../../screens/stackScreen/RegisterScreen.tsx'
import LoginScreen from '../../screens/stackScreen/LoginScreen.tsx'
import ProfilleScreen from '../../screens/stackScreen/ProfilleScreen.tsx'
import PostArticleScreen from '../../screens/stackScreen/PostArticleScreen.tsx'
const Stack = createStackNavigator()
import { useDispatch, useSelector } from 'react-redux'
const StackNavigator = () => {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const auth = useSelector(state => state.auth)

  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name='Home' component={HomeScreen} />

      <Stack.Screen name='Register' component={RegisterScreen} />
{isLoggedIn?
      <Stack.Screen name='Profile' component={ProfilleScreen} />:
      <Stack.Screen name='Login' component={LoginScreen} />
}
      <Stack.Screen name='Post' component={PostArticleScreen} />
    </Stack.Navigator>
  );
};



export default StackNavigator;