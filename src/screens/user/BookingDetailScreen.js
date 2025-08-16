// BookingDetailsScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';

const BookingDetailsScreen = ({ route, navigation }) => {
  const { booking, isPastBooking } = route.params;

  const handleCancelPress = () => {
    // Confirm before navigating
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () =>
            navigation.navigate('BookingCancellationScreen', {
              bookingId: booking.id,
              worker: booking,
            }),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Details</Text>
      </View>

      {/* Booking Card */}
      <View style={styles.card}>
        <Image source={booking.avatar} style={styles.avatar} />
        <View style={styles.workerInfo}>
          <Text style={styles.name}>{booking.name}</Text>
          <Text style={styles.role}>{booking.role}</Text>
          <View style={styles.statusContainer}>
            <Text
              style={[
                styles.status,
                booking.status === 'Confirmed'
                  ? styles.statusConfirmed
                  : styles.statusCompleted,
              ]}
            >
              {booking.status}
            </Text>
          </View>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Booking Information</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date & Time:</Text>
          <Text style={styles.detailValue}>{booking.dateLine}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Address:</Text>
          <Text style={styles.detailValue}>{booking.address}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Duration:</Text>
          <Text style={styles.detailValue}>{booking.details.duration}</Text>
        </View>
      </View>

      {/* Services Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services</Text>
        {booking.details.services.map((service, index) => (
          <View key={index} style={styles.serviceItem}>
            <Text style={styles.serviceText}>• {service}</Text>
          </View>
        ))}
      </View>

      {/* Payment Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Total Amount:</Text>
          <Text style={styles.detailValue}>₹{booking.details.total}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payment Method:</Text>
          <Text style={styles.detailValue}>
            {booking.details.paymentMethod}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>

        {/* Show cancel button only if booking is upcoming */}
        {!isPastBooking && booking.status === 'Confirmed' && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelPress}
          >
            <Text style={styles.cancelButtonText}>Cancel Booking</Text>
          </TouchableOpacity>
        )}

        {isPastBooking && booking.details.rating && (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('ReviewRatingScreen')}
          >
            <Text
              style={[styles.buttonText, styles.secondaryButtonText]}
            >
              Add Review
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3F5',
  },
  backButton: { marginRight: 16 },
  backIcon: { fontSize: 24, color: '#2F6DF6' },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
  },
  card: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 16 },
  workerInfo: { flex: 1, justifyContent: 'center' },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 4,
  },
  role: { fontSize: 16, color: '#5A6B6E', marginBottom: 8 },
  statusContainer: { alignSelf: 'flex-start' },
  status: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: 'rgba(30, 148, 69, 0.1)',
    color: '#1E9445',
  },
  statusCompleted: {
    backgroundColor: 'rgba(47, 109, 246, 0.1)',
    color: '#2F6DF6',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3F5',
    paddingBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: { fontSize: 16, color: '#5A6B6E' },
  detailValue: { fontSize: 16, fontWeight: '600', color: '#263238' },
  serviceItem: { marginBottom: 8 },
  serviceText: { fontSize: 16, color: '#263238' },
  buttonContainer: { padding: 16 },
  primaryButton: {
    backgroundColor: '#2F6DF6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2F6DF6',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryButtonText: { color: '#2F6DF6' },
});

export default BookingDetailsScreen;
