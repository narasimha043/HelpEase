/* eslint-disable react-native/no-inline-styles */
import React, { useState, useRef, useEffect, useMemo, useCallback, memo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Animated,
  Easing,
  Alert,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

/* ---------------------------------- ROUTES --------------------------------- */
const SCREENS = {
  WORKER_HOME: 'WorkerHomeScreen',
  EDIT_PROFILE: 'WorkerProfilesScreen',
  CHANGE_MOBILE: 'ChangeMobileScreen',
  CHANGE_PASSWORD: 'ChangePasswordScreen',
  PROFILE_VERIFICATION:'ProfileVerificationScreen',
  DOCUMENTS: 'DocumentsScreen',
  SKILLS: 'UpdateSkillsScreen',
  WORK_HISTORY: 'WorkHistoryScreen',
  ROLE_SELECT: 'RoleSelectScreen',
};

/* ---------------------------------- THEME ---------------------------------- */
const LIGHT = {
  mode: 'light',
  primary: '#00695C',
  primaryDark: '#004D40',
  background: '#E6F4F1',
  card: '#FFFFFF',
  cardAlt: '#E0F7FA',
  text: '#263238',
  textMuted: '#546E7A',
  sectionHeaderBG: '#E0F7FA',
  hairline: '#D9F1EF',
  ripple: '#E0F2F1',
  switchTrackOn: '#4DB6AC',
  switchTrackOff: '#B2DFDB',
  switchThumbOn: '#00695C',
  switchThumbOff: '#795548',
  logout: '#5C6BC0',
  delete: '#EF5350',
  info: '#0288D1',
};

const DARK = {
  mode: 'dark',
  primary: '#0BA392',
  primaryDark: '#0C756A',
  background: '#0E1A19',
  card: '#132423',
  cardAlt: '#0F2C2A',
  text: '#E3F2F1',
  textMuted: '#AEC6C3',
  sectionHeaderBG: '#113432',
  hairline: '#1F3E3C',
  ripple: '#153A36',
  switchTrackOn: '#1AA698',
  switchTrackOff: '#244645',
  switchThumbOn: '#11B7A6',
  switchThumbOff: '#6A4E42',
  logout: '#5867D6',
  delete: '#E45454',
  info: '#4FC3F7',
};

/* ------------------------------- MAIN SCREEN -------------------------------- */
export default function SettingsScreen() {
  const navigation = useNavigation();

  // Demo worker finance summary (replace with live data from your store/api)
  const [finance] = useState({
    totalEarned: 48250, // in ₹
    targetThisMonth: 60000, // in ₹
    nextPayoutDate: '31 Aug 2025',
    completedJobs: 28,
    pendingJobs: 3,
  });

  const [settings, setSettings] = useState({
    pushNotifications: true,
    smsAlerts: true,
    soundAlerts: true,
    darkTheme: false,
    twoFA: false,
    biometricAuth: false,
    available: true, // extra toggle for availability
    jobAlerts: true, // extra toggle for job alerts
  });

  const theme = useMemo(() => (settings.darkTheme ? DARK : LIGHT), [settings.darkTheme]);
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Header shimmer + back animation
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const scaleBack = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, { 
          toValue: 1, 
          duration: 1400, 
          easing: Easing.linear, 
          useNativeDriver: true 
        }),
        Animated.timing(shimmerAnim, { 
          toValue: 0, 
          duration: 1400, 
          easing: Easing.linear, 
          useNativeDriver: true 
        }),
      ])
    ).start();
  }, [shimmerAnim]);

  const shimmerColor = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.55)'],
  });

  const animatePress = (anim, cb) => {
    Animated.sequence([
      Animated.timing(anim, { 
        toValue: 0.94, 
        duration: 90, 
        useNativeDriver: true 
      }),
      Animated.timing(anim, { 
        toValue: 1, 
        duration: 160, 
        useNativeDriver: true 
      }),
    ]).start(cb);
  };

  const handleBackPress = () => {
    animatePress(scaleBack, () => {
      navigation.navigate(SCREENS.WORKER_HOME);
    });
  };

  const onToggle = useCallback((key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleLogout = () =>
    Alert.alert('Confirm Logout', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => navigation.reset({ 
          index: 0, 
          routes: [{ name: SCREENS.ROLE_SELECT }] 
        }),
      },
    ]);

  const handleDelete = () =>
    Alert.alert('Permanent Account Deletion', 'This will permanently delete your account and all data. Continue?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete Account', 
        style: 'destructive', 
        onPress: () => Alert.alert('Deleted', 'Your account has been removed.') 
      },
    ]);

  // Derived finance values
  const remainingThisMonth = Math.max(finance.targetThisMonth - finance.totalEarned, 0);
  const progress = Math.min(finance.totalEarned / finance.targetThisMonth, 1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor={theme.primary} 
      />

      {/* Header */}
      <LinearGradient 
        colors={[theme.primary, theme.primaryDark]} 
        start={{ x: 0, y: 0 }} 
        end={{ x: 1, y: 0 }} 
        style={styles.header}
      >
        {/* Back pill (emoji included) */}
        <View style={styles.headerTopRow}>
          <Animated.View style={{ transform: [{ scale: scaleBack }] }}>
            <Pressable
              onPress={handleBackPress}
              style={styles.backPill}
              android_ripple={{ color: theme.ripple, borderless: true }}
            >
              <Text style={styles.backEmoji}> </Text>
              <Text style={styles.backText}> </Text>
            </Pressable>
          </Animated.View>
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>⚙️</Text>
          <View>
            <Text style={styles.headerTitle}>Settings                                    </Text>
            <Text style={styles.headerSub}>Manage your profile, preferences and security </Text>
          </View>
        </View>

        <Animated.View style={[StyleSheet.absoluteFillObject, { 
          backgroundColor: shimmerColor, 
          borderRadius: 16 
        }]} 
        />
      </LinearGradient>

      <ScrollView 
        contentContainerStyle={styles.scrollBody} 
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Cards */}
        <View style={styles.cardsRow}>
          <EarningsCard 
            theme={theme} 
            title="Total Earned" 
            amount={finance.totalEarned} 
            info={`${finance.completedJobs} jobs · ${finance.pendingJobs} pending`} 
          />
          <ProgressCard 
            theme={theme} 
            title="This Month " 
            progress={ progress} 
            remaining={remainingThisMonth} 
            nextPayoutDate={finance.nextPayoutDate} 
          />
        </View>

        {/* Sections (explicit emoji + title) */}
        <Section theme={theme} emoji="👤" title="Account & Profile">
          <Item 
            theme={theme} 
            leftEmoji="✏️" 
            label="Edit Profile" 
            onPress={() => navigation.navigate(SCREENS.EDIT_PROFILE)} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📱" 
            label="Change Mobile" 
            onPress={() => navigation.navigate(SCREENS.CHANGE_MOBILE)} 
          />
          <Item 
            theme={theme} 
            leftEmoji="🔑" 
            label="Change Password" 
            onPress={() => navigation.navigate(SCREENS.CHANGE_PASSWORD)} 
          />
          <Item 
            theme={theme} 
            leftEmoji="✅" 
            label="Profile Verification" 
            onPress={() => navigation.navigate(SCREENS.PROFILE_VERIFICATION)} 
          />
        </Section>

        <Section theme={theme} emoji="💼" title="Work Preferences">
          <ToggleItem 
            theme={theme} 
            leftEmoji="🟢" 
            label="Availability" 
            value={settings.available} 
            onToggle={() => onToggle('available')} 
          />
          <ToggleItem 
            theme={theme} 
            leftEmoji="🔔" 
            label="Job Alerts" 
            value={settings.jobAlerts} 
            onToggle={() => onToggle('jobAlerts')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="🛠️" 
            label="Update Skills & Services" 
            onPress={() => navigation.navigate(SCREENS.SKILLS)} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📜" 
            label="Work History" 
            onPress={() => navigation.navigate(SCREENS.WORK_HISTORY)} 
          />
        </Section>

        <Section theme={theme} emoji="🔔" title="Notifications">
          <ToggleItem 
            theme={theme} 
            leftEmoji="📲" 
            label="Push Notifications" 
            value={settings.pushNotifications} 
            onToggle={() => onToggle('pushNotifications')} 
          />
          <ToggleItem 
            theme={theme} 
            leftEmoji="✉️" 
            label="Email / SMS Alerts" 
            value={settings.smsAlerts} 
            onToggle={() => onToggle('smsAlerts')} 
          />
          <ToggleItem 
            theme={theme} 
            leftEmoji="🔊" 
            label="Sound & Vibration" 
            value={settings.soundAlerts} 
            onToggle={() => onToggle('soundAlerts')} 
          />
        </Section>

        <Section theme={theme} emoji="⚙️" title="Preferences">
          <ToggleItem 
            theme={theme} 
            leftEmoji="🌙" 
            label="Dark Theme" 
            value={settings.darkTheme} 
            onToggle={() => onToggle('darkTheme')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="🌐" 
            label="Language" 
            onPress={() => Alert.alert('Language', 'Select your preferred language')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📏" 
            label="Measurement Units" 
            onPress={() => Alert.alert('Units', 'Choose your preferred measurement system')} 
          />
        </Section>

        <Section theme={theme} emoji="🔒" title="Security">
          <ToggleItem 
            theme={theme} 
            leftEmoji="🛡️" 
            label="Two-Factor Authentication" 
            value={settings.twoFA} 
            onToggle={() => onToggle('twoFA')} 
          />
          <ToggleItem 
            theme={theme} 
            leftEmoji="👆" 
            label="Biometric Authentication" 
            value={settings.biometricAuth} 
            onToggle={() => onToggle('biometricAuth')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📊" 
            label="Privacy Settings" 
            onPress={() => Alert.alert('Privacy', 'Manage your data and permissions')} 
          />
        </Section>

        <Section theme={theme} emoji="📄" title="Documents">
          <Item 
            theme={theme} 
            leftEmoji="🗂️" 
            label="View Documents" 
            onPress={() => navigation.navigate(SCREENS.DOCUMENTS)} 
          />
          <Item 
            theme={theme} 
            leftEmoji="ℹ️" 
            label="Open Source Licenses" 
            onPress={() => Alert.alert('Licenses', 'View third-party licenses')} 
          />
        </Section>

        <Section theme={theme} emoji="🆘" title="Support & Legal">
          <Item 
            theme={theme} 
            leftEmoji="❓" 
            label="Help Center" 
            onPress={() => Alert.alert('Help', 'Browse FAQs')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📞" 
            label="Contact Support" 
            onPress={() => Alert.alert('Support', 'Contact us')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="⭐" 
            label="Send Feedback" 
            onPress={() => Alert.alert('Feedback', 'We value your input')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="📑" 
            label="Terms of Service" 
            onPress={() => Alert.alert('Terms', 'View terms & conditions')} 
          />
          <Item 
            theme={theme} 
            leftEmoji="🔐" 
            label="Privacy Policy" 
            onPress={() => Alert.alert('Privacy', 'View policy')} 
          />
        </Section>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <Pressable 
            style={[styles.actionBtn, { backgroundColor: theme.logout }]} 
            onPress={handleLogout}
          >
            <Text style={styles.actionText}>🚪 Sign Out</Text>
          </Pressable>
          <Pressable 
            style={[styles.actionBtn, { backgroundColor: theme.delete }]} 
            onPress={handleDelete}
          >
            <Text style={styles.actionText}>🗑️ Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ------------------------------- SUBCOMPONENTS ------------------------------ */

const EarningsCard = memo(({ theme, title, amount, info }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { 
      toValue: 1, 
      duration: 380, 
      useNativeDriver: true 
    }).start();
  }, [fade]);

  return (
    <Animated.View style={[styles.card, styles.cardShadow, { opacity: fade }]}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={[styles.badge, { backgroundColor: theme.cardAlt, color: theme.textMuted }]}>₹</Text>
      </View>
      <Text style={styles.bigNumber}>₹ {formatNumber(amount)}</Text>
      <Text style={styles.cardInfo}>{info}</Text>
    </Animated.View>
  );
});

const ProgressCard = memo(({ theme, title, progress, remaining, nextPayoutDate }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, { 
      toValue: progress, 
      duration: 700, 
      easing: Easing.out(Easing.quad), 
      useNativeDriver: false 
    }).start();
  }, [widthAnim, progress]);

  return (
    <View style={[styles.card, styles.cardShadow, { marginLeft: 12 }]}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={[styles.badge, { backgroundColor: theme.info + '22', color: theme.info }]}>In progress </Text>
      </View>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { 
          width: widthAnim.interpolate({ 
            inputRange: [0, 1], 
            outputRange: ['0%', '100%'] 
          }) 
        }]} />
      </View>
      <View style={styles.progressRow}>
        <Text style={styles.progressLeft}>{Math.round(progress * 100)}%</Text>
        <Text style={styles.progressRight}>Remaining: ₹ {formatNumber(remaining)}</Text>
      </View>
      <View style={styles.payoutRow}>
        <Icon name="event" size={16} color={theme.textMuted} />
        <Text style={styles.payoutText}>Next Payout: {nextPayoutDate}</Text>
      </View>
    </View>
  );
});

const Section = memo(({ theme, emoji, title, children }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { 
      toValue: 1, 
      duration: 300, 
      useNativeDriver: true 
    }).start();
  }, [fade]);

  return (
    <Animated.View style={[styles.section, { opacity: fade }]}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionEmoji}>{emoji}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View>{children}</View>
    </Animated.View>
  );
});

const Item = memo(({ theme, leftEmoji, label, onPress }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const scale = useRef(new Animated.Value(1)).current;

  const onIn = () => Animated.spring(scale, { 
    toValue: 0.98, 
    useNativeDriver: true 
  }).start();
  
  const onOut = () => Animated.spring(scale, { 
    toValue: 1, 
    useNativeDriver: true 
  }).start();

  return (
    <Pressable 
      onPress={onPress} 
      onPressIn={onIn} 
      onPressOut={onOut} 
      android_ripple={{ color: theme.ripple }}
    >
      <Animated.View style={[styles.itemRow, { transform: [{ scale }] }]}>
        <View style={styles.itemLeft}>
          <Text style={styles.itemEmoji}>{leftEmoji}</Text>
          <Text style={styles.itemText}>{label}</Text>
        </View>
        <Text style={styles.itemEndEmoji}>👉</Text>
      </Animated.View>
    </Pressable>
  );
});

const ToggleItem = memo(({ theme, leftEmoji, label, value, onToggle }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [isOn, setIsOn] = useState(value);
  const translateX = useRef(new Animated.Value(isOn ? 24 : 0)).current;

  useEffect(() => {
    setIsOn(value);
    translateX.stopAnimation();
    Animated.timing(translateX, { 
      toValue: value ? 24 : 0, 
      duration: 160, 
      useNativeDriver: true 
    }).start();
  }, [value, translateX]);

  const handle = () => {
    Animated.spring(translateX, { 
      toValue: isOn ? 0 : 24, 
      useNativeDriver: true 
    }).start();
    setIsOn((p) => !p);
    onToggle();
  };

  return (
    <Pressable onPress={handle} android_ripple={{ color: theme.ripple }}>
      <View style={styles.itemRow}>
        <View style={styles.itemLeft}>
          <Text style={styles.itemEmoji}>{leftEmoji}</Text>
          <Text style={styles.itemText}>{label}</Text>
        </View>
        <View style={[styles.switchTrack, { 
          backgroundColor: isOn ? theme.switchTrackOn : theme.switchTrackOff 
        }]}>
          <Animated.View style={[styles.switchThumb, { 
            transform: [{ translateX }], 
            backgroundColor: isOn ? theme.switchThumbOn : theme.switchThumbOff 
          }]} />
        </View>
      </View>
    </Pressable>
  );
});

/* --------------------------------- HELPERS --------------------------------- */
function formatNumber(n) {
  try {
    return new Intl.NumberFormat('en-IN').format(n);
  } catch {
    return String(n);
  }
}

/* --------------------------------- STYLES ---------------------------------- */
function createStyles(theme) {
  return StyleSheet.create({
    container: { 
      flex: 1, 
      backgroundColor: theme.background 
    },
    header: {
      marginHorizontal: 16,
      marginTop: 12,
      marginBottom: 14,
      paddingVertical: 18,
      paddingHorizontal: 16,
      borderRadius: 16,
      elevation: 6,
      overflow: 'hidden',
    },
    headerTopRow: { 
      width: '100%', 
      marginBottom: 8 
    },
    backPill: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: 'rgba(255,255,255,0.18)',
      borderRadius: 18,
    },
    backEmoji: { 
      fontSize: 16, 
      marginRight: 8, 
      color: '#FFF' 
    },
    backText: { 
      color: '#FFF', 
      fontWeight: '700' 
    },

    headerContent: { 
      flexDirection: 'row', 
      alignItems: 'center' 
    },
    headerIcon: { 
      fontSize: 28, 
      marginRight: 12 
    },
    headerTitle: { 
      color: '#FFF', 
      fontSize: 24, 
      fontWeight: '800' 
    },
    headerSub: { 
      color: '#EFFFFA', 
      marginTop: 2, 
      opacity: 0.92 
    },

    scrollBody: { 
      paddingBottom: 36 
    },

    cardsRow: { 
      flexDirection: 'row', 
      paddingHorizontal: 16, 
      marginBottom: 12 
    },
    card: {
      flex: 1,
      backgroundColor: theme.card,
      borderRadius: 14,
      padding: 14,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.hairline,
    },
    cardShadow: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: theme.mode === 'dark' ? 0.35 : 0.12,
      shadowRadius: 8,
      elevation: 3,
    },
    cardHeaderRow: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center' 
    },
    cardTitle: { 
      color: theme.textMuted, 
      fontWeight: '700' 
    },
    bigNumber: { 
      color: theme.text, 
      fontSize: 22, 
      fontWeight: '800', 
      marginTop: 8 
    },
    cardInfo: { 
      color: theme.textMuted, 
      marginTop: 6, 
      fontSize: 12 
    },

    progressTrack: {
      height: 10,
      borderRadius: 6,
      backgroundColor: theme.cardAlt,
      marginTop: 10,
      overflow: 'hidden',
    },
    progressFill: { 
      height: '100%', 
      backgroundColor: theme.primary, 
      borderRadius: 6 
    },
    progressRow: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      marginTop: 8 
    },
    progressLeft: { 
      color: theme.text, 
      fontWeight: '700' 
    },
    progressRight: { 
      color: theme.textMuted 
    },
    payoutRow: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      marginTop: 10 
    },
    payoutText: { 
      color: theme.textMuted, 
      marginLeft: 6 
    },

    badge: { 
      paddingHorizontal: 8, 
      paddingVertical: 4, 
      borderRadius: 8, 
      fontSize: 12, 
      overflow: 'hidden' 
    },

    section: {
      backgroundColor: theme.card,
      borderRadius: 14,
      marginHorizontal: 16,
      marginBottom: 14,
      borderColor: theme.hairline,
      borderWidth: StyleSheet.hairlineWidth,
      overflow: 'hidden',
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 14,
      backgroundColor: theme.sectionHeaderBG,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.hairline,
    },
    sectionEmoji: { 
      fontSize: 20, 
      marginRight: 10 
    },
    sectionTitle: { 
      color: theme.text, 
      fontSize: 15, 
      fontWeight: '800' 
    },

    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.hairline,
    },
    itemLeft: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      flex: 1 
    },
    itemEmoji: { 
      fontSize: 20, 
      width: 28, 
      textAlign: 'center', 
      marginRight: 12 
    },
    itemText: { 
      color: theme.text, 
      fontSize: 16, 
      fontWeight: '500' 
    },
    itemEndEmoji: { 
      fontSize: 18, 
      opacity: 0.8, 
      marginLeft: 8,
      color: theme.textMuted,
    },

    switchTrack: { 
      width: 52, 
      height: 30, 
      borderRadius: 16, 
      padding: 3, 
      justifyContent: 'center' 
    },
    switchThumb: { 
      width: 24, 
      height: 24, 
      borderRadius: 12 
    },

    actionsRow: { 
      flexDirection: 'row', 
      paddingHorizontal: 16, 
      marginTop: 16, 
      marginBottom: 28, 
      gap: 12 
    },
    actionBtn: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 3,
    },
    actionText: { 
      color: '#FFF', 
      fontWeight: '800', 
      letterSpacing: 0.2 
    },
  });
}