
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomDrawer from '../navigation/drawer/CustomDrawer.tsx'
import { createDrawerNavigator } from '@react-navigation/drawer'
import TabNavigator from './tab/TabNavigator.tsx'
import HelpScreen from '../screens/drawerScreen/HelpScreen.tsx'
import CustomHeader from '../components/CustomHeader.tsx'
const Drawer = createDrawerNavigator()
const RootNavigation = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />
    } screenOptions={{
      header: (props) => <CustomHeader {...props} />,
      drawerStyle: {
        width: 250,
        borderRadius: 8,
      }
    }}>
      <Drawer.Screen name='HomeDrawer' component={TabNavigator} initialParams={{ headerTitle: 'Home' }} options={{
        drawerItemStyle: { display: 'none' },
        drawerLabel: () => null,
          drawerIcon: () => null,
      }} />
      <Drawer.Screen name='Help' component={HelpScreen} />
    </Drawer.Navigator>
  );
};



export default RootNavigation;