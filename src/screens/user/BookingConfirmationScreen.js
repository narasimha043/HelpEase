/* eslint-disable react-native/no-inline-styles */
// BookingConfirmationScreen.js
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
import Svg, { Path, Circle } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function BookingConfirmationScreen({ navigation, route }) {
  // Data
  const worker = route?.params?.worker ?? {
    id: '1',
    name: 'Narasimha ',
    type: 'Full-time',
  };
  const bookingId = route?.params?.bookingId ?? 'BK-45812';
  const bookingTime = route?.params?.time ?? 'Aug 13, 2025 • 11:00 AM';
  const rate = route?.params?.rate ?? '₹250/hr';

  // Animations
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const tickAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.timing(tickAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();
  }, [scaleAnim, tickAnim]);

  const dashOffset = tickAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [48, 0],
  });

  // Handlers
  const onChatNow = () =>
    navigation.navigate('ChatScreen', { worker, bookingId });

  const onBackHome = () => navigation.navigate('HomeScreen');

  const onRateAndReview = () =>
    navigation.navigate('ReviewRatingScreen', { bookingId, worker });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7fbff" />
      <View style={styles.container}>
        {/* Success Icon */}
        <View style={styles.iconWrapper}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Svg width={112} height={112} viewBox="0 0 52 52">
              <AnimatedCircle
                cx="26"
                cy="26"
                r="24"
                stroke="#D1FAE5"
                strokeWidth="4"
                fill="none"
                opacity="0.9"
              />
              <AnimatedPath
                d="M14 27 l7 7 l17 -17"
                fill="none"
                stroke="#059669"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="48"
                strokeDashoffset={dashOffset}
              />
            </Svg>
          </Animated.View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Booking Confirmed</Text>
        <Text style={styles.subtitle}>
          Your booking with <Text style={styles.bold}>{worker.name}</Text> is
          confirmed
        </Text>

        {/* Booking Card */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View>
              <Text style={styles.cardLabel}>Booking ID</Text>
              <Text style={styles.cardValue}>{bookingId}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.cardLabel}>Scheduled</Text>
              <Text style={styles.cardValue}>{bookingTime}</Text>
            </View>
          </View>

          <View style={styles.hr} />

          <View style={styles.cardRow}>
            <View>
              <Text style={styles.workerName}>{worker.name}</Text>
              <Text style={styles.workerMeta}>{worker.type} • Confirmed</Text>
            </View>
            <View>
              <Text style={styles.rateText}>{rate}</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable style={styles.primaryBtn} onPress={onChatNow}>
            <Text style={styles.primaryText}>💬 Chat Now</Text>
            <Text style={styles.primarySub}>
              Secure chat with the worker
            </Text>
          </Pressable>

          <Pressable style={styles.secondaryBtn} onPress={onRateAndReview}>
            <Text style={styles.secondaryText}>⭐ Rate & Review</Text>
          </Pressable>

          <Pressable style={styles.tertiaryBtn} onPress={onBackHome}>
            <Text style={styles.tertiaryText}>🏠 Back to Home</Text>
          </Pressable>
        </View>

        {/* Note */}
        <Text style={styles.note}>
          Only booked users can message the worker. Keep conversations
          professional — messages are monitored for safety.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7fbff' },
  container: { flex: 1, alignItems: 'center', padding: 20 },
  iconWrapper: {
    marginTop: 30,
    backgroundColor: '#ECFDF5',
    borderRadius: 999,
    padding: 20,
    elevation: 3,
  },
  title: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginTop: 18 },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 20,
  },
  bold: { fontWeight: '800', color: '#0f172a' },
  card: {
    width: '100%',
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: { fontSize: 12, color: '#94a3b8', fontWeight: '700' },
  cardValue: { marginTop: 4, fontSize: 16, color: '#0f172a', fontWeight: '800' },
  hr: { height: 1, backgroundColor: '#f1f5f9', marginVertical: 12 },
  workerName: { fontSize: 16, fontWeight: '800' },
  workerMeta: { marginTop: 4, color: '#64748b', fontSize: 13 },
  rateText: { color: '#059669', fontWeight: '900', fontSize: 16 },
  actions: { width: '100%', marginTop: 20 },
  primaryBtn: {
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  primarySub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
  secondaryBtn: {
    marginTop: 12,
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  tertiaryBtn: {
    marginTop: 12,
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  tertiaryText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  note: {
    marginTop: 16,
    color: '#94a3b8',
    textAlign: 'center',
    fontSize: 12,
    paddingHorizontal: 10,
  },
});
