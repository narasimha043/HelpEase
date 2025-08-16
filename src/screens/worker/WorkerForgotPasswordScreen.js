// ForgetPasswordScreen.js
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

export default function ForgetPasswordScreen({ navigation }) {
  const [emailOrPhone, setEmailOrPhone] = useState('');

  const handleSave = () => {
    if (!emailOrPhone) {
      Alert.alert('Error ❌', 'Please enter your email or phone number.');
      return;
    }

    Alert.alert('Success ✅', 'Reset instructions sent!', [
      {
        text: 'OK',
        onPress: () => navigation.replace('SettingsScreen'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.replace('SettingsScreen')}
        >
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🔑 Forgot Password</Text>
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
            <Text style={styles.instructionText}>
              Please enter your registered email or phone number to reset your password.
            </Text>

            {/* Email/Phone Input */}
            <Text style={styles.label}>Email or Phone 📧📱</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={emailOrPhone}
                onChangeText={setEmailOrPhone}
                placeholder="Enter email or phone"
                placeholderTextColor="#888"
                keyboardType="email-address"
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>💾 Send Reset Link</Text>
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
  instructionText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: { fontSize: 15, fontWeight: '600', color: '#444', marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 25,
  },
  input: { flex: 1, fontSize: 16, color: '#222' },
  saveButton: {
    backgroundColor: '#009688',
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
});
