import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

const InputField = ({ placeholder, value, onChangeText, errors, secureTextEntry, }) => {
 
 
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.textInput, errors && styles.inputError]}
        value={value}  // This must be a string
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}

      />
      {errors ? <Text style={styles.errorText}>{errors}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'gray',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    width: '100%',
    marginTop: 10,
    color: 'black',

  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    marginTop: 2,
  },
  container: {
    marginTop: 10,
    width: '100%',
  }
});

export default InputField;