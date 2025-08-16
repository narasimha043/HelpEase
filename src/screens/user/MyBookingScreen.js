import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Image,
} from 'react-native';

// Constants
const COLORS = {
  background: '#FFFFFF',
  textDark: '#263238',
  textMuted: '#5A6B6E',
  cardBorder: '#EDF3F5',
  primary: '#2F6DF6',
  success: '#1E9445',
  tabInactive: '#8CA2A7',
};

const AVATAR = require('../../../assets/maid.png');

// Mock Data
const BOOKING_DATA = {
  upcoming: [
    {
      id: 'b1',
      name: 'Anisha',
      role: 'Home Maid',
      dateLine: 'April 24 – 9:00 AM',
      address: '123 Main St., City',
      status: 'Confirmed',
      avatar: AVATAR,
      details: {
        duration: '4 hours',
        services: ['Cleaning', 'Cooking'],
        total: 1200,
        paymentMethod: 'Google Pay'
      }
    },
    {
      id: 'b2',
      name: 'Priya',
      role: 'Cook',
      dateLine: 'April 28 – 7:00 PM',
      address: '456 Park Ave., City',
      status: 'Confirmed',
      avatar: AVATAR,
      details: {
        duration: '2 hours',
        services: ['Cooking'],
        total: 800,
        paymentMethod: 'PhonePe'
      }
    }
  ],
  past: [
    {
      id: 'p1',
      name: 'Rekha',
      role: 'Home Maid',
      dateLine: 'March 14 – 10:00 AM',
      address: '45 Lake Rd., City',
      status: 'Completed',
      avatar: AVATAR,
      details: {
        duration: '5 hours',
        services: ['Cleaning', 'Laundry'],
        total: 1500,
        paymentMethod: 'PayTM',
        rating: 4.5
      }
    }
  ]
};

export default function MyBookingsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const bookings = useMemo(() => BOOKING_DATA[activeTab], [activeTab]);

  const handleBookingPress = (booking) => {
    navigation.navigate('BookingDetailScreen', { 
      booking,
      isPastBooking: activeTab === 'past'
    });
  };

  const renderBookingItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.bookingCard}
      onPress={() => handleBookingPress(item)}
      activeOpacity={0.9}
    >
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.bookingInfo}>
        <Text style={styles.workerName}>{item.name}</Text>
        <Text style={styles.workerRole}>{item.role}</Text>
        <Text style={styles.bookingDateTime}>{item.dateLine}</Text>
        <Text style={styles.bookingAddress}>{item.address}</Text>
      </View>
      <View style={styles.bookingStatusContainer}>
        <View style={[
          styles.statusBadge,
          item.status === 'Confirmed' && styles.statusConfirmed,
          item.status === 'Completed' && styles.statusCompleted
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
        <Text style={styles.viewDetailsText}>View Details →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            Past
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookings List */}
      <FlatList
        data={bookings}
        renderItem={renderBookingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No {activeTab} bookings found</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  backButton: {
    marginRight: 16,
  },
  backIcon: {
    fontSize: 24,
    color: COLORS.primary,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 16,
    color: COLORS.tabInactive,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  listContent: {
    padding: 16,
  },
  bookingCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  bookingInfo: {
    flex: 1,
  },
  workerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  workerRole: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  bookingDateTime: {
    fontSize: 14,
    color: COLORS.textDark,
    marginBottom: 4,
  },
  bookingAddress: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  bookingStatusContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  statusConfirmed: {
    backgroundColor: 'rgba(30, 148, 69, 0.1)',
  },
  statusCompleted: {
    backgroundColor: 'rgba(47, 109, 246, 0.1)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  viewDetailsText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textMuted,
  },
});