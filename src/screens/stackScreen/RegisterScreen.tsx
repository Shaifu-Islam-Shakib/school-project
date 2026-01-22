
import React, { useState } from 'react';
import axios from 'axios'
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import validateData from '../../utils/validateForm.tsx'
import InputField from '../../utils/InputComponent.tsx'
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '../../static/Color.tsx'
import api from '../../utils/api.tsx'
const RegisterScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
    phone: ""
  })
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    phone: "",
    apiError: ''
  })
  const handleForm = (field, value) => {
    setFormData({ ...formData, [field]: value })
    setErrors({ ...errors, [field]: '', apiError: '' })

  };
  const handleFormData = async () => {
    
    const isvalid = validateData(formData, errors, setErrors, 'register')
    console.log('register:',isvalid)
    
    
    console.log('enter')
    if (isvalid) {
      try {
        const response = await api.post('/auth/register', formData)
        Alert.alert('Registration Successfull')
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          gender: '',
          phone: ""
        })
        setErrors({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          phone: ""
        })
      } catch (error) {
        setErrors({ ...errors, apiError: error.errorInfo.formatedErrorMessage })
      }

    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior='height'>
      {errors.apiError ?
        <View style={styles.errorMainContainer}>
          <View style={styles.errorContainer}>
            <Ionicons name="warning" size={20} color="red" />
            <Text style={styles.apiErrorText}>{errors.apiError}</Text>
          </View>
        </View>
        : null
      }
      <View style={styles.formContainer}>
        { /*  <View style={styles.inputContainer}>
          <TextInput
            placeholder=' Enter your Name'
            value={formData.name}
            onChangeText={(text) => handleForm('name', text)}
            style={[styles.textInput, errors.name && styles.inputError]}
          />
          {
            errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null
          }
        </View>

        <View>
          <TextInput
            placeholder=' Enter your email'
            value={formData.email}
            onChangeText={(text) => handleForm('email', text)}
            style={[styles.textInput, errors.email && styles.inputError]}
          />
          {
            errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null
          }
        </View>
        <View>
          <TextInput
            placeholder=' Enter your password'
            value={formData.password}
            onChangeText={(text) => handleForm('password', text)}
            style={[styles.textInput, errors.password && styles.inputError]}
          />
          {
            errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null
          }
        </View>
        <View>
          <TextInput
            placeholder='re-type your password'
            value={formData.confirmPassword}
            onChangeText={(text) => handleForm('confirmPassword', text)}
            style={[styles.textInput, errors.confirmPassword && styles.inputError]}
          />
          {
            errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null
          }
        </View>
        <View>
          <TextInput
            placeholder=' Enter your phone'
            value={formData.phone}
            onChangeText={(text) => handleForm('phone', text)}
            style={[styles.textInput, errors.phone && styles.inputError]}
          />
          {
            errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null
          }
        </View>*/}
        <InputField
          placeholder="Enter your Name"
          value={formData.name}
          onChangeText={(text) => handleForm('name', text)}
          errors={errors.name}
        />
        <InputField
          placeholder="Enter your Username"
          value={formData.username}
          onChangeText={(text) => handleForm('username', text)}
          errors={errors.username}
        />
        <InputField
          placeholder="Enter your email"
          value={formData.email}
          onChangeText={(text) => handleForm('email', text)}
          errors={errors.email}

        />
        <InputField
          placeholder="Enter your password"
          value={formData.password}
          onChangeText={(text) => handleForm('password', text)}
          errors={errors.password}
          secureTextEntry
        />
        <InputField
          placeholder="Re-type your password"
          value={formData.confirmPassword}
          onChangeText={(text) => handleForm('confirmPassword', text)}
          errors={errors.confirmPassword}

        />
        <InputField
          placeholder="Enter your phone"
          value={formData.phone}
          onChangeText={(text) => handleForm('phone', text)}
          errors={errors.phone}

        />

        <View style={styles.pickerContainer}>
          {<Picker style={styles.picker}
            selectedValue={formData.gender}
            prompt="Choose a gender"
            onValueChange={(itemValue) => handleForm('gender', itemValue)}
          >
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
            <Picker.Item label="Other" value="other" />
          </Picker>}
        </View>
        <TouchableOpacity style={{
          paddingHorizontal: 10,
          paddingVertical: 8,
          backgroundColor: Colors.olive,
          marginTop: 15,
          borderRadius: 8,
        }} onPress={handleFormData}>
          <Text style={{
            color: 'white',
            fontSize: 20,
            fontWeight: 'bold',
            textAlign: 'center',
          }}>Submit</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'gray',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    width: '100%',
    marginTop: 10,
    color: 'black'
  },
  formContainer: {
    width: '85%',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.lightWhite,
    elevation: 10,
    borderRadius: 7,
  },
  picker: {
    width: '100%',
    padding: 0,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: 'gray',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    marginTop: 10,
  },
  inputContainer: {

  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    marginTop: 2,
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

  apiErrorText: {
    fontSize: 14,
  }
});

export default RegisterScreen;