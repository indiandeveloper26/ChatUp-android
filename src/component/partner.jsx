import { useRoute, useNavigation } from '@react-navigation/native';
import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatContext } from '../component/contexapi.jsx'; // Apna context

export default function Partner() {
  const [loading, setLoading] = useState(false);

  const route = useRoute();
  const navigation = useNavigation();

  const username = route?.params?.username || ''; // Payment karne wala
  const chattingWith = route?.params?.partner || ''; // Jisse chat kar raha hai

  const { updatePremium } = useContext(ChatContext);


  useEffect(() => {
Alert.alert(JSON.stringify(chattingWith))
  }, [])
  

  const payNow = async () => {
    setLoading(true);

    try {
      // ✅ Order Create karo
      const res = await fetch('http://172.26.98.92:4000/pyment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 1 }), // Rs 10
      });

      const order = await res.json();
      console.log('Order:', order);

      // ✅ Razorpay Options
      const options = {
        description: `Unlock Premium For  ${chattingWith}`,
        image: 'https://yourapp.com/logo.png',
        currency: 'INR',
        key: 'rzp_live_oAJE17BlSQtzuY',
        amount: order.amount,
        order_id: order.id,
        name: 'Unlock Premium',
        prefill: {
          email: 'test@example.com',
          contact: '9999999999',
          name: username,
        },
        theme: { color: '#FF6F61' },
      };

      // ✅ Razorpay Open karo
      RazorpayCheckout.open(options)
        .then(async paymentData => {
          console.log('Payment Success:', paymentData);

          // ✅ Verify karo & Both users ko Premium do
          const verify = await fetch('http://172.26.98.92:4000/pyment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: paymentData.razorpay_order_id,
              razorpay_payment_id: paymentData.razorpay_payment_id,
              razorpay_signature: paymentData.razorpay_signature,
              username: chattingWith, // Buyer
              targetUser: chattingWith, // Gift
            }),
          });

          const data = await verify.json();
          console.log(data);

          // ✅ Local Premium Save
          await AsyncStorage.setItem('isPremium', 'true');
          await AsyncStorage.setItem('premiumExpiry', data.premiumUntil);
          updatePremium(true);

          Alert.alert(
            '🎉 Premium Unlocked!',
            `You & ${chattingWith} both are Premium till ${data.premiumUntil}.\n\nAds OFF. Unlimited Chat!`
          );

          navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });

        })
        .catch(error => {
          console.log('Payment Failed:', error);
          Alert.alert('❌ Payment Cancelled', error.description || 'User cancelled');
        });
    } catch (err) {
      console.log(err);
      Alert.alert('❌ Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.offerTag}>✨ Exclusive Partner Premium</Text>

        <Text style={styles.title}>Gift Premium To {chattingWith}</Text>

        <Text style={styles.subtitle}>
          By paying ₹10 only, you unlock <Text style={{ fontWeight: 'bold' }}>NO Ads</Text> &
          <Text style={{ fontWeight: 'bold' }}> Unlimited Premium Access</Text> for
          both you and <Text style={{ fontWeight: 'bold' }}>{chattingWith}</Text> for 1 month.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={payNow}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Unlock For Both ₹10</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.username}>You: {username}</Text>
        <Text style={styles.username}>Partner: {chattingWith}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '85%',
    elevation: 6,
  },
  offerTag: {
    backgroundColor: '#FF6F61',
    color: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    fontSize: 13,
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10, color: '#333' },
  subtitle: {
    fontSize: 15,
    color: '#555',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#FF6F61',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 50,
    marginBottom: 15,
  },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  username: { fontSize: 13, color: '#999' },
});
