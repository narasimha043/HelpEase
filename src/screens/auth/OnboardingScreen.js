import React, { useRef, useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Find Trusted Help',
    text: 'Quickly connect with reliable helpers — maids, drivers and watchmen.',
    image: 'https://static.vecteezy.com/system/resources/previews/017/120/996/large_2x/trust-icon-design-free-vector.jpg',
  },
  {
    id: '2',
    title: 'Choose from Categories',
    text: 'Browse curated categories to find the right help for tasks.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.8ZMXq9c9YRPmdmIw8AWEFgHaDI?pid=Api&P=0&w=300&h=300',
  },
  {
    id: '3',
    title: 'Book Easily & Securely',
    text: 'Schedule bookings with confidence and secure payments.',
    image: 'https://tse3.mm.bing.net/th/id/OIF.EqfNx8BPDzOGJonmt5GApw?pid=Api&P=0&h=180',
  },
];

function OnboardingScreen({ navigation }) {
  const flatRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const viewabilityConfig = { viewAreaCoveragePercentThreshold: 50 };

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      flatRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    } else {
      navigation.replace('MobileLoginScreen'); // or 'Home' if you want to go there
    }
  }, [currentIndex, navigation]);

  const handleSkip = useCallback(() => {
    navigation.replace('MobileLoginScreen'); // or 'Home' if you want to go there
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Logo + HelpEase text */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../assets/Hlogo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
        <Text style={styles.logoText}>HelpEase</Text>
      </View>

      <TouchableOpacity onPress={handleSkip} style={styles.skipTouchable} activeOpacity={0.7}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Image source={{ uri: item.image }} style={styles.slideImage} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.text}</Text>
          </View>
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {slides.map((_, i) => (
            <View
              key={i.toString()}
              style={[styles.dot, i === currentIndex ? styles.activeDot : undefined]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.8}>
          <Text style={styles.nextBtnText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function HomeScreen() {
  return (
    <SafeAreaView style={styles.homeContainer}>
      <Text style={styles.homeTitle}>Welcome to HelpEase</Text>
      <Text style={styles.homeSubtitle}>
        You have successfully completed onboarding!
      </Text>
    </SafeAreaView>
  );
}

const Stack = createNativeStackNavigator();

function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}

export default OnboardingStack;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  logoContainer: {
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  logoImage: {
    width: 120,
    height: 100,
  },
  logoText: {
    marginTop: 6,
    fontSize: 28,
    fontWeight: '900',
    color: '#2563eb',
  },

  skipTouchable: {
    position: 'absolute',
    top: 24,
    right: 20,
    padding: 6,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '600',
  },

  slide: {
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 24,
  },
  slideImage: {
    width: width * 0.7,
    height: height * 0.4,
    marginTop: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 22,
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 24,
  },

  footer: {
    padding: 20,
    paddingBottom: 30,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 6,
    backgroundColor: '#d1d5db',
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: '#2563eb',
    width: 20,
  },

  nextBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 3,
  },
  nextBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  homeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
    paddingHorizontal: 20,
  },
  homeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2563eb',
  },
  homeSubtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
});
