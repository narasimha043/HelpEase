import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const SplashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../../../assets/Hlogo.png')} style={styles.logo} />
      <Text style={styles.title}> HelpEase </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('OnboardingScreen')} // Navigate to HomeScreen
        activeOpacity={0.8} // For better user feedback on press
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 40,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0D1B2A',
    marginBottom: 120,
  },
  button: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: '#10CFC9',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
