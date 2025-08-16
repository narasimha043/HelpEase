import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const beauticians = [
  {
    id: '1',
    name: 'Kavya L.',
    experience: '4 yrs experience',
    location: 'Bangalore',
    type: 'Full-time',
    rate: '₹ 500/hr',
    emoji: '💇‍♀️',
    rating: 4.8,
    reviews: 52,
    skills: ['Hair Styling', 'Hair Coloring', 'Hair Treatments'],
  },
  {
    id: '2',
    name: 'Meena R.',
    experience: '2 yrs experience',
    location: 'Hyderabad',
    type: 'Part-time',
    rate: '₹ 350/hr',
    emoji: '💅',
    rating: 4.6,
    reviews: 38,
    skills: ['Manicure', 'Pedicure', 'Nail Art'],
  },
  {
    id: '3',
    name: 'Anjali T.',
    experience: '3 yrs experience',
    location: 'Delhi',
    type: 'Full-time',
    rate: '₹ 400/hr',
    emoji: '💄',
    rating: 4.9,
    reviews: 65,
    skills: ['Makeup', 'Bridal Makeup', 'Skin Care'],
  },
  {
    id: '4',
    name: 'Ritika S.',
    experience: '1 yr experience',
    location: 'Mumbai',
    type: 'Part-time',
    rate: '₹ 300/hr',
    emoji: '💇‍♀️',
    rating: 4.7,
    reviews: 29,
    skills: ['Hair Cutting', 'Blow Drying', 'Hair Extensions'],
  },
];

const BeauticianScreen = () => {
  const navigation = useNavigation();

  const handleViewProfile = (worker) => {
    navigation.navigate('WorkerProfileScreen', { worker });
  };

  const renderCard = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.reviews}>({item.reviews} reviews)</Text>
        </View>
        <Text style={styles.text}>{item.experience}</Text>
        <Text style={styles.text}>{item.location}</Text>
        <Text style={styles.text}>{item.type}</Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.rate}>{item.rate}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => handleViewProfile(item)}
        >
          <Text style={styles.buttonText}>View Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backEmoji}>🔙</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>Beauticians</Text>
        <View style={styles.rightPlaceholder} />
      </View>

      {/* Filters */}
    

      {/* List */}
      <FlatList
        data={beauticians}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default BeauticianScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backEmoji: {
    fontSize: 22,
  },
  rightPlaceholder: {
    width: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  filterButton: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  activeFilter: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  filterText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  emoji: {
    fontSize: 44,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: '800',
    fontSize: 18,
    marginBottom: 6,
    color: '#0f172a',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontWeight: '700',
    fontSize: 15,
    color: '#334155',
    marginRight: 4,
  },
  star: {
    fontSize: 14,
    marginRight: 6,
  },
  reviews: {
    fontSize: 13,
    color: '#64748b',
  },
  text: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 3,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 90,
  },
  rate: {
    fontWeight: '800',
    fontSize: 16,
    color: '#1e40af',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 30,
  },
});