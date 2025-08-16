// BookingScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

export default function BookingScreen() {
  const navigation = useNavigation();
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  // Animated fade for Proceed button
  const paymentFade = useRef(new Animated.Value(0)).current;

  const handleConfirmBooking = () => {
    setIsBookingConfirmed(true);

    // Animate Proceed button fade-in
    Animated.timing(paymentFade, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleProceedToPayment = () => {
    navigation.navigate('PaymentScreen');
  };

  return (
    <LinearGradient
      colors={['#fbc2eb', '#a6c1ee']} // Soft gradient background
      style={styles.container}
    >
      <Text style={styles.header}>📅 Booking Details</Text>

      {/* Booking Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.emoji}>📅</Text>
          <Text style={styles.text}>May 30, 2024</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.emoji}>⏰</Text>
          <Text style={styles.text}>10:00 AM</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.emoji}>📍</Text>
          <Text style={styles.text}>123 Main St, City</Text>
        </View>
      </View>

      {/* Price */}
      <Text style={styles.priceLabel}>💰 Total Price</Text>
      <Text style={styles.price}>$45/hr</Text>

      {/* Confirm Booking Button */}
      <TouchableOpacity
        style={[
          styles.confirmBtn,
          isBookingConfirmed && styles.confirmBtnConfirmed,
        ]}
        onPress={handleConfirmBooking}
      >
        <Text style={styles.confirmText}>✅ Confirm Booking</Text>
      </TouchableOpacity>

      {/* Proceed to Payment Button */}
      {isBookingConfirmed && (
        <Animated.View style={[styles.animatedWrapper, { opacity: paymentFade }]}>
          <TouchableOpacity
            style={styles.paymentBtn}
            onPress={handleProceedToPayment}
          >
            <Text style={styles.paymentText}>💳 Proceed to Payment</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // vertical center
    alignItems: 'center', // horizontal center
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 25,
    color: '#333',
  },
  card: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 15,
    elevation: 7,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  emoji: {
    fontSize: 24,
    marginRight: 15,
  },
  text: {
    fontSize: 18,
    color: '#333',
  },
  priceLabel: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#000',
  },
  confirmBtn: {
    width: '90%',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#007bff', // default blue
    marginBottom: 15,
  },
  confirmBtnConfirmed: {
    backgroundColor: '#28a745', // turns green when confirmed
  },
  confirmText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  animatedWrapper: {
    width: '90%',
  },
  paymentBtn: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#28a745',
  },
  paymentText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#28a745',
  },
});
