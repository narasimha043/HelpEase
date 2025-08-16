import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';

const MobileLoginScreen = ({ navigation }) => {
  const [mobile, setMobile] = useState('');

  const handleSendOTP = () => {
    if (mobile.length === 10 && /^[6-9]\d{9}$/.test(mobile)) {
      navigation.navigate('OtpVerificationScreen', { mobile: '+91' + mobile });
    } else {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit Indian mobile number');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      style={styles.container}
    >
      <View style={styles.innerContainer}>
        <Image source={require('../../../assets/Hlogo.png')} style={styles.logo} />
        <Text style={styles.brand}>HelpEase</Text>

        
        <Text style={styles.title}>Login with Mobile Number</Text>
        <Text style={styles.subtitle}> </Text>


        {/* Phone input with +91 */}
        <View style={styles.inputWrapper}>
          <View style={styles.prefix}>
            <Text style={styles.prefixText}>+91</Text>
          </View>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            maxLength={10}
            placeholder=" "
            placeholderTextColor="#aaa"
            value={mobile}
            onChangeText={setMobile}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>

        <Text style={styles.bottomNote}>We’ll send an OTP for verification </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default MobileLoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9f9f8',
    justifyContent: 'center',
  },
  innerContainer: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 20,
    elevation: 10,
    shadowColor: '#333',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  brand: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0fb5a9',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  prefix: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: '#ccc',
  },
  prefixText: {
    fontSize: 16,
    color: '#000',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#0fb5a9',
    paddingVertical: 14,
    width: '100%',
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  bottomNote: {
    fontSize: 13,
    color: '#777',
    marginTop: 20,
  },
});
