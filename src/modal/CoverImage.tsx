import React, { useState } from 'react';
import {
  View,
  Image,
  Modal,
  TouchableOpacity,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // For back button icon

const { width, height } = Dimensions.get('window');

const CoverModal = ({ setImageModalVisible, isImageModalVisible, coverPhotoUri }) => {


  return (
    <SafeAreaView style={styles.container}>
      {/* Cover Photo */}


      {/* Full-Screen Image Modal */}
      <Modal
        visible={isImageModalVisible}
        transparent={false}
        animationType="fade"
        onRequestClose={() => setImageModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setImageModalVisible(false)}
          >
            <Icon name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Full-Screen Image */}
          <Image
            source={coverPhotoUri}
            style={styles.fullScreenImage}
            resizeMode="contain"
          />

          {/* Bottom Header/Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Cover Photo</Text>
            <Text style={styles.footerSubText}>Uploaded on Sept 26, 2025</Text>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  coverPhoto: {
    width: '100%',
    height: 200, // Adjust as needed
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 10,
    zIndex: 10,
    padding: 10,
  },
  fullScreenImage: {
    width,
    height: height * 0.8, // Adjust for footer space
    alignSelf: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 15,
  },
  footerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerSubText: {
    color: '#ccc',
    fontSize: 12,
  },
});

export default CoverModal;