// EditProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function EditProfileScreen({ navigation }) {
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('johndoe@example.com');
  const [mobile, setMobile] = useState('+91 1234567890');
  const [address, setAddress] = useState('123 Main Street');

  const handleSave = () => {
    Alert.alert('Profile Saved ✅', `Name: ${fullName}\nEmail: ${email}`);
    navigation.navigate('ProfileScreen');
  };

  const handleChangePhoto = () => {
    Alert.alert('Change Photo 📸', 'This feature can open camera or gallery.');
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}> ⬅️ Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Edit Profile</Text>

      {/* Profile Image with Camera Emoji */}
      <TouchableOpacity onPress={handleChangePhoto} style={styles.avatarContainer}>
        <Image
          source={{ uri: 'https://via.placeholder.com/150' }}
          style={styles.avatar}
        />
        <View style={styles.cameraOverlay}>
          <Text style={styles.cameraEmoji}>📸</Text>
        </View>
      </TouchableOpacity>

      {/* Name Below Image */}
      <Text style={styles.name}>{fullName}</Text>

      {/* Input Fields */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter full name"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="Enter email"
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          placeholder="Enter mobile number"
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Enter address"
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 15,
    padding: 5,
  },
  backText: {
    fontSize: 18,
    color: '#009688',
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#004d40',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ccc',
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#009688',
    borderRadius: 20,
    padding: 5,
    borderWidth: 2,
    borderColor: '#fff',
  },
  cameraEmoji: {
    fontSize: 18,
    color: '#fff',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  inputCard: {
    width: '90%',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    elevation: 3,
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#444',
    marginTop: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    fontSize: 16,
    paddingVertical: 5,
  },
  saveButton: {
    backgroundColor: '#009688',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 8,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
