/* eslint-disable react-native/no-inline-styles */
// BookingCancelledScreen.js
import React, { useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
  Animated,
  Easing,
} from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

export default function BookingCancelledScreen({ navigation, route }) {
  // Data
  const bookingId = route?.params?.bookingId ?? 'BK-XXXX';
  const reason = route?.params?.reason ?? 'No reason provided';
  const worker = route?.params?.worker ?? { name: 'Unknown Worker', type: 'Service' };
  const cancelledAt = route?.params?.cancelledAt ?? new Date().toISOString();
  const refundRequested = route?.params?.refundRequested ?? false;

  // Animations
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const crossAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        speed: 1.5,
        bounciness: 12,
        useNativeDriver: true,
      }),
      Animated.timing(crossAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();
  }, [scaleAnim, crossAnim]);

  const dashOffset = crossAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [24, 0],
  });

  // Handlers
  const onBackHome = () => navigation.navigate('HomeScreen');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff5f5" />
      <View style={styles.container}>
        
        {/* Cancel Icon */}
        <View style={styles.iconWrapper}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Svg width={112} height={112} viewBox="0 0 52 52">
              <AnimatedCircle
                cx="26"
                cy="26"
                r="24"
                stroke="#FECACA"
                strokeWidth="4"
                fill="#FFF5F5"
                opacity="0.95"
              />
              <AnimatedLine
                x1="16"
                y1="16"
                x2="36"
                y2="36"
                stroke="#DC2626"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="24"
                strokeDashoffset={dashOffset}
              />
              <AnimatedLine
                x1="36"
                y1="16"
                x2="16"
                y2="36"
                stroke="#DC2626"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="24"
                strokeDashoffset={dashOffset}
              />
            </Svg>
          </Animated.View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Booking Cancelled</Text>
        <Text style={styles.subtitle}>
          Your booking with <Text style={styles.bold}>{worker.name}</Text> has been cancelled.
        </Text>

        {/* Booking Card */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View>
              <Text style={styles.cardLabel}>Booking ID</Text>
              <Text style={styles.cardValue}>{bookingId}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.cardLabel}>Cancelled At</Text>
              <Text style={styles.cardValue}>
                {new Date(cancelledAt).toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={styles.hr} />

          <View>
            <Text style={styles.cardLabel}>Reason</Text>
            <Text style={styles.reasonText}>{reason}</Text>
          </View>

          {refundRequested && (
            <>
              <View style={styles.hr} />
              <View style={styles.refundBox}>
                <Text style={styles.refundEmoji}>💰</Text>
                <Text style={styles.refundText}>Refund Request Submitted</Text>
              </View>
            </>
          )}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable style={styles.secondaryBtn} onPress={onBackHome}>
            <Text style={styles.secondaryText}>🏠 Back to Home</Text>
          </Pressable>
        </View>

        {/* Note */}
        <Text style={styles.note}>
          If you think this cancellation was a mistake, please contact our support team immediately.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff5f5' },
  container: { flex: 1, alignItems: 'center', padding: 20 },
  iconWrapper: {
    marginTop: 30,
    backgroundColor: '#FEE2E2',
    borderRadius: 999,
    padding: 20,
    elevation: 5,
    shadowColor: '#dc2626',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  title: { fontSize: 24, fontWeight: '900', color: '#7f1d1d', marginTop: 18 },
  subtitle: {
    fontSize: 15,
    color: '#991b1b',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  bold: { fontWeight: '800', color: '#7f1d1d' },
  card: {
    width: '100%',
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { fontSize: 12, color: '#9ca3af', fontWeight: '700', letterSpacing: 0.3 },
  cardValue: { marginTop: 4, fontSize: 16, color: '#1f2937', fontWeight: '800' },
  reasonText: { marginTop: 6, fontSize: 14, color: '#374151', lineHeight: 20 },
  refundBox: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  refundEmoji: { fontSize: 16, marginRight: 6 },
  refundText: { fontSize: 14, fontWeight: '700', color: '#065f46' },
  hr: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 12 },
  actions: { width: '100%', marginTop: 20 },
  secondaryBtn: {
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#dc2626',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  secondaryText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.3 },
  note: {
    marginTop: 20,
    color: '#991b1b',
    textAlign: 'center',
    fontSize: 12,
    paddingHorizontal: 10,
    lineHeight: 18,
  },
});
