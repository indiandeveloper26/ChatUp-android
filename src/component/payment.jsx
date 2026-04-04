import { useRoute, useNavigation } from '@react-navigation/native';
import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Dimensions,
  SafeAreaView,
} from 'react-native';

import RazorpayCheckout from 'react-native-razorpay';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatContext } from '../component/contexapi.jsx';
import api from './basaxiosapi.jsx';

const { width } = Dimensions.get('window');

export default function TestPaymentScreen() {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { updatePremium } = useContext(ChatContext);
  let router = useRoute();
  let { myUsername } = router.params;

  // --- LOGIC SECTION (Wahi hai jo aapne diya tha) ---
  const payNow = async () => {
    try {
      setLoading(true);
      const res = await api.post("/pyment/order", { amount: 5551 });
      const order = res.data;
      const options = {
        description: "Premium Membership",
        currency: "INR",
        key: "rzp_test_RqlfH5s7HXQ2nY",
        amount: order.amount,
        order_id: order.id,
        name: "CodeFlux Premium",
        method: { upi: true, card: true, netbanking: true, wallet: true },
        prefill: { email: "test@example.com", contact: "6392831776", name: myUsername },
        notes: { username: myUsername },
        theme: { color: "#6C63FF" },
      };

      RazorpayCheckout.open(options).then(async paymentData => {
        const verify = await api.post("/pyment/verify", {
          razorpay_order_id: paymentData.razorpay_order_id,
          razorpay_payment_id: paymentData.razorpay_payment_id,
          razorpay_signature: paymentData.razorpay_signature,
          username: myUsername
        });
        const data = verify.data;
        await AsyncStorage.setItem("isPremium", "true");
        await AsyncStorage.setItem("premiumExpiry", data.premiumUntil.toString());
        updatePremium(true, data.premiumUntil);
        Alert.alert("🎉 Premium Activated!", `Valid till: ${data.premiumUntil}`);
        navigation.reset({ index: 0, routes: [{ name: "ChatList" }] });
      }).catch(err => {
        Alert.alert("❌ Payment Cancelled", "User cancelled payment");
      });
    } catch (err) {
      Alert.alert("Error", "Unable to start payment");
    } finally {
      setLoading(false);
    }
  };

  // --- UI SECTION (New Premium Design) ---
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0F0C29', '#302B63', '#24243E']} style={styles.background}>

        {/* Top Header Section */}
        <View style={styles.headerArea}>
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO ACCESS</Text>
          </View>
          <Text style={styles.mainTitle}>Upgrade Your Experience</Text>
          <Text style={styles.subTitle}>Join {myUsername} in the elite circle</Text>
        </View>

        {/* Pricing Card */}
        <View style={styles.glassCard}>
          <Text style={styles.offerText}>SPECIAL INTRODUCTORY OFFER</Text>

          <View style={styles.priceRow}>
            <Text style={styles.currencySymbol}>₹</Text>
            <Text style={styles.priceText}>25</Text>
            <Text style={styles.validityText}>/month</Text>
          </View>

          <View style={styles.divider} />

          {/* Feature List */}
          <View style={styles.featureList}>
            <FeatureItem icon="📞" text="Unlimited Audio & Video Calls" />
            <FeatureItem icon="📹" text="HD Media & Video Sharing" />
            <FeatureItem icon="⚡" text="2x Faster AI Responses" />
            <FeatureItem icon="🛡️" text="Ad-Free Experience" />
          </View>

          <TouchableOpacity
            style={styles.payButtonContainer}
            onPress={payNow}
            disabled={loading}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#6C63FF', '#3F37C9']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.payButton}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.payButtonText}>ACTIVATE PRO NOW</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.secureText}>🔒 Secure payment via Razorpay</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Not now, maybe later</Text>
        </TouchableOpacity>

      </LinearGradient>
    </SafeAreaView>
  );
}

const FeatureItem = ({ icon, text }) => (
  <View style={styles.fRow}>
    <View style={styles.fIconContainer}><Text style={{ fontSize: 16 }}>{icon}</Text></View>
    <Text style={styles.fText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, alignItems: 'center', paddingHorizontal: 20 },
  headerArea: { marginTop: 60, alignItems: 'center', marginBottom: 30 },
  proBadge: {
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#6C63FF',
    marginBottom: 15
  },
  proBadgeText: { color: '#6C63FF', fontWeight: '800', fontSize: 12, letterSpacing: 1 },
  mainTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  subTitle: { fontSize: 14, color: '#aaa', marginTop: 8 },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 30,
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    elevation: 20,
  },
  offerText: { color: '#00F2FE', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, marginBottom: 10 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  currencySymbol: { color: '#fff', fontSize: 24, fontWeight: '600', marginRight: 4 },
  priceText: { color: '#fff', fontSize: 58, fontWeight: '800' },
  validityText: { color: '#888', fontSize: 16, marginLeft: 8, marginTop: 20 },
  divider: { width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 20 },
  featureList: { width: '100%', marginBottom: 25 },
  fRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  fIconContainer: { width: 35, height: 35, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  fText: { color: '#ddd', fontSize: 15, fontWeight: '500' },
  payButtonContainer: { width: '100%', height: 58, borderRadius: 18, overflow: 'hidden', marginTop: 10 },
  payButton: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  payButtonText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  secureText: { color: '#555', fontSize: 11, marginTop: 15 },
  backBtn: { marginTop: 25 },
  backBtnText: { color: '#777', fontSize: 14, textDecorationLine: 'underline' }
});