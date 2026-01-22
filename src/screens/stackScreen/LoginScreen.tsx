

import React, { useState } from 'react';
import { View, SafeAreaView, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import InputComponent from '../../utils/InputComponent.tsx'
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '../../static/Color.tsx'
import axios from 'axios';
import * as SecureStorage from '../../utils/secureStorage.tsx'
import api from '../../utils/api.tsx'
import validateData from '../../utils/validateForm.tsx'
import { useDispatch, useSelector } from 'react-redux'
import { loginState } from '../../redux/auth/authSlice.tsx'
const LoginScreen = ({ navigation }) => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({
    email: '', password: '', apiError: ''
  })
  const dispatch = useDispatch()
  const userData = useSelector(state => {

    return state.auth
  })
  const handleForm = (field, value) => {

    setLoginData({
      ...loginData, [field]: value
    })
    setErrors({ ...errors, [field]: '', apiError: '' })
  };

  const handleLoginData = async () => {

    const isValid = validateData(loginData, errors, setErrors, 'login')

    if (isValid) {
      try {
        dispatch(loginState(loginData))
        userData ? setLoginData({
          email: '',
          password: ''
        }) &&
          setErrors({
            email: '', password: '', apiError: ''
          }) &&
          navigation.navigate('Profile')
          : null

      } catch (error) {

        setErrors({ ...errors, apiError: error?.errorInfo?.formatedErrorMessage })
      }
    }

  };
  return (
    <SafeAreaView style={styles.container}>
      {errors.apiError ?
        <View style={styles.errorMainContainer}>
          <View style={styles.errorContainer}>
            <Ionicons name="warning" size={20} color="red" />
            <Text style={styles.errorText}>{errors.apiError}</Text>
          </View>
        </View>
        : null
      }
      <View style={styles.formContainer}>


        <View style={styles.commonFormContainer}>
          <InputComponent
            placeholder='Enter Your email'
            value={loginData.email}
            onChangeText={(text) => handleForm('email', text)}
            errors={errors.email}
            secureTextEntry={false}
          />
          <InputComponent
            placeholder='Enter Your password'
            value={loginData.password}
            onChangeText={(text) => handleForm('password', text)}
            errors={errors.password}
            secureTextEntry={false}
          />

        </View>
        <TouchableOpacity style={styles.btn} onPress={() => handleLoginData()}>
          <Text style={[styles.commonText, { textAlign: 'center', }]}>Log in</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.registerContainer}>
        <Text style={styles.commonText}>Don't have you account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.registerBtn}>
          <Text style={[styles.commonText, { fontSize: 15 }]}>Register</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContainer: {
    width: '85%',
    backgroundColor: 'lightgray',
    paddingHorizontal: 18,
    paddingVertical: 13,
    gap: 17,
    elevation: 9,
    borderRadius: 8,
  },
  commonFormContainer: {
    gap: 10,
    alignItems: 'flex-start',
    width: '100%',

  },
  commonText: {
    fontWeight: 'bold',
    fontSize: 18,
    color: 'black',
  },
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'gray',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    width: '100%',
  },
  btn: {
    backgroundColor: Colors.olive,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 9,
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
  },
  registerBtn: {
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: Colors.lightGreen
  },
  errorMainContainer: {
    width: '100%',

    alignItems: 'center',
  },
  errorContainer: {
    flexDirection: 'row',
    gap: 10,
    borderColor: 'red',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
    justifyContent: 'center',
    marginBottom: 15,
    width: '80%',
  },

  errorText: {
    fontSize: 14,
  }
});

export default LoginScreen;