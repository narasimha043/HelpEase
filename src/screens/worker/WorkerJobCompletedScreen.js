/* eslint-disable react-native/no-inline-styles */
// WorkerJobCompletedScreen.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const WorkerJobCompletedScreen = ({ navigation, route }) => {
  const jobData = route?.params?.jobData || {
    title: 'Premium Home Cleaning',
    customer: 'Ravi Kumar',
    phone: '+91 98765 43210',
    location: '45 MG Road, Guntur, Andhra Pradesh',
    date: '16 Aug 2025',
    time: '11:00 AM',
    payment: '₹1,500',
    notes: 'Customer prefers eco-friendly cleaning products. Bring gloves and mask.',
  };

  const handleBackHome = () => {
    navigation.navigate('WorkerHomeScreen'); // Navigate back to Worker Home
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Job Completed 🎉</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Success Box */}
        <View style={styles.successBox}>
          <Text style={styles.successEmoji}>🏆</Text>
          <Text style={styles.successText}>
            Congratulations! You have successfully completed the job.
          </Text>
        </View>

        {/* Job Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📋 Job Summary</Text>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Job:</Text>
            <Text style={styles.value}>{jobData.title}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Customer:</Text>
            <Text style={styles.value}>{jobData.customer}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>📞 Phone:</Text>
            <Text style={styles.value}>{jobData.phone}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>📍 Location:</Text>
            <Text style={styles.value}>{jobData.location}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>📅 Date:</Text>
            <Text style={styles.value}>{jobData.date}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>⏰ Time:</Text>
            <Text style={styles.value}>{jobData.time}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>💰 Payment:</Text>
            <Text style={[styles.value, styles.paymentValue]}>{jobData.payment}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>📝 Notes:</Text>
            <Text style={styles.value}>{jobData.notes}</Text>
          </View>
        </View>

        {/* Back Home Button */}
        <TouchableOpacity style={styles.homeButton} onPress={handleBackHome}>
          <Text style={styles.homeButtonText}>🏠 Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WorkerJobCompletedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E6',
    elevation: 3,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backEmoji: {
    fontSize: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2D3D',
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 30,
  },
  successBox: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#E0F7FA',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  successEmoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  successText: {
    fontSize: 17,
    color: '#00796B',
    textAlign: 'center',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
    color: '#1F2D3D',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  label: {
    width: 120,
    fontWeight: '600',
    color: '#555',
  },
  value: {
    flex: 1,
    color: '#333',
    fontWeight: '500',
  },
  paymentValue: {
    color: '#388E3C',
    fontWeight: '700',
  },
  homeButton: {
    backgroundColor: '#00796B',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
