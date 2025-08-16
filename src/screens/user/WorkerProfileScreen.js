import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const DetailRow = ({ label, value, lastItem = false }) => (
  <View style={[styles.detailRow, lastItem && styles.noBorder]}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const WorkerProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const worker = route?.params?.worker ?? {
    id: '1',
    name: 'Priya S.',
    experience: '3 yrs experience',
    location: 'Bangalore',
    type: 'Full-time',
    rate: '300/hr',
    emoji: '👩‍🍳',
    rating: 4.8,
    reviews: 42,
    skills: ['Cooking', 'Cleaning', 'Laundry'],
  };

  const handleBookNow = () => {
    // Make sure 'BookingScreen' is registered in your navigator
    navigation.navigate('BookingScreen', { worker });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>Worker Profile</Text>
        <View style={styles.rightPlaceholder} />
      </View>

      {/* Profile Info */}
      <View style={styles.profileHeader}>
        <Text style={styles.profileEmoji}>{worker.emoji}</Text>
        <Text style={styles.profileName}>{worker.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>{worker.rating}</Text>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.reviews}>({worker.reviews} reviews)</Text>
        </View>
      </View>

      {/* Details */}
      <View style={styles.detailsCard}>
        <DetailRow label="Experience" value={worker.experience} />
        <DetailRow label="Location" value={worker.location} />
        <DetailRow label="Availability" value={worker.type} />
        <DetailRow label="Hourly Rate" value={worker.rate} lastItem />
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          {Array.isArray(worker.skills) && worker.skills.length > 0 ? (
            worker.skills.map((skill, index) => (
              <View key={`skill-${index}`} style={styles.skillPill}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noSkillsText}>No skills listed</Text>
          )}
        </View>
      </View>

      {/* Book Now Button */}
      <TouchableOpacity
        style={styles.bookButton}
        onPress={handleBookNow}
        activeOpacity={0.8}
      >
        <Text style={styles.bookButtonText}>Book Now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  contentContainer: { paddingTop: 60, paddingBottom: 30 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: '#eaeaea',
  },
  backButton: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#f1f5f9',
    alignItems: 'center', justifyContent: 'center',
  },
  backEmoji: { fontSize: 22 },
  rightPlaceholder: { width: 40 },
  heading: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  profileHeader: { alignItems: 'center', paddingVertical: 30 },
  profileEmoji: { fontSize: 80, marginBottom: 10 },
  profileName: { fontSize: 24, fontWeight: '800', color: '#0f172a', marginBottom: 8 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontWeight: '700', fontSize: 18, color: '#334155', marginRight: 4 },
  star: { fontSize: 16, marginRight: 6 },
  reviews: { fontSize: 16, color: '#64748b' },
  detailsCard: {
    backgroundColor: '#fff', borderRadius: 16, padding: 20, marginHorizontal: 20, marginBottom: 20,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
  },
  detailRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f1f5f9',
  },
  noBorder: { borderBottomWidth: 0 },
  detailLabel: { fontSize: 16, color: '#64748b', fontWeight: '600' },
  detailValue: { fontSize: 16, color: '#334155', fontWeight: '700' },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 12 },
  skillsContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  skillPill: {
    backgroundColor: '#dbeafe', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20,
    marginRight: 10, marginBottom: 10,
  },
  skillText: { color: '#1d4ed8', fontWeight: '600' },
  noSkillsText: { color: '#64748b', fontSize: 16 },
  bookButton: {
    backgroundColor: '#3b82f6', paddingVertical: 16, borderRadius: 14,
    marginHorizontal: 20, marginTop: 10, marginBottom: 30, alignItems: 'center',
  },
  bookButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});

export default WorkerProfileScreen;
