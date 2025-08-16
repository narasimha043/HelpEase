// BookingCancellationScreen.js
import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  View,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function BookingCancellationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const booking = route.params?.booking || {};

  const [reason, setReason] = useState("");
  const [refundRequested, setRefundRequested] = useState(false);

  const presetReasons = [
    "Worker delayed",
    "Change of plans",
    "Found alternative service",
    "Booked by mistake",
    "Other",
  ];

  const handleCancelBooking = () => {
    if (!reason.trim()) {
      Alert.alert(
        "Reason Required",
        "Please select or enter a cancellation reason before proceeding."
      );
      return;
    }

    navigation.replace("BookingCancelledScreen", {
      bookingId: booking.id,
      reason,
      refundRequested,
      worker: booking.worker,
      cancelledAt: new Date().toISOString(),
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Cancel Booking</Text>
        <Text style={styles.subTitle}>
          Your feedback helps us improve our service. Please tell us why you’re
          cancelling.
        </Text>
      </View>

      {/* Preset Reasons */}
      <View style={styles.section}>
        {presetReasons.map((item, index) => {
          const isSelected = reason === item;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.reasonButton,
                isSelected && styles.reasonButtonSelected,
              ]}
              onPress={() => setReason(item)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.reasonText,
                  isSelected && styles.reasonTextSelected,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Custom Reason Input */}
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          placeholder="Enter your own reason"
          placeholderTextColor="#999"
          value={reason}
          onChangeText={setReason}
          multiline
          numberOfLines={3}
        />
      </View>

      {/* Refund Option */}
      <TouchableOpacity
        style={[
          styles.refundButton,
          refundRequested && styles.refundButtonSelected,
        ]}
        onPress={() => setRefundRequested(!refundRequested)}
        activeOpacity={0.85}
      >
        <Text
          style={[
            styles.refundText,
            refundRequested && styles.refundTextSelected,
          ]}
        >
          {refundRequested ? "✅ Refund Requested" : "⬜ Request Refund"}
        </Text>
      </TouchableOpacity>

      {/* Cancel Booking Button */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={handleCancelBooking}
        activeOpacity={0.9}
      >
        <Text style={styles.cancelButtonText}>Confirm Cancellation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 22,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 6,
    color: "#1A1A1A",
  },
  subTitle: {
    fontSize: 15,
    color: "#666",
    lineHeight: 20,
  },
  section: {
    marginBottom: 20,
  },
  reasonButton: {
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: "#F9F9F9",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  reasonButtonSelected: {
    backgroundColor: "#FF3B30",
    borderColor: "#FF3B30",
  },
  reasonText: {
    fontSize: 16,
    color: "#333",
  },
  reasonTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: "#333",
    backgroundColor: "#FAFAFA",
    textAlignVertical: "top",
  },
  refundButton: {
    paddingVertical: 14,
    paddingHorizontal: 15,
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  refundButtonSelected: {
    backgroundColor: "#FFE6E4",
    borderColor: "#FF3B30",
  },
  refundText: {
    fontSize: 16,
    color: "#333",
  },
  refundTextSelected: {
    color: "#C91C1C",
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "#FF3B30",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4.65,
    elevation: 4,
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
