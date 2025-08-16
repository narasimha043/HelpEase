/* eslint-disable react-native/no-inline-styles */
// WorkerChangeMobileScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Image,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const WorkerChangeMobileScreen = ({ navigation }) => {
  const [oldMobile, setOldMobile] = useState("");
  const [newMobile, setNewMobile] = useState("");
  const [confirmMobile, setConfirmMobile] = useState("");

  const validateMobile = (num) => /^[0-9]{10}$/.test(num);

  const handleChangeMobile = () => {
    if (!validateMobile(oldMobile)) {
      Alert.alert("📛 Invalid", "Enter a valid 10-digit old mobile number.");
      return;
    }
    if (!validateMobile(newMobile)) {
      Alert.alert("📛 Invalid", "Enter a valid 10-digit new mobile number.");
      return;
    }
    if (newMobile === oldMobile) {
      Alert.alert("⚠️ Error", "New mobile number cannot be same as old.");
      return;
    }
    if (newMobile !== confirmMobile) {
      Alert.alert("❌ Mismatch", "New mobile numbers do not match.");
      return;
    }

    // 🔗 API Call goes here to update worker's number
    Alert.alert("✅ Success", "Mobile number updated successfully!", [
      { text: "OK", onPress: () => navigation.navigate("SettingsScreen") },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* 🔙 Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("SettingsScreen")}
          >
            <Text style={styles.backText}>⬅️ Back</Text>
          </TouchableOpacity>

          {/* 📌 App Logo */}
          <Image
            source={require("../../../assets/Hlogo.png")} // your logo path
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.title}>📱 Change Mobile Number</Text>

          {/* Inputs with labels */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>📞 Old Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter old mobile number"
              keyboardType="numeric"
              maxLength={10}
              value={oldMobile}
              onChangeText={setOldMobile}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>✨ New Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter new mobile number"
              keyboardType="numeric"
              maxLength={10}
              value={newMobile}
              onChangeText={setNewMobile}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>🔄 Confirm New Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Re-enter new mobile number"
              keyboardType="numeric"
              maxLength={10}
              value={confirmMobile}
              onChangeText={setConfirmMobile}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.button} onPress={handleChangeMobile}>
            <LinearGradient
              colors={["#1e3c72", "#2a5298"]}
              style={styles.gradient}
            >
              <Text style={styles.buttonText}>✅ Update Mobile Number</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default WorkerChangeMobileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    padding: 20,
    alignItems: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  backText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "600",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
    textAlign: "center",
  },
  inputWrapper: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    color: "#444",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    overflow: "hidden",
    width: "100%",
  },
  gradient: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});
