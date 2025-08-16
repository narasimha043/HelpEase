import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Alert,
  Linking,
} from "react-native";

const LOGOS = {
  paypal: require("../../../assets/logos/n1.png"),
  gpay: require("../../../assets/logos/n2.png"),
  phonepe: require("../../../assets/logos/n3.png"),
  paytm: require("../../../assets/logos/n4.png"),
  worker: require("../../../assets/logos/Simha.png"),
};

const PAYMENT_METHODS = [
  { id: "paypal", label: "PayPal", color: "#003087", logo: LOGOS.paypal, url: "paypal://" },
  { id: "gpay", label: "GPay", color: "#4285F4", logo: LOGOS.gpay, url: "tez://upi" },
  { id: "phonepe", label: "PhonePe", color: "#5B2BEA", logo: LOGOS.phonepe, url: "phonepe://" },
  { id: "paytm", label: "Paytm", color: "#0BA5E0", logo: LOGOS.paytm, url: "paytmmp://pay" },
];

export default function PaymentScreen({ navigation, route }) {
  const booking = route?.params?.booking ?? {
    workerName: "Priya S.",
    role: "Full-time Maid",
    date: "21 Aug",
    duration: "5 hours",
    total: 2500,
    serviceFee: 2000,
    tax: 300,
    discount: 100,
    photo: LOGOS.worker,
  };

  const [selectedMethod, setSelectedMethod] = useState("phonepe");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loading, setLoading] = useState(false);

  const serviceFee = booking.serviceFee ?? 0;
  const tax = booking.tax ?? 0;
  const discount = appliedCoupon?.amount ?? booking.discount ?? 0;
  const total = Math.max(0, serviceFee + tax - discount);

  const formatCardNumber = (num) =>
    num.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
  const onChangeCardNumber = (text) => setCardNumber(formatCardNumber(text));

  const onChangeExpiry = (text) => {
    let digits = text.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) digits = digits.slice(0, 2) + "/" + digits.slice(2);
    setExpiry(digits);
  };

  const applyCoupon = () => {
    if (!coupon.trim()) return Alert.alert("Coupon", "Enter coupon code.");
    if (coupon.trim().toUpperCase() === "SAVE100") {
      setAppliedCoupon({ code: "SAVE100", amount: 100 });
      Alert.alert("Coupon Applied", "₹100 discount applied!");
    } else {
      setAppliedCoupon(null);
      Alert.alert("Invalid Coupon", "Coupon code is not valid.");
    }
  };

  const validateCard = () => {
    if (selectedMethod === "card") {
      const cleanCardNumber = cardNumber.replace(/\s/g, "");
      if (!/^\d{12,19}$/.test(cleanCardNumber))
        return Alert.alert("Invalid Card", "Enter a valid card number.");
      if (!/^\d{2}\/\d{2}$/.test(expiry))
        return Alert.alert("Invalid Expiry", "Enter expiry in MM/YY format.");
      if (!/^\d{3,4}$/.test(cvv))
        return Alert.alert("Invalid CVV", "Enter 3 or 4 digit CVV.");
      if (!cardName.trim())
        return Alert.alert("Invalid Name", "Enter cardholder name.");
    }
    return true;
  };

  const onPayNow = async () => {
    if (!validateCard()) return;
    setLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 1000));

      // ✅ Navigate to BookingConfirmationScreen
      navigation.reset({
        index: 0,
        routes: [{ name: "BookingConfirmationScreen", params: { booking } }],
      });
    } catch (err) {
      Alert.alert("Payment Failed", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleExternalPayment = (methodId) => {
    const selected = PAYMENT_METHODS.find((m) => m.id === methodId);
    if (selected?.url) {
      Linking.canOpenURL(selected.url)
        .then((supported) => {
          if (supported) {
            Linking.openURL(selected.url);
          } else {
            Alert.alert(
              "App not installed",
              `Please install ${selected.label} app to proceed.`
            );
          }
        })
        .catch(() => Alert.alert("Error", "Could not open app."));
    }
  };

  const renderPaymentButton = (method) => {
    const isSelected = selectedMethod === method.id;
    return (
      <TouchableOpacity
        key={method.id}
        style={[
          styles.methodButton,
          isSelected && { ...styles.methodButtonSelected, borderColor: method.color },
        ]}
        activeOpacity={0.85}
        onPress={() => {
          setSelectedMethod(method.id);
          handleExternalPayment(method.id);
        }}
      >
        <Image source={method.logo} style={styles.methodLogo} />
        <Text style={styles.methodText}>{method.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.heading}>        Complete Your Payment             </Text>
 
      {/* Booking Card */}
      <View style={styles.bookingCard}>
        <View style={styles.cardRow}>
          <Image source={booking.photo} style={styles.workerPhoto} />
          <View style={styles.cardTextContainer}>
            <Text style={styles.workerName}>{booking.workerName}</Text>
            <Text style={styles.workerRole}>{booking.role}</Text>
          </View>
          <Text style={styles.totalAmount}>₹ {booking.total}</Text>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.cardFooterText}>{booking.date}</Text>
          <Text style={styles.cardFooterText}>|</Text>
          <Text style={styles.cardFooterText}>{booking.duration}</Text>
        </View>
      </View>

      {/* Payment Methods */}
      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.methodsRow}>{PAYMENT_METHODS.map(renderPaymentButton)}</View>

      {/* Card Inputs */}
      <Text style={styles.sectionTitle}>Card Details</Text>
      <View style={styles.cardInputBox}>
        <TextInput
          placeholder="Card Number"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          value={cardNumber}
          onChangeText={onChangeCardNumber}
          style={styles.cardInput}
          maxLength={19}
        />
        <View style={styles.rowInputs}>
          <TextInput
            placeholder="MM/YY"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={expiry}
            onChangeText={onChangeExpiry}
            style={styles.smallInput}
            maxLength={5}
          />
          <TextInput
            placeholder="CVV"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={cvv}
            onChangeText={setCvv}
            style={styles.smallInput}
            secureTextEntry
            maxLength={4}
          />
          <TextInput
            placeholder="Cardholder Name"
            placeholderTextColor="#aaa"
            value={cardName}
            onChangeText={setCardName}
            style={[styles.smallInput, styles.nameInput]}
          />
        </View>
      </View>

      {/* Coupon */}
      <View style={styles.couponRow}>
        <TextInput
          placeholder="Coupon code"
          placeholderTextColor="#aaa"
          value={coupon}
          onChangeText={setCoupon}
          style={styles.couponInput}
        />
        <TouchableOpacity style={styles.applyBtn} onPress={applyCoupon}>
          <Text style={styles.applyBtnText}>Apply</Text>
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}> Service Fee </Text>
          <Text style={styles.summaryValue}>₹ {serviceFee}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}> Tax </Text>
          <Text style={styles.summaryValue}> ₹  {tax} </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryDiscount}> Discount </Text>
          <Text style={styles.summaryDiscount}> - ₹ {discount} </Text>
        </View>
        <View style={styles.summaryRowTotal}>
          <Text style={styles.summaryLabelTotal}> Total </Text>
          <Text style={styles.summaryValueTotal}> ₹ {total} </Text>
        </View>
      </View>

      {/* Pay Button */}
      <TouchableOpacity
        style={styles.payButton}
        onPress={onPayNow}
        activeOpacity={0.85}
        disabled={loading}
      >
        <Text style={styles.payButtonText}>
          {loading ? "Processing..." : `Pay Now — ₹ ${total}`}
        </Text>
      </TouchableOpacity>

      {/* Security Info */}
      <View style={styles.security}>
        <Text style={styles.securityText}> 🔒 Your payment is 100% secure and encrypted </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa" },
  scrollContent: { paddingBottom: 40 },
  heading: { fontSize: 24, fontWeight: "700", marginHorizontal: 20, marginTop: 20, color: "#1a1a1a" },
  bookingCard: { marginHorizontal: 20, backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 20, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  cardRow: { flexDirection: "row", alignItems: "center" },
  cardTextContainer: { flex: 1, marginLeft: 12 },
  workerPhoto: { width: 60, height: 60, borderRadius: 30 },
  workerName: { fontSize: 17, fontWeight: "700", color: "#111" },
  workerRole: { fontSize: 13, color: "#888", marginTop: 3 },
  totalAmount: { fontSize: 18, fontWeight: "700", color: "#1a1a1a" },
  cardFooter: { marginTop: 14, borderTopWidth: 1, borderTopColor: "#f0f0f0", paddingTop: 10, flexDirection: "row" },
  cardFooterText: { color: "#888", marginRight: 6 },
  sectionTitle: { marginHorizontal: 20, marginTop: 25, fontSize: 16, fontWeight: "700", color: "#1a1a1a" },
  methodsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginHorizontal: 20, marginTop: 12 },
  methodButton: { width: "48%", backgroundColor: "#fff", borderRadius: 12, paddingVertical: 14, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3, marginBottom: 12 },
  methodButtonSelected: { borderWidth: 2 },
  methodLogo: { width: 36, height: 24, marginRight: 10 },
  methodText: { fontSize: 15, fontWeight: "600", color: "#1a1a1a" },
  cardInputBox: { marginHorizontal: 20, backgroundColor: "#fff", borderRadius: 12, padding: 16, marginTop: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  cardInput: { fontSize: 16, paddingVertical: 8, color: "#111", borderBottomWidth: 1, borderBottomColor: "#e0e0e0", marginBottom: 12 },
  rowInputs: { flexDirection: "row", marginTop: 8, alignItems: "center" },
  smallInput: { flex: 1, borderRadius: 10, borderWidth: 1, borderColor: "#e0e0e0", padding: 10, fontSize: 14, backgroundColor: "#fafafa", marginRight: 8 },
  nameInput: { flex: 2 },
  couponRow: { flexDirection: "row", marginHorizontal: 20, marginTop: 18, alignItems: "center" },
  couponInput: { flex: 1, borderRadius: 10, borderWidth: 1, borderColor: "#e0e0e0", padding: 12, fontSize: 14, marginRight: 12, backgroundColor: "#fafafa" },
  applyBtn: { backgroundColor: "#3b82f6", paddingVertical: 12, paddingHorizontal: 18, borderRadius: 10 },
  applyBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  summary: { marginHorizontal: 20, marginTop: 24, paddingVertical: 14, borderTopWidth: 1, borderColor: "#f0f0f0" },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  summaryDiscount: { color: "#c0392b", fontWeight: "600" },
  summaryRowTotal: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, marginTop: 8 },
  summaryLabel: { color: "#555" },
  summaryValue: { color: "#111", fontWeight: "600" },
  summaryLabelTotal: { fontSize: 16, fontWeight: "700", color: "#111" },
  summaryValueTotal: { fontSize: 18, fontWeight: "700", color: "#111" },
  payButton: { backgroundColor: "#3b82f6", borderRadius: 14, paddingVertical: 16, alignItems: "center", justifyContent: "center", marginHorizontal: 20, marginTop: 28 },
  payButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  security: { marginTop: 20, alignItems: "center" },
  securityText: { color: "#888", fontSize: 14 },
});
