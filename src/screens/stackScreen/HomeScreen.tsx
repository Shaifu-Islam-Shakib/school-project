
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StorageAccessFramework as SAF } from 'expo-file-system';
import pickImage from '../../utils/imagePicker.tsx'
import SecureStorage from '../../utils/secureStorage.tsx'
import api from '../../utils/api.tsx'
import * as FileSystem from 'expo-file-system';
import { deleteStoredCookie, getStoredCookie } from '../../utils/storedCookie.tsx'
const HomeScreen = ({ navigation }) => {

  const handleMiddlewaer = async () => {
    try {
      const res = await api.get('/articles')
      if (res.ok) console.log(res.data)
    } catch (err) {
      console.error('Error:', err.message);

    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Wellcome</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => pickImage()}>
        <Text style={styles.btnText}>PickImage</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Profile')}>
        <Text style={styles.btnText}>Go To Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => handleMiddlewaer()}>
        <Text style={styles.btnText}>Middlewear Check</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    padding: 8,
    backgroundColor: 'plum',
    marginTop: 25,
  },
  headerText: {
    fontSize: 30,
  },
  btnText: {
    fontSize: 17,
    color: 'white',
  }
});

export default HomeScreen;

