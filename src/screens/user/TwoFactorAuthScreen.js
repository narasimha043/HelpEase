// TwoFactorAuthScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function TwoFactorAuthScreen({ navigation }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputs = useRef([]);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    if (value.length > 1) value = value.slice(-1); // keep last typed char
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1].focus(); // move to next
    }
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputs.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 6) {
      Alert.alert('Error ❌', 'Please enter the complete 6-digit OTP.');
      return;
    }
    // Replace with your backend verification
    Alert.alert('Success ✅', 'OTP verified successfully!', [
      { text: 'OK', onPress: () => navigation.replace('ProfileScreen') },
    ]);
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    inputs.current[0].focus();
    setTimer(30);
    Alert.alert('Info', 'OTP has been resent.');
    // API call to resend OTP
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f8f8" />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.title}>Two-Factor Authentication</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit OTP sent to your registered number.
            </Text>

            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  // eslint-disable-next-line no-return-assign
                  ref={el => inputs.current[index] = el}
                  style={styles.otpInput}
                  keyboardType="numeric"
                  maxLength={1}
                  value={digit}
                  onChangeText={value => handleChange(value, index)}
                  onKeyPress={e => handleKeyPress(e, index)}
                  autoFocus={index === 0}
                  textAlign="center"
                />
              ))}
            </View>

            <Text style={styles.timerText}>
              {timer > 0
                ? `Resend OTP in 00:${timer < 10 ? '0' + timer : timer}`
                : 'Did not receive OTP?'}
            </Text>

            <TouchableOpacity
              style={[styles.resendButton, timer > 0 && styles.disabledButton]}
              onPress={handleResend}
              disabled={timer > 0}
            >
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleSubmit} activeOpacity={0.9}>
              <LinearGradient
                colors={['#00bfa5', '#009688']}
                style={styles.submitButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.submitText}>Verify OTP</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f8f8' },
  keyboardView: { flex: 1 },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 30,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },
  title: { fontSize: 24, fontWeight: '700', color: '#004d40', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#555', textAlign: 'center', marginTop: 10, marginBottom: 25 },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 },
  otpInput: {
    width: 50,
    height: 60,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 15,
    fontSize: 22,
    color: '#222',
    backgroundColor: '#f9f9f9',
  },
  timerText: { textAlign: 'center', color: '#777', fontSize: 14, marginBottom: 10 },
  resendButton: { alignSelf: 'center', marginBottom: 25 },
  resendText: { color: '#009688', fontWeight: '600', fontSize: 15 },
  disabledButton: { opacity: 0.5 },
  submitButton: {
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#00bfa5',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  submitText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
