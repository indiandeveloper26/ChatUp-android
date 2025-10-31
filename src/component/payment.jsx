// // // import { useRoute } from '@react-navigation/native';
// // // import React, { useEffect, useState } from 'react';
// // // import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
// // // import RazorpayCheckout from 'react-native-razorpay';

// // // export default function PaymentScreen() {
// // //   const [loading, setLoading] = useState(false);

// // // const route = useRoute();
// // // const username = route?.params?.username || '';



// // // //   useEffect(() => {
// // // // Alert.alert(JSON.stringify(username))
// // // //   }, [])


// // //   const payNow = async () => {
// // //     setLoading(true);

// // //     try {
// // //       // ✅ Backend से Order create करो
// // //       const res = await fetch('http://172.26.98.92:4000/pyment/order', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ amount: 5 }), // Rs 500
// // //       });

// // //       const order = await res.json();
// // //       console.log('Order:', order);

// // //       // ✅ Razorpay Options
// // //       const options = {
// // //         description: 'Demo Payment',
// // //         image: 'https://yourapp.com/logo.png',
// // //         currency: 'INR',
// // //         key: 'rzp_test_6uJbkhUuEgNohr', // Razorpay Dashboard से
// // //         amount: order.amount, // paise में
// // //         order_id: order.id,
// // //         name: 'My App',
// // //         prefill: {
// // //           email: 'test@example.com',
// // //           contact: '9569415328',
// // //           name: 'sahilindia'
// // //         },
// // //         theme: { color: '#53a20e' },
// // //       };

// // //       RazorpayCheckout.open(options)
// // //         .then((paymentData) => {
// // //           // ✅ Payment success — server को verify request भेजो
// // //           console.log('Payment Success:', paymentData);

// // //           fetch('http://172.26.98.92:4000/pyment/verify', {
// // //             method: 'POST',
// // //             headers: { 'Content-Type': 'application/json' },
// // //             body: JSON.stringify({
// // //               razorpay_order_id: paymentData.razorpay_order_id,
// // //               razorpay_payment_id: paymentData.razorpay_payment_id,
// // //               razorpay_signature: paymentData.razorpay_signature,
// // //             }),
// // //           })
// // //             .then(res => res.json())
// // //             .then(data => {
// // //               console.log(data);
// // //               Alert.alert('Payment Verified ✅', JSON.stringify(data));
// // //             })
// // //             .catch(err => {
// // //               console.error(err);
// // //               Alert.alert('Verification Failed', 'Something went wrong');
// // //             });

// // //         })
// // //         .catch((error) => {
// // //           console.log('Payment Failed:', error);
// // //           Alert.alert('Payment Failed', `Error: ${error.description}`);
// // //         });

// // //     } catch (err) {
// // //       console.log(err);
// // //       Alert.alert('Error', 'Something went wrong');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <View style={styles.container}>
// // //       <Text style={styles.title}>Razorpay Payment {username}</Text>
// // //       <TouchableOpacity style={styles.button} onPress={payNow} disabled={loading}>
// // //         {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Pay Now</Text>}
// // //       </TouchableOpacity>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // //   title: { fontSize: 24, marginBottom: 30 },
// // //   button: { backgroundColor: '#53a20e', padding: 16, borderRadius: 8 },
// // //   buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
// // // });































// // // import { useRoute } from '@react-navigation/native';
// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   Alert,
// // //   ActivityIndicator,
// // // } from 'react-native';
// // // import RazorpayCheckout from 'react-native-razorpay';
// // // import LinearGradient from 'react-native-linear-gradient'; // ✅ npm i react-native-linear-gradient

// // // export default function PaymentScreen() {
// // //   const [loading, setLoading] = useState(false);

// // //   const route = useRoute();
// // //   const username = route?.params?.username || '';

// // //   const payNow = async () => {
// // //     setLoading(true);

// // //     try {
// // //       const res = await fetch('http://172.26.98.92:4000/pyment/order', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ amount: 5 }), // Rs 500
// // //       });

// // //       const order = await res.json();
// // //       console.log('Order:', order);

// // //       const options = {
// // //         description: 'Demo Payment',
// // //         image: 'https://yourapp.com/logo.png',
// // //         currency: 'INR',
// // //         key: 'rzp_test_6uJbkhUuEgNohr',
// // //         amount: order.amount,
// // //         order_id: order.id,
// // //         name: 'My App',
// // //         prefill: {
// // //           email: 'test@example.com',
// // //           contact: '9569415328',
// // //           name: username,
// // //         },
// // //         theme: { color: '#4facfe' },
// // //       };

// // //       RazorpayCheckout.open(options)
// // //         .then(paymentData => {
// // //           console.log('Payment Success:', paymentData);

// // //           fetch('http://172.26.98.92:4000/pyment/verify', {
// // //             method: 'POST',
// // //             headers: { 'Content-Type': 'application/json' },
// // //             body: JSON.stringify({
// // //               razorpay_order_id: paymentData.razorpay_order_id,
// // //               razorpay_payment_id: paymentData.razorpay_payment_id,
// // //               razorpay_signature: paymentData.razorpay_signature,
// // //               username:username
// // //             }),
// // //           })
// // //             .then(res => res.json())
// // //             .then(data => {
// // //               console.log(data);
// // //               Alert.alert('✅ Payment Verified', JSON.stringify(data));
// // //             })
// // //             .catch(err => {
// // //               console.error(err);
// // //               Alert.alert('❌ Verification Failed', 'Something went wrong');
// // //             });
// // //         })
// // //         .catch(error => {
// // //           console.log('Payment Failed:', error);
// // //           Alert.alert('❌ Payment Failed', `Error: ${error.description}`);
// // //         });
// // //     } catch (err) {
// // //       console.log(err);
// // //       Alert.alert('❌ Error', 'Something went wrong');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <LinearGradient
// // //       colors={['#4facfe', '#00f2fe']}
// // //       style={styles.container}
// // //     >
// // //       <View style={styles.card}>
// // //         <Text style={styles.title}>Hello, {username}</Text>
// // //         <Text style={styles.subtitle}>Complete your payment securely</Text>

// // //         <TouchableOpacity
// // //           style={styles.button}
// // //           onPress={payNow}
// // //           disabled={loading}
// // //         >
// // //           {loading ? (
// // //             <ActivityIndicator color="#fff" />
// // //           ) : (
// // //             <Text style={styles.buttonText}>Pay Now</Text>
// // //           )}
// // //         </TouchableOpacity>
// // //       </View>
// // //     </LinearGradient>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //   },
// // //   card: {
// // //     backgroundColor: '#fff',
// // //     borderRadius: 16,
// // //     padding: 30,
// // //     alignItems: 'center',
// // //     width: '80%',
// // //     elevation: 5,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.2,
// // //     shadowOffset: { width: 0, height: 4 },
// // //     shadowRadius: 8,
// // //   },
// // //   title: {
// // //     fontSize: 24,
// // //     fontWeight: '700',
// // //     marginBottom: 10,
// // //     color: '#333',
// // //   },
// // //   subtitle: {
// // //     fontSize: 16,
// // //     color: '#555',
// // //     marginBottom: 30,
// // //     textAlign: 'center',
// // //   },
// // //   button: {
// // //     backgroundColor: '#4facfe',
// // //     paddingVertical: 14,
// // //     paddingHorizontal: 40,
// // //     borderRadius: 30,
// // //   },
// // //   buttonText: {
// // //     color: '#fff',
// // //     fontSize: 17,
// // //     fontWeight: '700',
// // //   },
// // // });















// // // import { useRoute } from '@react-navigation/native';
// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   Alert,
// // //   ActivityIndicator,
// // // } from 'react-native';
// // // import RazorpayCheckout from 'react-native-razorpay';
// // // import LinearGradient from 'react-native-linear-gradient';

// // // export default function PaymentScreen() {
// // //   const [loading, setLoading] = useState(false);

// // //   const route = useRoute();
// // //   const username = route?.params?.username || '';

// // //   const payNow = async () => {
// // //     setLoading(true);

// // //     try {
// // //       const res = await fetch('http://172.26.98.92:4000/pyment/order', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ amount: 10 }), // ✅ ₹10 only
// // //       });

// // //       const order = await res.json();
// // //       console.log('Order:', order);

// // //       const options = {
// // //         description: 'Premium Membership',
// // //         image: 'https://yourapp.com/logo.png',
// // //         currency: 'INR',
// // //         key: 'rzp_test_6uJbkhUuEgNohr',
// // //         amount: order.amount,
// // //         order_id: order.id,
// // //         name: 'My App Premium',
// // //         prefill: {
// // //           email: 'test@example.com',
// // //           contact: '9999999999',
// // //           name: username,
// // //         },
// // //         theme: { color: '#FF6F61' },
// // //       };

// // //       RazorpayCheckout.open(options)
// // //         .then(paymentData => {
// // //           console.log('Payment Success:', paymentData);

// // //           fetch('http://172.26.98.92:4000/pyment/verify', {
// // //             method: 'POST',
// // //             headers: { 'Content-Type': 'application/json' },
// // //             body: JSON.stringify({
// // //               razorpay_order_id: paymentData.razorpay_order_id,
// // //               razorpay_payment_id: paymentData.razorpay_payment_id,
// // //               razorpay_signature: paymentData.razorpay_signature,
// // //               username: username,
// // //             }),
// // //           })
// // //             .then(res => res.json())
// // //             .then(data => {
// // //               console.log(data);
// // //               Alert.alert('✅ Premium Activated!', `Valid till: ${data.premiumUntil}`);
// // //             })
// // //             .catch(err => {
// // //               console.error(err);
// // //               Alert.alert('❌ Verification Failed', 'Something went wrong');
// // //             });
// // //         })
// // //         .catch(error => {
// // //           console.log('Payment Failed:', error);
// // //           Alert.alert('❌ Payment Cancelled', error.description || 'User cancelled');
// // //         });
// // //     } catch (err) {
// // //       console.log(err);
// // //       Alert.alert('❌ Error', 'Something went wrong');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.container}>
// // //       <View style={styles.card}>
// // //         <Text style={styles.offerTag}>🔥 Limited Offer</Text>
// // //         <Text style={styles.title}>Unlock Premium</Text>
// // //         <Text style={styles.price}>₹10 Only</Text>
// // //         <Text style={styles.subtitle}>
// // //           Enjoy all premium features for 1 month.
// // //         </Text>

// // //         <TouchableOpacity
// // //           style={styles.button}
// // //           onPress={payNow}
// // //           disabled={loading}
// // //         >
// // //           {loading ? (
// // //             <ActivityIndicator color="#fff" />
// // //           ) : (
// // //             <Text style={styles.buttonText}>Pay Now</Text>
// // //           )}
// // //         </TouchableOpacity>

// // //         <Text style={styles.username}>Paying as: {username}</Text>
// // //       </View>
// // //     </LinearGradient>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // //   card: {
// // //     backgroundColor: '#fff',
// // //     borderRadius: 20,
// // //     padding: 30,
// // //     alignItems: 'center',
// // //     width: '85%',
// // //     elevation: 6,
// // //   },
// // //   offerTag: {
// // //     backgroundColor: '#FF6F61',
// // //     color: '#fff',
// // //     paddingVertical: 4,
// // //     paddingHorizontal: 12,
// // //     borderRadius: 20,
// // //     fontWeight: 'bold',
// // //     marginBottom: 12,
// // //     fontSize: 12,
// // //   },
// // //   title: { fontSize: 26, fontWeight: '700', marginBottom: 5, color: '#333' },
// // //   price: {
// // //     fontSize: 28,
// // //     fontWeight: 'bold',
// // //     color: '#DE4313',
// // //     marginBottom: 10,
// // //   },
// // //   subtitle: {
// // //     fontSize: 15,
// // //     color: '#555',
// // //     marginBottom: 25,
// // //     textAlign: 'center',
// // //     lineHeight: 22,
// // //   },
// // //   button: {
// // //     backgroundColor: '#FF6F61',
// // //     paddingVertical: 14,
// // //     paddingHorizontal: 50,
// // //     borderRadius: 50,
// // //     marginBottom: 15,
// // //   },
// // //   buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
// // //   username: { fontSize: 13, color: '#999' },
// // // });





















// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import React, { useState, useContext } from 'react';
// // import {
// //   View,
// //   Text,
// //   TouchableOpacity,
// //   StyleSheet,
// //   Alert,
// //   ActivityIndicator,
// // } from 'react-native';
// // import RazorpayCheckout from 'react-native-razorpay';
// // import LinearGradient from 'react-native-linear-gradient';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { ChatContext } from '../component/contexapi.jsx'; // ✅ Apna context import karo

// // export default function PaymentScreen() {
// //   const [loading, setLoading] = useState(false);

// //   const route = useRoute();
// //   const navigation = useNavigation();
// //   const username = route?.params?.username || '';

// //   const { updatePremium } = useContext(ChatContext); // ✅ Context se updatePremium lo

// //   const payNow = async () => {
// //     setLoading(true);

// //     try {
// //       const res = await fetch('http://172.26.98.92:4000/pyment/order', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ amount: 1 }), // ✅ ₹10 only
// //       });

// //       const order = await res.json();
// //       console.log('Order:', order);

// //       const options = {
// //         description: 'Premium Membership',
// //         image: 'https://yourapp.com/logo.png',
// //         currency: 'INR',
// //         key: 'rzp_live_oAJE17BlSQtzuY',
// //         amount: order.amount,
// //         order_id: order.id,
// //         name: 'My App Premium',
// //         prefill: {
// //           email: 'test@example.com',
// //           contact: '9999999999',
// //           name: username,
// //         },
// //         theme: { color: '#FF6F61' },
// //       };

// //       RazorpayCheckout.open(options)
// //         .then(async paymentData => {
// //           console.log('Payment Success:', paymentData);

// //           const verify = await fetch('http://172.26.98.92:4000/pyment/verify', {
// //             method: 'POST',
// //             headers: { 'Content-Type': 'application/json' },
// //             body: JSON.stringify({
// //               razorpay_order_id: paymentData.razorpay_order_id,
// //               razorpay_payment_id: paymentData.razorpay_payment_id,
// //               razorpay_signature: paymentData.razorpay_signature,
// //               username: username,
// //             }),
// //           });

// //           const data = await verify.json();
// //           console.log(data);

// //           // ✅ Premium state AsyncStorage me bhi save karo
// //           await AsyncStorage.setItem('isPremium', 'true');
// //           await AsyncStorage.setItem('premiumExpiry', data.premiumUntil);

// //           // ✅ Context bhi update karo
// //           updatePremium(true);

// //           Alert.alert('✅ Premium Activated!', `Valid till: ${data.premiumUntil}`);

// //           // ✅ App me wapas bhejo ya refresh karo
// //           navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });

// //         })
// //         .catch(error => {
// //           console.log('Payment Failed:', error);
// //           Alert.alert('❌ Payment Cancelled', error.description || 'User cancelled');
// //         });
// //     } catch (err) {
// //       console.log(err);
// //       Alert.alert('❌ Error', 'Something went wrong');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.container}>
// //       <View style={styles.card}>
// //         <Text style={styles.offerTag}>🔥 Limited Offer</Text>
// //         <Text style={styles.title}>Unlock Premium</Text>
// //         <Text style={styles.price}>₹10 Only</Text>
// //         <Text style={styles.subtitle}>
// //           Enjoy all premium features for 1 month.
// //         </Text>

// //         <TouchableOpacity
// //           style={styles.button}
// //           onPress={payNow}
// //           disabled={loading}
// //         >
// //           {loading ? (
// //             <ActivityIndicator color="#fff" />
// //           ) : (
// //             <Text style={styles.buttonText}>Pay Now</Text>
// //           )}
// //         </TouchableOpacity>

// //         <Text style={styles.username}>Paying as: {username}</Text>
// //       </View>
// //     </LinearGradient>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// //   card: {
// //     backgroundColor: '#fff',
// //     borderRadius: 20,
// //     padding: 30,
// //     alignItems: 'center',
// //     width: '85%',
// //     elevation: 6,
// //   },
// //   offerTag: {
// //     backgroundColor: '#FF6F61',
// //     color: '#fff',
// //     paddingVertical: 4,
// //     paddingHorizontal: 12,
// //     borderRadius: 20,
// //     fontWeight: 'bold',
// //     marginBottom: 12,
// //     fontSize: 12,
// //   },
// //   title: { fontSize: 26, fontWeight: '700', marginBottom: 5, color: '#333' },
// //   price: {
// //     fontSize: 28,
// //     fontWeight: 'bold',
// //     color: '#DE4313',
// //     marginBottom: 10,
// //   },
// //   subtitle: {
// //     fontSize: 15,
// //     color: '#555',
// //     marginBottom: 25,
// //     textAlign: 'center',
// //     lineHeight: 22,
// //   },
// //   button: {
// //     backgroundColor: '#FF6F61',
// //     paddingVertical: 14,
// //     paddingHorizontal: 50,
// //     borderRadius: 50,
// //     marginBottom: 15,
// //   },
// //   buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
// //   username: { fontSize: 13, color: '#999' },
// // });
























// import { useRoute, useNavigation } from '@react-navigation/native';
// import React, { useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import RazorpayCheckout from 'react-native-razorpay';
// import LinearGradient from 'react-native-linear-gradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { ChatContext } from '../component/contexapi.jsx'; // ✅ Apna context
// import api from './basaxiosapi.jsx'; // ✅ Axios instance

// export default function PaymentScreen() {
//   const [loading, setLoading] = useState(false);

//   const route = useRoute();
//   const navigation = useNavigation();
//   const username = route?.params?.username || '';

//   const { updatePremium } = useContext(ChatContext); // ✅ Context se updatePremium

//   const payNow = async () => {
//     setLoading(true);

//     try {
//       // ✅ Axios se order create karo
//       const res = await api.post('/pyment/order', { amount: 9 }); // ₹1
//       const order = res.data;
//       console.log('Order:', order);

//       const options = {
//         description: 'Premium Membership',
//         image: 'https://yourapp.com/logo.png',
//         currency: 'INR',
//         key: 'rzp_live_oAJE17BlSQtzuY', // ✅ Apna Razorpay Key
//         amount: order.amount,
//         order_id: order.id,
//         name: 'My App Premium',
//         prefill: {
//           email: 'test@example.com',
//           contact: '9999999999',
//           name: username,
//         },
//         theme: { color: '#FF6F61' },
//       };

//       RazorpayCheckout.open(options)
//         .then(async paymentData => {
//           console.log('Payment Success:', paymentData);

//           // ✅ Axios se verify karo
//           const verify = await api.post('/pyment/verify', {
//             razorpay_order_id: paymentData.razorpay_order_id,
//             razorpay_payment_id: paymentData.razorpay_payment_id,
//             razorpay_signature: paymentData.razorpay_signature,
//             username: username,
//           });

//           const data = verify.data;
//           console.log(data);

//           // ✅ Local save karo
//           await AsyncStorage.setItem('isPremium', 'true');
//           await AsyncStorage.setItem('premiumExpiry', data.premiumUntil);

//           updatePremium(true, data.premiumUntil);

//           Alert.alert('✅ Premium Activated!', `Valid till: ${data.premiumUntil}`);

//           navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });

//         })
//         .catch(error => {
//           console.log('Payment Failed:', error);
//           Alert.alert('❌ Payment Cancelled', error.description || 'User cancelled');
//         });

//     } catch (err) {
//       console.log('Error:', err);
//       Alert.alert('❌ Error', 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.container}>
//       <View style={styles.card}>
//         <Text style={styles.offerTag}>🔥 Limited Offer</Text>
//         <Text style={styles.title}>Unlock Premium</Text>
//         <Text style={styles.price}>₹9 Only</Text>
//         <Text style={styles.subtitle}>
//           Enjoy all premium features for 1 month.
//         </Text>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={payNow}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.buttonText}>Pay Now</Text>
//           )}
//         </TouchableOpacity>

//         <Text style={styles.username}>Paying as: {username}</Text>
//       </View>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 30,
//     alignItems: 'center',
//     width: '85%',
//     elevation: 6,
//   },
//   offerTag: {
//     backgroundColor: '#FF6F61',
//     color: '#fff',
//     paddingVertical: 4,
//     paddingHorizontal: 12,
//     borderRadius: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     fontSize: 12,
//   },
//   title: { fontSize: 26, fontWeight: '700', marginBottom: 5, color: '#333' },
//   price: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#DE4313',
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 15,
//     color: '#555',
//     marginBottom: 25,
//     textAlign: 'center',
//     lineHeight: 22,
//   },
//   button: {
//     backgroundColor: '#FF6F61',
//     paddingVertical: 14,
//     paddingHorizontal: 50,
//     borderRadius: 50,
//     marginBottom: 15,
//   },
//   buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
//   username: { fontSize: 13, color: '#999' },
// });






// Notification.jsx
import React, { useEffect, useRef, useState } from "react";
import { View, Text, Image, StyleSheet, Animated, Dimensions, TouchableOpacity } from "react-native";

let triggerNotification; // Global trigger function
const SCREEN_WIDTH = Dimensions.get("window").width;

export default function Notification() {
  const [data, setData] = useState(null);
  const slideAnim = useRef(new Animated.Value(-150)).current;
  const hideTimer = useRef(null);

  useEffect(() => {
    triggerNotification = (msgData) => {
      if (hideTimer.current) clearTimeout(hideTimer.current);

      setData({
        name: msgData?.name || "Unknown User",
        message: msgData?.message || "New message received 💬",
        avatar: msgData?.avatar || "https://i.pravatar.cc/150?img=1",
        onPress: msgData?.onPress, // optional main action
        buttonAction: msgData?.buttonAction, // optional button action
        buttonText: msgData?.buttonText || "View", // button text
      });

      // Slide down animation
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Auto hide after 3 seconds
      hideTimer.current = setTimeout(() => {
        Animated.timing(slideAnim, {
          toValue: -150,
          duration: 300,
          useNativeDriver: true,
        }).start(() => setTimeout(() => setData(null), 50));
      }, 3000);
    };

    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  if (!data) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
      <TouchableOpacity
        style={styles.innerContainer}
        activeOpacity={0.8}
        onPress={data.onPress}
      >
        <Image source={{ uri: data.avatar }} style={styles.avatar} />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {data.message}
          </Text>

          {/* Button */}
          {data.buttonAction && (
            <TouchableOpacity style={styles.button} onPress={data.buttonAction}>
              <Text style={styles.buttonText}>{data.buttonText}</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Function to trigger notification
export const showNotification = (data) => {
  if (triggerNotification) triggerNotification(data);
};

// Styles
const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    alignSelf: "center",
    width: SCREEN_WIDTH * 0.9,
    zIndex: 9999,
  },
  innerContainer: {
    flexDirection: "row",
    backgroundColor: "#1f2937", // Dark gray
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 10,
    alignItems: "center",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    backgroundColor: "#4b5563",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontWeight: "700",
    fontSize: 15,
    color: "#f9fafb",
    marginBottom: 2,
  },
  message: {
    fontSize: 14,
    color: "#d1d5db",
    marginBottom: 4,
  },
  button: {
    marginTop: 4,
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: "#3b82f6",
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
});
