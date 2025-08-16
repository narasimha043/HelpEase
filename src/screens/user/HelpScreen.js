// HelpScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
  Alert,
  Linking,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function HelpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    { question: 'How do I reset my password?', answer: 'Go to Settings > Update Password to reset your password.' },
    { question: 'How can I contact support?', answer: 'Use the form below, call, or email us.' },
    { question: 'Where can I see my booking history?', answer: 'Go to Profile > Booking History to view all your bookings.' },
    { question: 'How do I enable notifications?', answer: 'Go to Settings > Notifications to enable alerts.' },
  ];

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error ❌', 'Please fill all the fields.');
      return;
    }
    Alert.alert('Success ✅', 'Your message has been sent!', [
      { text: 'OK', onPress: () => navigation.navigate('ProfileScreen') },
    ]);
    setName('');
    setEmail('');
    setMessage('');
  };

  const toggleFAQ = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleCallSupport = () => {
    Linking.openURL('tel:+911234567890'); // replace with your support number
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@example.com'); // replace with your support email
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#eef6f5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* FAQs Section */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {faqs.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => toggleFAQ(index)} activeOpacity={0.8}>
            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>Q: {item.question}</Text>
              {expandedFAQ === index && <Text style={styles.faqAnswer}>A: {item.answer}</Text>}
            </View>
          </TouchableOpacity>
        ))}

        {/* Contact Form */}
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <View style={styles.formCard}>
          <TextInput
            style={styles.input}
            placeholder="Your Name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Your Email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Your Message"
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity onPress={handleSubmit} activeOpacity={0.9}>
            <LinearGradient
              colors={['#00bfa5', '#009688']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitButton}
            >
              <Text style={styles.submitText}>Send Message</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>We are here to help you 24/7.</Text>
      </ScrollView>

      {/* Floating Support Buttons */}
      <View style={styles.floatingButtons}>
        <TouchableOpacity style={styles.callButton} onPress={handleCallSupport}>
          <Text style={styles.fabText}>📞</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.emailButton} onPress={handleEmailSupport}>
          <Text style={styles.fabText}>✉️</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef6f5' },
  header: {
    height: 70,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  backButton: { marginRight: 10 },
  backEmoji: { fontSize: 26 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#004d40' },
  scrollContainer: { padding: 20, paddingBottom: 80 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#004d40', marginBottom: 15 },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  faqQuestion: { fontSize: 16, fontWeight: '600', color: '#222', marginBottom: 5 },
  faqAnswer: { fontSize: 15, color: '#555', marginTop: 5 },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#222',
    marginBottom: 15,
  },
  messageInput: { height: 100 },
  submitButton: {
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#009688',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footerText: { textAlign: 'center', color: '#777', fontSize: 14, marginTop: 20 },
  floatingButtons: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    alignItems: 'center',
  },
  callButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00bfa5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  emailButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  fabText: { fontSize: 28, color: '#fff' },
});
