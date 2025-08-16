import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

// Dummy Data
const UPCOMING_BOOKINGS = [
  {
    id: 'B001',
    customer: 'Amit Verma',
    service: 'Premium Maid Service',
    date: '15 Aug 2025',
    time: '9:00 AM',
    address: 'Sector 15, Noida',
    image: require('../../../assets/user-avatar.png'),
  },
  {
    id: 'B002',
    customer: 'Sneha Reddy',
    service: 'Premium Maid Service',
    date: '16 Aug 2025',
    time: '11:30 AM',
    address: 'Banjara Hills, Hyderabad',
    image: require('../../../assets/user-avatar.png'),
  },
];

const EARNINGS_SUMMARY = [
  { label: 'Today ', amount: '₹800' },
  { label: 'This Week ', amount: '₹4,500' },
  { label: 'This Month ', amount: '₹18,200' },
  { label: 'Tips Earned ', amount: '₹1,250' },
];

const PERFORMANCE_STATS = [
  { icon: '💼', value: '128', label: 'Jobs Completed ' },
  { icon: '⏱', value: '96%', label: 'On-Time ' },
  { icon: '⭐', value: '4.8', label: 'Avg. Rating ' },
];

const RECENT_REVIEWS = [
  { id: 'R001', customer: 'Ravi Sharma', rating: 5, comment: 'Excellent service, very punctual!' },
  { id: 'R002', customer: 'Anjali Gupta', rating: 4, comment: 'Good work, but can be a bit faster.' },
];

// Reusable Primary Button
const PrimaryButton = ({ title, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.primaryButtonWrapper}>
    <LinearGradient colors={['#2563eb', '#1e40af']} style={styles.primaryButton}>
      <Text style={styles.primaryButtonText}>{title}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

// Booking Card
const BookingCard = ({ booking, onPress }) => (
  <TouchableOpacity style={styles.bookingCard} onPress={() => onPress(booking)} activeOpacity={0.85}>
    <Image source={booking.image} style={styles.bookingImage} />
    <View style={styles.bookingInfo}>
      <Text style={styles.bookingCustomer}>{booking.customer}</Text>
      <Text style={styles.bookingService}>{booking.service}</Text>
      <Text style={styles.bookingDetail}>📅 {booking.date} • 🕒 {booking.time}</Text>
      <Text style={styles.bookingDetail}>📍 {booking.address}</Text>
    </View>
    <Text style={styles.arrow}>›</Text>
  </TouchableOpacity>
);

// Review Card
const ReviewCard = ({ review }) => (
  <View style={styles.reviewCard}>
    <View style={styles.reviewHeader}>
      <Text style={styles.reviewCustomer}>{review.customer}</Text>
      <Text style={styles.reviewRating}>⭐ {review.rating}</Text>
    </View>
    <Text style={styles.reviewComment}>{review.comment}</Text>
  </View>
);

const SectionHeader = ({ title, onPress }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {onPress && (
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.viewAll}>View All</Text>
      </TouchableOpacity>
    )}
  </View>
);

const WorkerHomeScreen = () => {
  const navigation = useNavigation();

  const handleBookingPress = (booking) => navigation.navigate('BookingDetails', { booking });

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#f8fafc', '#f1f5f9']} style={styles.gradientBackground}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>Narasimha Rao</Text>
              <Text style={styles.workerRole}>Top Rated Worker</Text>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => navigation.navigate('NotificationsScreen')}
              >
                <Text style={styles.iconText}>🔔</Text>
                <View style={styles.badge} />
              </TouchableOpacity>

              {/* Avatar navigates to SettingsScreen */}
              <TouchableOpacity
                style={styles.avatarWrapper}
                onPress={() => navigation.navigate('SettingsScreen')}
              >
                <Image source={require('../../../assets/logos/Simha.png')} style={styles.avatar} />
              </TouchableOpacity>
            </View>
          </View>

          {/* PERFORMANCE STATS */}
          <View style={styles.statsContainer}>
            {PERFORMANCE_STATS.map((stat, idx) => (
              <View key={idx} style={styles.statBox}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* EARNINGS */}
          <SectionHeader title="Earnings Summary" onPress={() => navigation.navigate('EarningsScreen')} />
          <View style={styles.earningsContainer}>
            {EARNINGS_SUMMARY.map((item, idx) => (
              <LinearGradient key={idx} colors={['#2563eb', '#1e3a8a']} style={styles.earningBox}>
                <Text style={styles.earningAmount}>{item.amount}</Text>
                <Text style={styles.earningLabel}>{item.label}</Text>
              </LinearGradient>
            ))}
          </View>

          {/* JOB REQUESTS */}
          <SectionHeader
            title="Job Requests"
            onPress={() => navigation.navigate('WorkerBookingScreen')}
          />
          <PrimaryButton
            title="View Job Requests"
            onPress={() => navigation.navigate('WorkerBookingScreen')}
          />

          {/* MAP */}
          <SectionHeader title="Your Location" />
          <View style={styles.mapContainer}>
            <View style={styles.mapPlaceholder}>
              <Text style={styles.mapIcon}>🗺</Text>
              <Text style={styles.mapPlaceholderText}>Live map will appear here</Text>
            </View>
          </View>
          <PrimaryButton title="Open Map" onPress={() => navigation.navigate('MapScreen')} />

          {/* BOOKINGS */}
          <SectionHeader title="Upcoming Bookings" onPress={() => navigation.navigate('BookingsScreen')} />
          {UPCOMING_BOOKINGS.map((booking) => (
            <BookingCard key={booking.id} booking={booking} onPress={handleBookingPress} />
          ))}

          {/* REVIEWS */}
          <SectionHeader title="Recent Reviews" onPress={() => navigation.navigate('ReviewsScreen')} />
          {RECENT_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}

        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default WorkerHomeScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  gradientBackground: { flex: 1 },
  scrollContent: { paddingBottom: 30 },

  // HEADER
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  welcomeText: { fontSize: 15, color: '#6b7280' },
  userName: { fontSize: 26, fontWeight: '700', color: '#1e3a8a' },
  workerRole: { fontSize: 14, color: '#6b7280', marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  iconButton: { marginRight: 15, position: 'relative', padding: 5 },
  iconText: { fontSize: 24 },
  badge: { position: 'absolute', right: 4, top: 2, backgroundColor: '#ef4444', width: 10, height: 10, borderRadius: 5 },
  avatarWrapper: { width: 45, height: 45, borderRadius: 22.5, overflow: 'hidden', borderWidth: 2, borderColor: '#2563eb' },
  avatar: { width: '100%', height: '100%' },

  // STATS
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: 15, marginTop: 10 },
  statBox: { alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 12, width: 100, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  statIcon: { fontSize: 22 },
  statValue: { fontSize: 18, fontWeight: '700', color: '#1e3a8a', marginTop: 5 },
  statLabel: { fontSize: 12, color: '#6b7280', marginTop: 2, textAlign: 'center' },

  // EARNINGS
  earningsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 10 },
  earningBox: { width: '48%', borderRadius: 14, paddingVertical: 15, alignItems: 'center', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  earningAmount: { fontSize: 18, fontWeight: '700', color: '#fff' },
  earningLabel: { fontSize: 14, color: '#dbeafe', marginTop: 5 },

  // MAP
  mapContainer: { marginHorizontal: 20, borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff', height: 200, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2, marginTop: 10 },
  mapPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  mapIcon: { fontSize: 50 },
  mapPlaceholderText: { marginTop: 10, fontSize: 16, color: '#6b7280' },

  // BOOKINGS
  bookingCard: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 12, padding: 12, alignItems: 'center', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  bookingImage: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  bookingInfo: { flex: 1 },
  bookingCustomer: { fontSize: 16, fontWeight: '700', color: '#1e3a8a' },
  bookingService: { fontSize: 14, color: '#6b7280', marginVertical: 2 },
  bookingDetail: { fontSize: 13, color: '#9ca3af' },
  arrow: { fontSize: 22, color: '#9ca3af', fontWeight: 'bold' },

  // REVIEWS
  reviewCard: { backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 12, padding: 12, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewCustomer: { fontSize: 16, fontWeight: '700', color: '#1e3a8a' },
  reviewRating: { fontWeight: '600', color: '#6b7280', fontSize: 14 },
  reviewComment: { fontSize: 14, color: '#6b7280', marginTop: 6 },

  // BUTTON
  primaryButtonWrapper: { marginHorizontal: 20, marginVertical: 8 },
  primaryButton: { borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  primaryButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  // SECTION HEADER
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1e3a8a' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginTop: 20, marginBottom: 12 },
  viewAll: { fontSize: 14, color: '#2563eb', fontWeight: '600' },
});
