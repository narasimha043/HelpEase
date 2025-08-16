// PrivacyPolicyScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

export default function PrivacyPolicyScreen({ navigation }) {
  const [isAccepted, setIsAccepted] = useState(false);

  const handleAccept = () => {
    if (isAccepted) {
      navigation.replace('HomeScreen');
    } else {
      Alert.alert('Error ❌', 'Please accept the Privacy Policy & Terms to continue.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f8f8" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy & Terms</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.sectionTitle}>Introduction</Text>
        <Text style={styles.sectionText}>
          Welcome to our platform. We prioritize your privacy and ensure your personal information 
          is handled responsibly. All data collected will be securely stored and only used to 
          provide and improve our services.
        </Text>

        <Text style={styles.sectionTitle}>Information We Collect</Text>
        <Text style={styles.sectionText}>
          We may collect details such as your name, contact information, location data, and 
          usage patterns to provide a better experience. This data will never be shared with 
          third parties without consent, except as required by law.
        </Text>

        <Text style={styles.sectionTitle}>Terms & Conditions</Text>
        <Text style={styles.sectionText}>
          1. Users must provide accurate and up-to-date information.{"\n"}
          2. Maintain confidentiality of account credentials.{"\n"}
          3. Respect all applicable laws and other users.{"\n"}
          4. Our platform is provided "as-is"; we are not liable for indirect damages.{"\n"}
          5. All content is copyright protected.
        </Text>

        <Text style={styles.sectionTitle}>User & Worker Consent</Text>
        <Text style={styles.sectionText}>
          By ticking the checkbox below and clicking "Accept", you confirm that you have read 
          and understood the Privacy Policy and Terms & Conditions and agree to follow them.
        </Text>
      </ScrollView>

      {/* Checkbox */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setIsAccepted(!isAccepted)}
        activeOpacity={0.8}
      >
        <View style={[styles.checkbox, isAccepted && styles.checkedBox]}>
          {isAccepted && <Text style={styles.tickMark}>✔️</Text>}
        </View>
        <Text style={styles.checkboxText}>I agree to the Privacy Policy & Terms</Text>
      </TouchableOpacity>

      {/* Accept Button */}
      <TouchableOpacity
        style={[styles.acceptButton, !isAccepted && styles.disabledButton]}
        onPress={handleAccept}
        activeOpacity={0.8}
        disabled={!isAccepted}
      >
        <Text style={styles.acceptText}>Accept & Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f8f8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    elevation: 5,
  },
  backButton: { marginRight: 10 },
  backEmoji: { fontSize: 26 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#004d40' },
  scrollContainer: { padding: 20, paddingBottom: 100 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#004d40', marginBottom: 8 },
  sectionText: { fontSize: 15, color: '#555', lineHeight: 22, marginBottom: 15, textAlign: 'justify' },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#009688',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkedBox: { backgroundColor: '#00bfa5', borderColor: '#00bfa5' },
  tickMark: { color: '#fff', fontSize: 18 },
  checkboxText: { fontSize: 15, color: '#222', flexShrink: 1 },
  acceptButton: {
    backgroundColor: '#00bfa5',
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5,
  },
  disabledButton: { backgroundColor: '#a5d6a7' },
  acceptText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
