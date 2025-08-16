/* eslint-disable react-native/no-inline-styles */
// ChangeEmailScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  SafeAreaView,
} from 'react-native';

export default function ChangeEmailScreen({ navigation }) {
  const currentEmail = 'vemulasimha08@gmail.com';
  const [newEmail, setNewEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');

  const handleSave = () => {
    if (!newEmail || !confirmEmail) {
      Alert.alert('Error ❌', 'Please fill in all fields.');
      return;
    }
    if (newEmail !== confirmEmail) {
      Alert.alert('Error ❌', 'New Email and Confirm Email do not match.');
      return;
    }

    // Placeholder: API call to save email
    Alert.alert('Success ✅', `Your email has been changed to ${newEmail}`);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Email</Text>
      </View>

      {/* Form Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Current Email</Text>
        <TextInput
          style={[styles.input, { backgroundColor: '#f1f1f1' }]}
          value={currentEmail}
          editable={false}
        />

        <Text style={styles.label}>New Email</Text>
        <TextInput
          style={styles.input}
          value={newEmail}
          onChangeText={setNewEmail}
          keyboardType="email-address"
          placeholder="Enter new email"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Confirm New Email</Text>
        <TextInput
          style={styles.input}
          value={confirmEmail}
          onChangeText={setConfirmEmail}
          keyboardType="email-address"
          placeholder="Confirm new email"
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef6f5',
  },
  header: {
    height: 70,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backEmoji: {
    fontSize: 24,
    color: '#009688',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#004d40',
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#222',
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#009688',
    marginTop: 30,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#009688',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
