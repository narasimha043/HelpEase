/* eslint-disable react-native/no-inline-styles */
// BookingDetailsScreen.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const BookingDetailsScreen = ({ route, navigation }) => {
  const { booking } = route.params || {};

  const handleAccept = () => {
    // Navigate to WorkerJobAcceptedScreen with booking data
    navigation.navigate('WorkerJobAcceptedScreen', { jobData: booking });
  };

  const handleReject = () => {
    console.log('Job Rejected');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📄 Booking Details</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Customer Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>👤 Customer Information</Text>
          <Text style={styles.detailText}>Name: {booking?.customer || 'John Doe'}</Text>
          <Text style={styles.detailText}>Phone: {booking?.phone || '+91 98765 43210'}</Text>
          <Text style={styles.detailText}>Address: {booking?.address || 'Visakhapatnam, India'}</Text>
        </View>

        {/* Job Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🛠 Job Details</Text>
          <Text style={styles.detailText}>Service: {booking?.service || 'House Cleaning'}</Text>
          <Text style={styles.detailText}>Date: {booking?.date || '14 Aug 2025'}</Text>
          <Text style={styles.detailText}>Time: {booking?.time || '10:00 AM'}</Text>
          <Text style={styles.detailText}>Price: ₹{booking?.price || '500'}</Text>
          <Text style={styles.detailText}>
            Status: {booking?.status || 'Pending'}
          </Text>
        </View>

        {/* Special Instructions */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📝 Special Instructions</Text>
          <Text style={styles.detailText}>
            {booking?.instructions || 'Please bring cleaning supplies.'}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.rejectButton]} onPress={handleReject}>
            <Text style={styles.buttonText}> ✖  Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.acceptButton]} onPress={handleAccept}>
            <Text style={styles.buttonText}>✅ Accept</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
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
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  detailText: {
    fontSize: 15,
    marginBottom: 6,
    color: '#555',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  acceptButton: {
    backgroundColor: '#34C759',
  },
  rejectButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
