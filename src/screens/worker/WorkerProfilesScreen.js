/* eslint-disable react-native/no-inline-styles */
// WorkerProfileScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as ImagePicker from 'react-native-image-picker';

const WorkerProfileScreen = ({ navigation }) => {
  // State
  const [name, setName] = useState('Naga Lakshmi Narasimha Rao');
  const [email, setEmail] = useState('worker@example.com');
  const [phone, setPhone] = useState('+91 9876543210');
  const [aadhar, setAadhar] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('123, MG Road, Hyderabad');
  const [currentAddress, setCurrentAddress] = useState('456, Banjara Hills, Hyderabad');
  const [profileImage, setProfileImage] = useState(require('../../../assets/user-avatar.png'));

  // Pick profile image
  const chooseImage = () => {
    ImagePicker.launchImageLibrary(
      { mediaType: 'photo', quality: 0.7 },
      (response) => {
        if (response.assets && response.assets.length > 0) {
          setProfileImage({ uri: response.assets[0].uri });
        }
      }
    );
  };

  // Format Aadhar automatically
  const formatAadhar = (text) => {
    // Remove all non-digit characters
    let digits = text.replace(/\D/g, '');
    // Limit to 12 digits
    digits = digits.substring(0, 12);
    // Insert dash after every 4 digits
    let formatted = '';
    for (let i = 0; i < digits.length; i += 4) {
      formatted += digits.substring(i, i + 4);
      if (i + 4 < digits.length) formatted += '-';
    }
    setAadhar(formatted);
  };

  // Validate Aadhar (basic: 12 digits with dashes)
  const validateAadhar = (number) => {
    const regex = /^\d{4}-\d{4}-\d{4}$/;
    return regex.test(number);
  };

  // Save profile
  const handleSave = () => {
    if (!validateAadhar(aadhar)) {
      Alert.alert('❌ Invalid Aadhar', 'Please enter a valid Aadhar number in format XXXX-XXXX-XXXX');
      return;
    }
    // API call can be added here
    Alert.alert('✅ Profile Updated', 'Your profile has been updated successfully!');
    navigation.navigate('SettingsScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>👤 My Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Image */}
        <TouchableOpacity style={styles.avatarWrapper} onPress={chooseImage}>
          <Image source={profileImage} style={styles.avatar} />
          <View style={styles.editBadge}>
            <Text style={styles.editEmoji}>✏️</Text>
          </View>
        </TouchableOpacity>

        {/* Profile Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Full Name 📝</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
          />

          <Text style={styles.label}>Email 📧</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="Enter your email"
          />

          <Text style={styles.label}>Phone 📞</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="Enter your phone number"
          />

          <Text style={styles.label}>Aadhar Number 🆔</Text>
          <TextInput
            style={styles.input}
            value={aadhar}
            onChangeText={formatAadhar}
            keyboardType="number-pad"
            placeholder="XXXX-XXXX-XXXX"
            maxLength={14}
          />

          <Text style={styles.label}>Permanent Address 🏠</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            value={permanentAddress}
            onChangeText={setPermanentAddress}
            multiline
            placeholder="Enter your permanent address"
          />

          <Text style={styles.label}>Current Address 📍</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            value={currentAddress}
            onChangeText={setCurrentAddress}
            multiline
            placeholder="Enter your current address"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity activeOpacity={0.85} onPress={handleSave}>
          <LinearGradient
            colors={['#2563EB', '#1E40AF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.saveButton}
          >
            <Text style={styles.saveButtonText}>💾 Save Changes</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WorkerProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 3,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backEmoji: { fontSize: 22 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '700', color: '#1F2937' },

  scrollContent: { padding: 20, paddingBottom: 40 },

  avatarWrapper: {
    alignSelf: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2563EB',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  editEmoji: { fontSize: 16, color: '#fff' },

  form: { marginBottom: 30 },
  label: { fontSize: 15, fontWeight: '600', color: '#1F2937', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  saveButton: {
    paddingVertical: 16,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
