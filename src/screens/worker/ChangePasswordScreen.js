// UpdatePasswordScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
} from 'react-native';

export default function UpdatePasswordScreen({ navigation }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [strength, setStrength] = useState(0);

  const handlePasswordChange = (text) => {
    setNewPassword(text);
    if (text.length < 4) setStrength(1);
    else if (text.length < 8) setStrength(2);
    else setStrength(3);
  };

  const handleSave = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error ❌', 'Please fill in all fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error ❌', 'New Password and Confirm Password do not match.');
      return;
    }

    Alert.alert('Success ✅', 'Password updated successfully!', [
      {
        text: 'OK',
        onPress: () => navigation.replace('SettingsScreen'),
      },
    ]);
  };

  const getStrengthColor = () => {
    switch (strength) {
      case 1: return '#f44336'; // Weak
      case 2: return '#ff9800'; // Medium
      case 3: return '#4caf50'; // Strong
      default: return '#ccc';
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 1: return 'Weak ❌';
      case 2: return 'Medium ⚠️';
      case 3: return 'Strong ✅';
      default: return '';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🔑 Change Password</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          {/* App Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/Hlogo.png')} // Replace with your logo
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.logoText}>HelpEase🏠</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            {/* Current Password */}
            <Text style={styles.label}>Current Password 🔒</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                placeholder="Enter current password"
                placeholderTextColor="#888"
                secureTextEntry={!showCurrent}
              />
              <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
                <Text style={styles.eyeEmoji}>{showCurrent ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>

            {/* New Password */}
            <Text style={styles.label}>New Password 🛡️</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={handlePasswordChange}
                placeholder="Enter new password"
                placeholderTextColor="#888"
                secureTextEntry={!showNew}
              />
              <TouchableOpacity onPress={() => setShowNew(!showNew)}>
                <Text style={styles.eyeEmoji}>{showNew ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
            {newPassword.length > 0 && (
              <View style={styles.strengthWrapper}>
                <View style={[styles.strengthBar, { backgroundColor: getStrengthColor() }]} />
                <Text style={styles.strengthLabel}>{getStrengthLabel()}</Text>
              </View>
            )}

            {/* Confirm Password */}
            <Text style={styles.label}>Confirm Password 🔁</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm new password"
                placeholderTextColor="#888"
                secureTextEntry={!showConfirm}
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                <Text style={styles.eyeEmoji}>{showConfirm ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>

            {/* Save Button */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>💾 Save Changes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    height: 70,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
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
  backEmoji: { fontSize: 24, color: '#009688' },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#004d40' },
  keyboardContainer: { flex: 1 },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  logoContainer: { alignItems: 'center', marginBottom: 30 },
  logo: { width: 120, height: 120, marginBottom: 10 },
  logoText: { fontSize: 20, fontWeight: '700', color: '#00796b' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 7 },
    elevation: 8,
  },
  label: { fontSize: 15, fontWeight: '600', color: '#444', marginTop: 20, marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  input: { flex: 1, fontSize: 16, color: '#222' },
  eyeEmoji: { fontSize: 22, marginLeft: 10 },
  saveButton: {
    backgroundColor: '#009688',
    marginTop: 35,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#009688',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  saveText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  strengthWrapper: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  strengthBar: { width: 80, height: 6, borderRadius: 4 },
  strengthLabel: { marginLeft: 10, fontSize: 14, fontWeight: '600', color: '#555' },
});
