import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const OtpVerificationScreen = ({ route, navigation }) => {
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');

  useEffect(() => {
    if (route?.params?.mobile) {
      setMobile(route.params.mobile);
    } else {
      Alert.alert('Error', 'Mobile number not found. Returning to login.');
      navigation.goBack();
    }
  }, [route?.params?.mobile, navigation]); // ✅ Added proper dependencies

  const handleVerify = () => {
    if (otp === '123456') {
      Alert.alert('Success', `Logged in as +91 ${mobile}`);
      navigation.reset({
        index: 0,
        routes: [{ name: 'RoleSelectScreen' }], // ✅ Navigate to RoleSelectionScreen
      });
    } else {
      Alert.alert('Invalid OTP', 'Please enter the correct 6-digit OTP');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.innerBox}>
        <Text style={styles.emoji}>🔐</Text>
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subText}>Enter the OTP sent to </Text>
        <Text style={styles.mobileText}>+91 {mobile}</Text>

        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          placeholderTextColor="#999"
          value={otp}
          onChangeText={setOtp}
        />

        <TouchableOpacity style={styles.button} onPress={handleVerify}>
          <Text style={styles.buttonText}>Verify & Continue</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default OtpVerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9f9f8',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  innerBox: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0fb5a9',
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    color: '#555',
  },
  mobileText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 25,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 3,
  },
  button: {
    backgroundColor: '#0fb5a9',
    paddingVertical: 14,
    width: '100%',
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
