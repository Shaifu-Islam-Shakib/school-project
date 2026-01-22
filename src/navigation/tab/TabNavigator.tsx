
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigator from '../stack/StackNavigator.tsx'
import SettingScreen from '../../screens/tabScreen/SettingScreen.tsx'
import ArticleScreen from '../../screens/tabScreen/ArticleScreen.tsx'
import CustomTabBar from './CustomTabBar.tsx'
const Tab = createBottomTabNavigator();
const TabNavigator = () => {
  return (
    <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />
    } screenOptions={{
      headerShown: false
    }}>
      <Tab.Screen name="HomeTab" component={StackNavigator} initialParams={{ headerTitle: 'Home' }} />
      <Tab.Screen name="Article" component={ArticleScreen} initialParams={{ headerTitle: 'Article' }} />
      <Tab.Screen name="Settings" component={SettingScreen} initialParams={{
        headerTitle: 'Settings'
      }} />
    </Tab.Navigator>
  );
};



export default TabNavigator;