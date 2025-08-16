import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';

const CHEV_COLOR = '#B9C3C6';
const DANGER = '#E45756';
const BG = '#FFFFFF';
const CARD_BORDER = '#EDF3F5';

const SETTINGS = [
  { id: 'profile', title: '👤 Profile ', screen: 'EditProfileScreen' },
  { id: 'bookings', title: '📅 My Bookings ', screen: 'MyBookingScreen' },
  { id: 'changeEmail', title: '✉️ Change Email ', screen: 'ChangeEmailScreen' },
  { id: 'updatePassword', title: '🔒 Update Password ', screen: 'UpdatePasswordScreen' },
  { id: 'twoFactor', title: '🛡️ Two-Factor Authentication ', screen: 'TwoFactorAuthScreen' },
  { id: 'help', title: '❓ Help ', screen: 'HelpScreen' },
  { id: 'privacy', title: '📄 Privacy Policy ', screen: 'PrivacyPolicyScreen' },
];

export default function SettingsScreen({ navigation }) {
  const user = { name: 'Narasimha Rao Vemula', email: 'vemulasimha08@gmail.com' };

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: () => {
            // Reset navigation to SplashScreen
            navigation.reset({
              index: 0,
              routes: [{ name: 'SplashScreen' }],
            });
          } 
        }
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => (navigation?.goBack ? navigation.goBack() : null)}
          accessibilityLabel="Back"
          style={styles.backButton}
        >
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>

        <Text accessible accessibilityRole="header" style={styles.title}>
          Settings
        </Text>
      </View>

      {/* Scroll content */}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Profile Row */}
        <View style={styles.profileRow}>
          <Image
            source={require('../../../assets/logos/Simha.png')}
            style={styles.avatarImage}
            resizeMode="cover"
          />
          <View style={styles.profileText}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>

        {/* Settings Card */}
        <View style={styles.card}>
          {SETTINGS.map((item, idx) => {
            const isLast = idx === SETTINGS.length - 1;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => (navigation?.navigate ? navigation.navigate(item.screen) : null)}
                style={[styles.row, isLast && styles.rowNoBorder]}
                activeOpacity={0.72}
                accessibilityLabel={item.title}
              >
                <View style={styles.rowLeft}>
                  <Text style={styles.emoji}>{item.title.split(' ')[0]}</Text>
                  <Text style={styles.rowTitle}>{item.title.split(' ').slice(1).join(' ')}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          style={styles.logoutBtn}
          activeOpacity={0.85}
          accessibilityLabel="Log out"
        >
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: BG,
    paddingHorizontal: 20,
  },
  backButton: { position: 'absolute', left: 18, top: 18, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backEmoji: { fontSize: 22 },
  title: { fontSize: 22, fontWeight: '700', color: '#253238' },
  scroll: { paddingTop: 8 },
  profileRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 18 },
  avatarImage: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#F1F6F8', marginRight: 16 },
  profileText: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 20, fontWeight: '700', color: '#1F2D2F', marginBottom: 2 },
  email: { fontSize: 14, color: '#5A6B6E' },
  card: { marginHorizontal: 16, marginTop: 6, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: CARD_BORDER, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 18, justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: CARD_BORDER },
  rowNoBorder: { borderBottomWidth: 0 },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  emoji: { fontSize: 18, marginRight: 14 },
  rowTitle: { fontSize: 16, color: '#203233' },
  chevron: { fontSize: 22, color: CHEV_COLOR },
  logoutBtn: { marginHorizontal: 16, marginTop: 26, backgroundColor: DANGER, borderRadius: 12, paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  logoutText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  spacer: { height: 30 },
});
