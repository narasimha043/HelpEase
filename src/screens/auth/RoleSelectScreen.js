// RoleSelectScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';

const { width } = Dimensions.get('window');

// Local App logo
const APP_LOGO = require('../../../assets/Hlogo.png'); 

// Roles data with navigation targets
const ROLES = [
  {
    id: 'user',
    title: 'I am a User',
    subtitle: 'I need services',
    image: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
    screen: 'HomeScreen',
  },
  {
    id: 'worker',
    title: 'I am a Worker',
    subtitle: 'I offer services',
    image: 'https://cdn-icons-png.flaticon.com/512/2922/2922506.png',
    screen: 'WorkerRegistrationScreen',
  },
];

function RoleSelectScreen({ navigation }) {
  const [selectedId, setSelectedId] = useState(null);

  const toggleSelect = (id) => setSelectedId((prev) => (prev === id ? null : id));

  const handleContinue = () => {
    if (!selectedId) return;
    const selectedRole = ROLES.find((r) => r.id === selectedId);
    navigation.navigate(selectedRole.screen); // ✅ Navigate to correct screen
  };

  const handleSkip = () => navigation.navigate('HomeScreen');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Image source={APP_LOGO} style={styles.logo} resizeMode="contain" />
        <TouchableOpacity style={styles.skipTouchable} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>Select Your Role</Text>

      {/* Role Cards */}
      <View style={styles.cardsRow}>
        {ROLES.map((r) => {
          const isSelected = selectedId === r.id;
          return (
            <TouchableOpacity
              key={r.id}
              activeOpacity={0.85}
              onPress={() => toggleSelect(r.id)}
              style={[styles.card, isSelected && styles.cardSelected]}
            >
              <Image source={{ uri: r.image }} style={styles.cardImage} resizeMode="contain" />
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{r.title}</Text>
                <Text style={styles.cardSubtitle}>{r.subtitle}</Text>
              </View>
              {isSelected && (
                <View style={styles.checkBadge}>
                  <Text style={styles.checkMark}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={[styles.continueBtn, !selectedId && styles.continueBtnDisabled]}
        activeOpacity={0.9}
        onPress={handleContinue}
        disabled={!selectedId}
      >
        <Text style={styles.continueText}>CONTINUE</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ---------- Styles ---------- */
const CARD_HORIZONTAL_MARGIN = 24;
const CARD_WIDTH = (width - CARD_HORIZONTAL_MARGIN * 3) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: CARD_HORIZONTAL_MARGIN,
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 12,
    left: CARD_HORIZONTAL_MARGIN,
    right: CARD_HORIZONTAL_MARGIN,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginTop: 150,
  },
  skipTouchable: {
    position: 'absolute',
    right: 0,
    padding: 6,
  },
  skipText: {
    color: '#2B6EF6',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 36,
    color: '#0f1720',
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E6F0FF',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardSelected: {
    borderColor: '#2B6EF6',
    backgroundColor: '#f0f8ff',
  },
  cardImage: {
    width: 110,
    height: 110,
    marginBottom: 12,
  },
  cardText: {
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f1720',
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 6,
    textAlign: 'center',
  },
  checkBadge: {
    position: 'absolute',
    right: 14,
    top: 14,
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#2B6EF6',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  checkMark: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 22,
  },
  continueBtn: {
    marginTop: 40,
    backgroundColor: '#2B6EF6',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtnDisabled: {
    backgroundColor: '#9CC5FF',
    opacity: 0.8,
  },
  continueText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});

export default RoleSelectScreen;
