// ProfileVerificationScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const ProfileVerificationScreen = ({ navigation }) => {
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [status, setStatus] = useState("Not Verified"); // Could be: Pending, Verified, Rejected

  // Dummy file selection (replace with API later)
  const pickDocument = (type) => {
    if (type === "aadhaar") {
      setAadhaarFile({ name: "AadhaarCard_Demo.pdf" });
    } else if (type === "pan") {
      setPanFile({ name: "PANCard_Demo.pdf" });
    }
  };

  const handleSubmitVerification = () => {
    if (!aadhaarFile && !panFile) {
      Alert.alert("⚠️ Missing Documents", "Please upload at least one document.");
      return;
    }

    Alert.alert(
      "✅ Submitted",
      "Your documents have been submitted for verification.",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
    setStatus("Pending");
  };

  const getStatusStyle = () => {
    switch (status) {
      case "Verified":
        return { backgroundColor: "#4CAF50" };
      case "Pending":
        return { backgroundColor: "#FFA726" };
      default:
        return { backgroundColor: "#E53935" };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("SettingsScreen")}
        >
          <Text style={styles.backText}>⬅️ Back</Text>
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>🛂 Profile Verification</Text>
        <Text style={styles.subtitle}>
          Upload your government ID proofs to get verified. This helps us ensure
          trust & safety for all users.
        </Text>

        {/* Status */}
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>
          <View style={[styles.statusBadge, getStatusStyle()]}>
            <Text style={styles.statusBadgeText}>{status}</Text>
          </View>
        </View>

        {/* Aadhaar Upload */}
        <View style={styles.card}>
          <Text style={styles.docLabel}>📄 Aadhaar / ID Proof</Text>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => pickDocument("aadhaar")}
          >
            <Text style={styles.uploadText}>
              {aadhaarFile ? "✅ File Selected" : "Choose File"}
            </Text>
          </TouchableOpacity>
          {aadhaarFile && <Text style={styles.fileName}>{aadhaarFile.name}</Text>}
        </View>

        {/* PAN Upload */}
        <View style={styles.card}>
          <Text style={styles.docLabel}>💳 PAN / Secondary ID</Text>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => pickDocument("pan")}
          >
            <Text style={styles.uploadText}>
              {panFile ? "✅ File Selected" : "Choose File"}
            </Text>
          </TouchableOpacity>
          {panFile && <Text style={styles.fileName}>{panFile.name}</Text>}
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmitVerification}>
          <LinearGradient colors={["#1e3c72", "#2a5298"]} style={styles.gradient}>
            <Text style={styles.buttonText}>📤 Submit for Verification</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileVerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scroll: {
    padding: 20,
    alignItems: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  backText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "600",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#1e3c72",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  statusBadgeText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  docLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  uploadButton: {
    backgroundColor: "#eef2f7",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d0d7de",
  },
  uploadText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  fileName: {
    marginTop: 6,
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
  submitButton: {
    marginTop: 25,
    borderRadius: 12,
    width: "100%",
    overflow: "hidden",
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
