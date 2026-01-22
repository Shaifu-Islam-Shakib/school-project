import React, { useState } from 'react';
import { View, Alert, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Colors } from '../../static/Color.tsx'
import Ionicons from '@expo/vector-icons/Ionicons';
const CustomTabBar = (props) => {
  const [hasUnchanged, setHasUnchanged] = useState(true)
  const handlePress = (route, isFocused) => {
    const event = props.navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true
    });
    if (!isFocused && !event.defaultPrevented) {
      if (hasUnchanged) {
        event.preventDefault()
        Alert.alert(
          'Unsaved Changes',
          'You have unsaved changes. Are you sure you want to leave?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Leave',
              style: 'destructive',
              onPress: () => {
                // Manually proceed with the navigation action
                props.navigation.navigate(route.name);
              },
            },
          ]
        );
      } else {
        props.navigation.navigate(route.name)
      }
    }
  }
  let iconName = {
    HomeTab: 'home',
    Settings: 'settings',
    Profile:'person'
  };
  let icon;
  return (
    <SafeAreaView >
      <View style={styles.tabContainer}>
        {

          props.state.routes.map(route => {
            const activeRoute = props.state.routeNames[props.state.index]
            const isFocused = activeRoute === route.name

            icon = isFocused ? iconName[route.name] : `${iconName[route.name]}-outline`
            
            return (
              <TouchableOpacity
                key={route.key}
                style={[styles.btn]}
                onPress={() => handlePress(route, isFocused)}
              >
                { /* <Text style={styles.btnText}>{route.name}</Text>*/}
                <Ionicons name={icon} color={isFocused ? 'purple' : "gray"} size={25} />
              </TouchableOpacity>
            )
          })
        }
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 40,
    backgroundColor: Colors.lightGray,
    borderRadius: 10,
    elevation: 10,

  },
  btn: {
    flex: 1,
    color: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  btnText: {
    color: 'white',
    fontSize: 18,
  }
});

export default CustomTabBar;