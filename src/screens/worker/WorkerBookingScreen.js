// WorkerBookingScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';

const WorkerBookingScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([
    { id: '1', customerName: 'John Doe', phone: '+91 98765 43210', address: 'Visakhapatnam, India', service: 'House Cleaning', date: '2025-08-15', time: '10:00 AM', price: '500', status: 'Pending', instructions: 'Please bring cleaning supplies.' },
    { id: '2', customerName: 'Sarah Smith', phone: '+91 91234 56789', address: 'Vijayawada, India', service: 'Plumbing Repair', date: '2025-08-16', time: '2:00 PM', price: '800', status: 'Pending', instructions: 'Fix kitchen sink leakage.' },
    { id: '3', customerName: 'Michael Lee', phone: '+91 99887 66554', address: 'Guntur, India', service: 'Electrical Work', date: '2025-08-17', time: '5:30 PM', price: '1200', status: 'Pending', instructions: 'Install ceiling fan.' },
  ]);

  const handleConfirm = (id) => {
    Alert.alert('✅ Booking Confirmed', 'You have confirmed the booking.');
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Confirmed' } : b))
    );
  };

  const handleReject = (id) => {
    Alert.alert('❌ Booking Rejected', 'You have rejected the booking.');
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const renderBooking = ({ item }) => {
    const isPending = item.status.toLowerCase() === 'pending';

    return (
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.cardHeader}>
          <Text style={styles.customerName}>👤 {item.customerName}</Text>
          <View
            style={[
              styles.statusBadge,
              item.status === 'Confirmed' ? styles.statusConfirmed : styles.statusPending,
            ]}
          >
            <Text style={styles.statusText}>
              {item.status === 'Confirmed' ? '✅ Confirmed' : '⏳ Pending'}
            </Text>
          </View>
        </View>

        {/* Date */}
        <View style={styles.detailRow}>
          <Text style={styles.detailIcon}>📅</Text>
          <Text style={styles.detailText}>{item.date}</Text>
        </View>

        {/* Time */}
        <View style={styles.detailRow}>
          <Text style={styles.detailIcon}>⏰</Text>
          <Text style={styles.detailText}>{item.time}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          {isPending ? (
            <>
              <TouchableOpacity
                style={[styles.actionButton, styles.confirmButton]}
                onPress={() => handleConfirm(item.id)}
              >
                <Text style={styles.buttonText}>✅ Confirm</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.rejectButton]}
                onPress={() => handleReject(item.id)}
              >
                <Text style={styles.buttonText}>✖ Reject</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.actionButton, styles.detailsButton]}
              onPress={() => navigation.navigate('JobDetailsScreen', { booking: item })}
            >
              <Text style={styles.buttonText}>🔍 View Details</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📌 My Bookings</Text>
        <View style={styles.headerRightSpace} />
      </View>

      {/* List */}
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={renderBooking}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default WorkerBookingScreen;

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
  backButtonEmoji: {
    fontSize: 22,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  headerRightSpace: {
    width: 40,
  },
  list: {
    padding: 16,
    paddingBottom: 20,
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusConfirmed: {
    backgroundColor: 'rgba(52, 199, 89, 0.15)',
  },
  statusPending: {
    backgroundColor: 'rgba(255, 149, 0, 0.15)',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  detailText: {
    fontSize: 15,
    color: '#555',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
    justifyContent: 'flex-end',
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  confirmButton: {
    backgroundColor: '#34C759',
    marginRight: 8,
  },
  rejectButton: {
    backgroundColor: '#FF3B30',
  },
  detailsButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});
