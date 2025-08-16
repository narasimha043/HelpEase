// ReviewRatingScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
} from 'react-native';

export default function ReviewRatingScreen({ navigation, route }) {
  const { bookingId, worker } = route.params || {};

  const [rating, setRating] = useState(0); // user-selected rating
  const [review, setReview] = useState(''); // optional review

  // Handle star tap
  const handleStarPress = (star) => {
    setRating(star);
  };

  // Handle submit
  const handleSubmit = () => {
    console.log('Feedback Submitted:', { rating, review, worker });
    navigation.navigate('HomeScreen');
  };

  // Handle skip
  const handleSkip = () => {
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Text style={styles.headerButtonText}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rate & Review</Text>
        <TouchableOpacity onPress={handleSkip} style={styles.headerButton}>
          <Text style={styles.headerButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Worker Info */}
      <View style={styles.workerInfo}>
        <Text style={styles.workerName}>{worker?.name || 'Worker Name'}</Text>
        <Text style={styles.workerType}>{worker?.type || 'Service Type'}</Text>
        <Text style={styles.bookingId}>Booking ID: {bookingId || 'N/A'}</Text>
      </View>

      {/* Rating Section */}
      <Text style={styles.sectionTitle}>Your Rating (Optional)</Text>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => handleStarPress(star)}
            style={styles.starButton}
            activeOpacity={0.7}
          >
            <Text style={star <= rating ? styles.starSelected : styles.star}>⭐</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Optional Review */}
      <Text style={styles.sectionTitle}>Your Review (Optional)</Text>
      <TextInput
        style={styles.reviewInput}
        placeholder="Write your experience..."
        placeholderTextColor="#888"
        multiline
        value={review}
        onChangeText={setReview}
      />

      {/* Submit */}
      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingVertical: 10,
  },
  headerButton: {
    padding: 5,
  },
  headerButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007BFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  workerInfo: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  workerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  workerType: {
    fontSize: 14,
    color: '#555',
    marginVertical: 4,
  },
  bookingId: {
    fontSize: 12,
    color: '#888',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
    color: '#333',
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  starButton: {
    marginHorizontal: 5,
  },
  star: {
    fontSize: 36,
    color: '#ccc',
  },
  starSelected: {
    fontSize: 36,
    color: '#FFD700',
  },
  reviewInput: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
    color: '#000',
    minHeight: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  submitBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
