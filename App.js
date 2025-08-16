import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth Screens
import SplashScreen from './src/screens/auth/SplashScreen';
import OnboardingScreen from './src/screens/auth/OnboardingScreen';
import MobileLoginScreen from './src/screens/auth/MobileLoginScreen';
import OtpVerificationScreen from './src/screens/auth/OtpVerificationScreen';
import RoleSelectScreen from './src/screens/auth/RoleSelectScreen';

// User Screens
import HomeScreen from './src/screens/user/HomeScreen';
import HomeMaidScreen from './src/screens/user/HomeMaidScreen';
import WatchManScreen from './src/screens/user/WatchManScreen';
import CarDriverScreen from './src/screens/user/CarDriverScreen';
import BeauticianScreen from './src/screens/user/BeauticianScreen';
import ProfileScreen from './src/screens/user/ProfileScreen';
import WorkerProfileScreen from './src/screens/user/WorkerProfileScreen';
import BookingScreen from './src/screens/user/BookingScreen';
import PaymentScreen from './src/screens/user/PaymentScreen';
import BookingConfirmationScreen from './src/screens/user/BookingConfirmationScreen';
import BookingCancellationScreen from './src/screens/user/BookingCancellationScreen';
import BookingCancelledScreen from './src/screens/user/BookingCancelledScreen';
import MyBookingScreen from './src/screens/user/MyBookingScreen';
import BookingDetailScreen from './src/screens/user/BookingDetailScreen';
import ChatScreen from './src/screens/user/ChatScreen';
import ReviewRatingScreen from './src/screens/user/ReviewRatingScreen';
import EditProfileScreen from './src/screens/user/EditProfileScreen';
import ChangeEmailScreen from './src/screens/user/ChangeEmailScreen';
import UpdatePasswordScreen from './src/screens/user/UpdatePasswordScreen';
import TwoFactorAuthScreen from './src/screens/user/TwoFactorAuthScreen';
import HelpScreen from './src/screens/user/HelpScreen';
import PrivacyPolicyScreen from './src/screens/user/PrivacyPolicyScreen';
import LogoutScreen from './src/screens/user/LogoutScreen';

// Worker Screens
import WorkerRegistrationScreen from './src/screens/worker/WorkerRegistrationScreen';
import WorkerHomeScreen from './src/screens/worker/WorkerHomeScreen';
import WorkerBookingScreen from './src/screens/worker/WorkerBookingScreen';
import JobDetailsScreen from './src/screens/worker/JobDetailsScreen';
import WorkerJobAcceptedScreen from './src/screens/worker/WorkerJobAcceptedScreen';
import WorkerOngoingJobScreen from './src/screens/worker/WorkerOngoingJobScreen';
import WorkerJobCompletedScreen from './src/screens/worker/WorkerJobCompletedScreen';
import SettingsScreen from './src/screens/worker/SettingsScreen';
import WorkerProfilesScreen from './src/screens/worker/WorkerProfilesScreen';
import ChangePasswordScreen from './src/screens/worker/ChangePasswordScreen';
import WorkerForgotPasswordScreen from './src/screens/worker/WorkerForgotPasswordScreen';
import ChangeMobileScreen from './src/screens/worker/ChangeMobileScreen';
import ProfileVerificationScreen from './src/screens/worker/ProfileVerificationScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}
      >
        {/* Auth Flow */}
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
        <Stack.Screen name="MobileLoginScreen" component={MobileLoginScreen} />
        <Stack.Screen name="OtpVerificationScreen" component={OtpVerificationScreen} />
        <Stack.Screen name="RoleSelectScreen" component={RoleSelectScreen} />

        {/* Main App User Flow */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="HomeMaidScreen" component={HomeMaidScreen} />
        <Stack.Screen name="WatchManScreen" component={WatchManScreen} />
        <Stack.Screen name="CarDriverScreen" component={CarDriverScreen} />
        <Stack.Screen name="BeauticianScreen" component={BeauticianScreen} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="WorkerProfileScreen" component={WorkerProfileScreen} />
        <Stack.Screen name="BookingScreen" component={BookingScreen} />
        <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
        <Stack.Screen name="BookingConfirmationScreen" component={BookingConfirmationScreen} />
        <Stack.Screen name="BookingCancellationScreen" component={BookingCancellationScreen} />
        <Stack.Screen name="BookingCancelledScreen" component={BookingCancelledScreen} />
        <Stack.Screen name="MyBookingScreen" component={MyBookingScreen} />
        <Stack.Screen name="BookingDetailScreen" component={BookingDetailScreen} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="ReviewRatingScreen" component={ReviewRatingScreen} />
        <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
        <Stack.Screen name="ChangeEmailScreen" component={ChangeEmailScreen} />
        <Stack.Screen name="UpdatePasswordScreen" component={UpdatePasswordScreen} />
        <Stack.Screen name="TwoFactorAuthScreen" component={TwoFactorAuthScreen} />
        <Stack.Screen name="HelpScreen" component={HelpScreen} />
        <Stack.Screen name="PrivacyPolicyScreen" component={PrivacyPolicyScreen} />
        <Stack.Screen name="LogoutScreen" component={LogoutScreen} />

        {/* Main App Worker Flow */}
        <Stack.Screen name="WorkerRegistrationScreen" component={WorkerRegistrationScreen} />
        <Stack.Screen name="WorkerHomeScreen" component={WorkerHomeScreen} />
        <Stack.Screen name="WorkerBookingScreen" component={WorkerBookingScreen} />
        <Stack.Screen name="JobDetailsScreen" component={JobDetailsScreen} />
        <Stack.Screen name="WorkerJobAcceptedScreen" component={WorkerJobAcceptedScreen} />
        <Stack.Screen name="WorkerOngoingJobScreen" component={WorkerOngoingJobScreen} />
        <Stack.Screen name="WorkerJobCompletedScreen" component={WorkerJobCompletedScreen} />
        <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
        <Stack.Screen name="WorkerProfilesScreen" component={WorkerProfilesScreen} />
        <Stack.Screen name="ChangePasswordScreen" component={ChangePasswordScreen} />
        <Stack.Screen name="WorkerForgotPasswordScreen" component={WorkerForgotPasswordScreen} />
        <Stack.Screen name="ChangeMobileScreen" component={ChangeMobileScreen} />
        <Stack.Screen name="ProfileVerificationScreen" component={ProfileVerificationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
