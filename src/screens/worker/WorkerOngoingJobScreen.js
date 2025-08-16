/* eslint-disable react-native/no-inline-styles */
// WorkerOngoingJobScreen.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';

const WorkerOngoingJobScreen = ({ navigation, route }) => {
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

  const handleCallCustomer = () => {
    Linking.openURL(`tel:${jobData.phone}`);
  };

  const handleMarkComplete = () => {
    navigation.navigate('WorkerJobCompletedScreen', { jobData });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🚧 Ongoing Job</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Job Overview */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📋 Job Details</Text>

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
            <Text style={styles.value}>{jobData.payment}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>📝 Notes:</Text>
            <Text style={styles.value}>{jobData.notes}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={styles.callButton}
          onPress={handleCallCustomer}
        >
          <Text style={styles.callButtonText}>📞 Call Customer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={handleMarkComplete}
        >
          <Text style={styles.completeButtonText}>✅ Mark Job Complete</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WorkerOngoingJobScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    elevation: 3,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backEmoji: {
    fontSize: 22,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  label: {
    width: 110,
    fontWeight: '600',
    color: '#555',
  },
  value: {
    flex: 1,
    color: '#333',
    fontWeight: '500',
  },
  callButton: {
    backgroundColor: '#0288D1',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  completeButton: {
    backgroundColor: '#388E3C',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
