import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Dimensions,
  SafeAreaView,
  Image
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// Service data with image assets
const SERVICES = [
  { id: '1', label: 'Maid', icon: '🧹', screen: 'HomeMaidScreen', color: '#FF6B6B' },
  { id: '2', label: 'Watchman', icon: '🛡', screen: 'WatchManScreen', color: '#4ECDC4' },
  { id: '3', label: 'CarDriver', icon: '🚗', screen: 'CarDriverScreen', color: '#FFD166' },
  { id: '4', label: 'Beautician', icon: '💆‍♀', screen: 'BeauticianScreen', color: '#6A0572' },
];

// Worker data
const NEARBY_WORKERS = [
  {
    id: '101',
    name: 'Priya Sharma',
    service: 'Maid',
    rating: 4.8,
    distance: 0.8,
    price: '₹250/day',
    experience: '3 years',
    image: require('../../../assets/maid.png')
  },
  {
    id: '102',
    name: 'Rajesh Kumar',
    service: 'Driver',
    rating: 4.6,
    distance: 1.2,
    price: '₹350/day',
    experience: '5 years',
    image: require('../../../assets/driver.png')
  },
  {
    id: '103',
    name: 'Sunil Patel',
    service: 'Watchman',
    rating: 4.9,
    distance: 0.5,
    price: '₹300/day',
    experience: '7 years',
    image: require('../../../assets/watchman.png')
  },
];

const ServiceCard = ({ item, onPress }) => (
  <TouchableOpacity
    style={[styles.card, { backgroundColor: item.color }]}
    onPress={() => onPress(item)}
    activeOpacity={0.7}
  >
    {item.image ? (
      <Image source={item.image} style={styles.serviceImage} />
    ) : (
      <Text style={styles.cardIcon}>{item.icon}</Text>
    )}
    <Text style={styles.cardLabel}>{item.label}</Text>
  </TouchableOpacity>
);

const WorkerCard = ({ worker, onPress }) => (
  <TouchableOpacity 
    style={styles.workerCard}
    onPress={() => onPress(worker)}
    activeOpacity={0.8}
  >
    <View style={styles.workerImageContainer}>
      {worker.image ? (
        <Image source={worker.image} style={styles.workerImage} />
      ) : (
        <Ionicons name="person" size={48} color="#888" />
      )}
    </View>
    <View style={styles.workerInfo}>
      <Text style={styles.workerName}>{worker.name}</Text>
      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={16} color="#FFD700" />
        <Text style={styles.ratingText}>{worker.rating}</Text>
      </View>
      <Text style={styles.workerDetail}>{worker.distance} km away</Text>
      <Text style={styles.workerDetail}>{worker.price}</Text>
    </View>
    <View style={styles.experienceBadge}>
      <Text style={styles.experienceText}>{worker.experience}</Text>
    </View>
  </TouchableOpacity>
);

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleServicePress = (service) => {
    navigation.navigate(service.screen);
  };

  const handleWorkerPress = (worker) => {
    navigation.navigate('WorkerProfile', { worker });
  };

  const handleSearch = () => {
    navigation.navigate('Search');
  };

  const handleProfile = () => {
    navigation.navigate('ProfileScreen');  // Updated to match profilescreen.js
  };

  const renderServiceItem = ({ item }) => (
    <ServiceCard item={item} onPress={handleServicePress} />
  );

  const renderWorkerItem = ({ item }) => (
    <WorkerCard worker={item} onPress={handleWorkerPress} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello,</Text>
            <Text style={styles.userName}>Narasimha Rao</Text>
          </View>
          <TouchableOpacity 
            onPress={handleProfile} 
            style={styles.avatarContainer}
          >
            <Image 
              source={require('../../../assets/user-avatar.png')}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity 
          style={styles.searchBar}
          onPress={handleSearch}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={20} color="#777" />
          <Text style={styles.searchText}>Find helpers near you...</Text>
        </TouchableOpacity>

        {/* Services */}
        <Text style={styles.sectionTitle}>Services</Text>
        <FlatList
          data={SERVICES}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.servicesContainer}
          renderItem={renderServiceItem}
        />

        {/* Map Placeholder */}
        <Text style={styles.sectionTitle}>Nearby Helpers</Text>
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="location" size={60} color="#4361ee" />
            <Text style={styles.mapPlaceholderText}>Map will be shown here</Text>
          </View>
        </View>

        {/* Workers List */}
        <Text style={styles.sectionTitle}>Top Rated Helpers</Text>
        <FlatList
          data={NEARBY_WORKERS}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.workersContainer}
          renderItem={renderWorkerItem}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: { 
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d3436',
    marginTop: 2,
  },
  avatarContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4361ee',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  searchText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#777',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
    color: '#2d3436',
  },
  servicesContainer: {
    paddingLeft: 20,
    paddingBottom: 10,
  },
  card: {
    width: 90,
    height: 110,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  serviceImage: {
    width: 40,
    height: 40,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  mapContainer: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    height: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  mapPlaceholderText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  workersContainer: {
    paddingLeft: 20,
    paddingBottom: 30,
  },
  workerCard: {
    width: width * 0.75,
    backgroundColor: '#fff',
    borderRadius: 20,
    marginRight: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  workerImageContainer: {
    width: '100%',
    height: 140,
    backgroundColor: '#f1f3f4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  workerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  workerInfo: {
    padding: 15,
  },
  workerName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: '#2d3436',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingText: {
    marginLeft: 6,
    fontWeight: '600',
    color: '#555',
    fontSize: 14,
  },
  workerDetail: {
    fontSize: 14,
    color: '#777',
    marginBottom: 3,
  },
  experienceBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(67, 97, 238, 0.9)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  experienceText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 11,
  },
});