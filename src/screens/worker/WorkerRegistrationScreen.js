// ...existing code...
import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Image,
  Animated,
  Modal,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function WorkerRegistrationScreen({ navigation, route }) {
  const [mobileNumber, setMobileNumber] = useState(route?.params?.mobile || '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [genderOpen, setGenderOpen] = useState(false);
  const [genderValue, setGenderValue] = useState(null);
  const [genderItems, setGenderItems] = useState([
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Other', value: 'Other' },
  ]);

  // Move dynamic zIndex/elevation into a variable to avoid inline style expression issues
  const genderWrapperStyle = { zIndex: genderOpen ? 1000 : 0, elevation: genderOpen ? 1000 : 0 };

  const [address, setAddress] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [experience] = useState('');

  const [skillsOpen, setSkillsOpen] = useState(false);
  // Separate wrapper style for skills dropdown to avoid inline style expressions
  const skillsWrapperStyle = { zIndex: skillsOpen ? 900 : 0, elevation: skillsOpen ? 900 : 0 };

  const [skillsValue, setSkillsValue] = useState([]);
  const [skillsItems, setSkillsItems] = useState([
    { label: 'Electrician', value: 'Electrician' },
    { label: 'Plumber', value: 'Plumber' },
    { label: 'Carpenter', value: 'Carpenter' },
    { label: 'Driver', value: 'Driver' },
    { label: 'Maid', value: 'Maid' },
    { label: 'Watchman', value: 'Watchman' },
  ]);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [strength, setStrength] = useState(0);
  const animatedStrength = useRef(new Animated.Value(0)).current;

  const [idProof, setIdProof] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [aadhar, setAadhar] = useState(null);

  const [previewModal, setPreviewModal] = useState(false);

  const handlePasswordChange = (text) => {
    setPassword(text);
    let level = 0;
    if (text.length >= 4) level = 1;
    if (text.length >= 8) level = 2;
    if (text.length >= 12) level = 3;
    setStrength(level);

    Animated.timing(animatedStrength, {
      toValue: level / 3,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const pickImage = (setter) => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo', quality: 0.5 }, (response) => {
      if (response.didCancel) return;
      if (response.assets && response.assets.length > 0) {
        setter(response.assets[0].uri);
      }
    });
  };

  const getStrengthColor = () => {
    switch (strength) {
      case 1: return '#f44336';
      case 2: return '#ff9800';
      case 3: return '#4caf50';
      default: return '#ccc';
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 1: return 'Weak ❌';
      case 2: return 'Medium ⚠️';
      case 3: return 'Strong ✅';
      default: return '';
    }
  };

  const validateMobile = () => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(mobileNumber);
  };

  const handlePreview = () => {
    if (
      !fullName || !dob || !genderValue || !address || !permanentAddress ||
      !skillsValue.length || !password || !confirmPassword ||
      !profilePhoto || !idProof || !aadhar
    ) {
      Alert.alert('Error ❌', 'Please fill all required fields and upload documents.');
      return;
    }
    if (!validateMobile()) {
      Alert.alert('Error ❌', 'Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error ❌', 'Password and Confirm Password do not match.');
      return;
    }
    setPreviewModal(true);
  };

  const handleRegister = () => {
    setPreviewModal(false);
    Alert.alert('Success ✅', 'Worker registered successfully!', [
      {
        text: 'OK',
        onPress: () =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'WorkerHomeScreen' }],
          }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f4f7" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.replace('RoleSelectScreen')}
          style={styles.backButton}
        >
          <Text style={styles.backEmoji}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Worker Registration 🧑‍🔧</Text>
      </View>

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <View style={styles.card}>
          <InputField emoji="📱" label="Mobile Number" placeholder="Enter mobile number" value={mobileNumber} onChangeText={setMobileNumber} keyboardType="phone-pad" />

          <InputField emoji="👤" label="Full Name" placeholder="Enter full name" value={fullName} onChangeText={setFullName} />
          <InputField emoji="📧" label="Email (optional)" placeholder="Enter email address" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <InputField emoji="🎂" label="Date of Birth" placeholder="DD/MM/YYYY" value={dob} onChangeText={setDob} />
          <View style={[styles.dropdownWrapper, genderWrapperStyle]}>
            <Text style={styles.label}>Gender 👥</Text>
            <DropDownPicker
              open={genderOpen}
              value={genderValue}
              items={genderItems}
              setOpen={setGenderOpen}
              setValue={setGenderValue}
              setItems={setGenderItems}
              placeholder="Select Gender"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              listMode="MODAL" // render dropdown in a modal to avoid VirtualizedList inside ScrollView warning
              modalTitle="Select Gender"
            />
          </View>

          <InputField emoji="📍" label="Current Address" placeholder="Enter current address" value={address} onChangeText={setAddress} />
          <InputField emoji="🏠" label="Permanent Address" placeholder="Enter permanent address" value={permanentAddress} onChangeText={setPermanentAddress} />
          <View style={[styles.dropdownWrapper, skillsWrapperStyle]}>
            <Text style={styles.label}>Skills / Category 🛠️</Text>
            <DropDownPicker
              multiple
              min={0}
              max={5}
              open={skillsOpen}
              value={skillsValue}
              items={skillsItems}
              setOpen={setSkillsOpen}
              setValue={setSkillsValue}
              setItems={setSkillsItems}
              placeholder="Select Skills"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              listMode="MODAL" // render dropdown in a modal to avoid VirtualizedList inside ScrollView warning
              modalTitle="Select Skills"
            />
          </View>

          <PasswordField
            label="Password 🔑"
            value={password}
            onChangeText={handlePasswordChange}
            show={showPassword}
            setShow={setShowPassword}
            strength={strength}
            animatedStrength={animatedStrength}
            getStrengthColor={getStrengthColor}
            getStrengthLabel={getStrengthLabel}
          />
          <PasswordField
            label="Confirm Password 🔒"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            show={showConfirm}
            setShow={setShowConfirm}
            confirm
          />

          <UploadField label="Upload Profile Photo 🖼️" image={profilePhoto} onPress={() => pickImage(setProfilePhoto)} />
          <UploadField label="Upload ID Proof 🆔" image={idProof} onPress={() => pickImage(setIdProof)} />
          <UploadField label="Upload Aadhar 🪪" image={aadhar} onPress={() => pickImage(setAadhar)} />

          <TouchableOpacity style={styles.registerButton} onPress={handlePreview}>
            <Text style={styles.registerText}>Preview & Register ✅</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      {/* Preview Modal */}
      <Modal visible={previewModal} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <ScrollView>
              <Text style={styles.modalTitle}>Please Confirm Your Details ✨</Text>
              <Text style={styles.modalLabel}>📱 Mobile: {mobileNumber}</Text>
              <Text style={styles.modalLabel}>👤 Name: {fullName}</Text>
              {email ? <Text style={styles.modalLabel}>📧 Email: {email}</Text> : null}
              <Text style={styles.modalLabel}>🎂 DOB: {dob}</Text>
              <Text style={styles.modalLabel}>👥 Gender: {genderValue}</Text>
              <Text style={styles.modalLabel}>📍 Address: {address}</Text>
              <Text style={styles.modalLabel}>🏠 Permanent Address: {permanentAddress}</Text>
              <Text style={styles.modalLabel}>💼 Experience: {experience} yrs</Text>
              <Text style={styles.modalLabel}>🛠️ Skills: {skillsValue.join(', ')}</Text>
              <Text style={styles.modalLabel}>🖼️ Profile Photo:</Text>
              {profilePhoto && <Image source={{ uri: profilePhoto }} style={styles.previewImage} />}
              <Text style={styles.modalLabel}>🆔 ID Proof:</Text>
              {idProof && <Image source={{ uri: idProof }} style={styles.previewImage} />}
              <Text style={styles.modalLabel}>🪪 Aadhar:</Text>
              {aadhar && <Image source={{ uri: aadhar }} style={styles.previewImage} />}

              <TouchableOpacity style={[styles.registerButton, styles.registerButtonMargin]} onPress={handleRegister}>
                <Text style={styles.registerText}>Confirm & Submit ✅</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.cancelButton]} onPress={() => setPreviewModal(false)}>
                <Text style={styles.cancelText}>Cancel ❌</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// Simple InputField component definition
const InputField = ({
  emoji,
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
}) => (
  <View style={styles.marginBottom16}>
    <Text style={styles.label}>{emoji} {label}</Text>
    <View style={styles.inputWrapper}>
      <Text style={styles.emoji}>{emoji}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholderTextColor="#888"
      />
    </View>
  </View>
);

// PasswordField component definition
const PasswordField = ({
  label,
  value,
  onChangeText,
  show,
  setShow,
  strength,
  animatedStrength,
  getStrengthColor,
  getStrengthLabel,
  confirm = false,
}) => (
  <View style={styles.marginBottom16}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputWrapper}>
      <TextInput
        style={styles.input}
        placeholder={confirm ? "Confirm password" : "Enter password"}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={!show}
        placeholderTextColor="#888"
      />
      <TouchableOpacity onPress={() => setShow(!show)}>
        <Text style={styles.eyeEmoji}>{show ? "👁️" : "🙈"}</Text>
      </TouchableOpacity>
    </View>
    {!confirm && (
      <View style={styles.strengthWrapper}>
        <Animated.View
          style={[
            styles.strengthBar,
            {
              width: animatedStrength.interpolate({
                inputRange: [0, 1],
                outputRange: ["33%", "100%"],
              }),
              backgroundColor: getStrengthColor(),
            },
          ]}
        />
        <Text style={styles.strengthLabel}>{getStrengthLabel()}</Text>
      </View>
    )}
  </View>
);

 // UploadField component definition
 const UploadField = ({ label, image, onPress }) => (
   <View style={styles.marginBottom16}>
     <Text style={styles.label}>{label}</Text>
     <TouchableOpacity
       style={[styles.inputWrapper, styles.centerRow]}
       onPress={onPress}
     >
       <Icon name="upload" size={24} color="#00796b" style={styles.iconRight} />
       <Text style={styles.uploadText}>
         {image ? "Change Image" : "Upload Image"}
       </Text>
     </TouchableOpacity>
     {image && (
       <Image
         source={{ uri: image }}
         style={styles.previewImage}
       />
     )}
   </View>
 );

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f7' },
  emoji: { fontSize: 20, marginRight: 8 },
  header: {
    height: 70,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    elevation: 4,
  },
  backButton: { position: 'absolute', left: 20, top: 20 },
  backEmoji: { fontSize: 28, color: '#00796b' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#004d40' },
  scrollContainer: { flexGrow: 1, padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 7 },
    elevation: 8,
  },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 6 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 12, backgroundColor: '#fafafa', marginTop: 8 },
  input: { flex: 1, fontSize: 16, color: '#222' },
  eyeEmoji: { fontSize: 24, marginLeft: 10 },
  centerRow: { justifyContent: 'center', alignItems: 'center', flexDirection: 'row' },
  bigButton: { paddingVertical: 16, borderRadius: 18, backgroundColor: '#00796b', justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  previewImage: { width: 120, height: 120, borderRadius: 12, marginTop: 10, alignSelf: 'center' },
  registerButton: {
    marginTop: 30,
    paddingVertical: 18,
    borderRadius: 20,
    backgroundColor: '#004d40',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#004d40',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  registerButtonMargin: {
    marginTop: 20,
  },
  registerText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  cancelButton: { marginTop: 12, paddingVertical: 14, borderRadius: 20, backgroundColor: '#b71c1c', justifyContent: 'center', alignItems: 'center' },
  cancelText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  dropdown: { borderColor: '#ccc', borderRadius: 12, marginTop: 6, backgroundColor: '#fafafa' },
  dropdownContainer: { borderColor: '#ccc', borderRadius: 12, backgroundColor: '#fff' },
  dropdownWrapper: { marginBottom: 12 }, // wrapper to control zIndex/elevation when dropdown opens
  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { width: '90%', backgroundColor: '#fff', borderRadius: 20, padding: 20, maxHeight: '80%' },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#004d40', marginBottom: 15 },
  modalLabel: { fontSize: 16, color: '#333', marginTop: 10 },
  // Strength indicator styles
  strengthWrapper: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  strengthBar: { height: 8, borderRadius: 6, width: '33%', overflow: 'hidden', marginRight: 10 },
  strengthLabel: { fontSize: 14, color: '#555', fontWeight: '600' },
  marginBottom16: { marginBottom: 16 },
  iconRight: { marginRight: 8 },
  uploadText: { color: '#00796b', fontWeight: '600', fontSize: 16 },
});
// ...existing code...