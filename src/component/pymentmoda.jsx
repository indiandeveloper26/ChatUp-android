// // import React, { useState, useEffect, useContext } from 'react';
// // import {
// //   Modal,
// //   View,
// //   Text,
// //   TouchableOpacity,
// //   StyleSheet,
// //   Linking,
// //   Alert,
// // } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import { ChatContext } from './contexapi';

// // export default function PremiumCheckModal() {
// //   const [visible, setVisible] = useState(false);
// //   const navigation = useNavigation();


// //     const { myUsername } = useContext(ChatContext);

        
// //   useEffect(() => {
// //     const checkPremium = async () => {
// //       const expiry = await AsyncStorage.getItem('prfemiumExpiry');
// //       if (!expiry) {

// //    setTimeout(() => {
// //             setVisible(true);

// //    }, 4000);
// //         return;
// //       }

// //       const expiryDate = new Date(expiry);
// //       const today = new Date();

// //       if (expiryDate < today) {
// //           setTimeout(() => {
// //             setVisible(true);

// //    }, 4000);
// //       }
// //     };

// //     checkPremium();
// //   }, []);

// //   const handleBuyPremium = async() => {

// //     setVisible(false);
// //     navigation.navigate('pyment',{username:myUsername});
// //             setVisible(true);

// //   };

// //   const handleContinueWithAds = () => {
// //     setVisible(false);
// //     setTimeout(() => {

// //         Alert.alert("Ads now")
// //       Linking.openURL(
// //         'www.google.com'
// //       );
// //     }, 2000);
// //   };

// //   return (
// //     <Modal
// //       transparent
// //       animationType="fade"
// //       visible={visible}
// //       onRequestClose={() => setVisible(false)}
// //     >
// //       <View style={styles.overlay}>
// //         <View style={styles.modalContainer}>
// //           <Text style={styles.heading}>🚫 Premium Expired</Text>
// //           <Text style={styles.subheading}>
// //             Your Premium has expired. Buy Premium to remove ads & enjoy ad-free chat!
// //           </Text>

// //           <TouchableOpacity style={styles.buyBtn} onPress={handleBuyPremium}>
// //             <Text style={styles.buyBtnText}>Get Premium</Text>
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             style={styles.continueBtn}
// //             onPress={handleContinueWithAds}
// //           >
// //             <Text style={styles.continueBtnText}>Continue With Ads</Text>
// //           </TouchableOpacity>
// //         </View>
// //       </View>
// //     </Modal>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   overlay: {
// //     flex: 1,
// //     backgroundColor: 'rgba(0,0,0,0.7)',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   modalContainer: {
// //     width: '80%',
// //     backgroundColor: '#fff',
// //     borderRadius: 20,
// //     padding: 24,
// //     alignItems: 'center',
// //   },
// //   heading: {
// //     fontSize: 20,
// //     fontWeight: 'bold',
// //     marginBottom: 12,
// //     color: '#FF6F61',
// //     textAlign: 'center',
// //   },
// //   subheading: {
// //     fontSize: 14,
// //     color: '#555',
// //     textAlign: 'center',
// //     marginBottom: 24,
// //   },
// //   buyBtn: {
// //     backgroundColor: '#FF6F61',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //     marginBottom: 12,
// //   },
// //   buyBtnText: {
// //     color: '#fff',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// //   continueBtn: {
// //     backgroundColor: '#ddd',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //   },
// //   continueBtnText: {
// //     color: '#333',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// // });


















// import React, { useState, useEffect, useContext } from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Linking,
//   Alert,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { ChatContext } from './contexapi';

// export default function PremiumCheckModal() {
//   const [visible, setVisible] = useState(false);
//   const navigation = useNavigation();

//   const { myUsername, isPremium, PremiumExpiry } = useContext(ChatContext);

//   useEffect(() => {
//     const checkPremium = () => {
//       if (!isPremium) {
//         setTimeout(() => {
//           setVisible(true);
//         }, 2000);
//         return;
//       }

//       if (PremiumExpiry) {
//         const expiryDate = new Date(PremiumExpiry);
//         const today = new Date();

//         if (expiryDate <today) {
//           setTimeout(() => {
//             setVisible(true);
//           }, 2000);
//         }
//       }
//     };

//     checkPremium();
//   }, [isPremium, PremiumExpiry]);

//   const handleBuyPremium = () => {
//     setVisible(false);
//     navigation.navigate('pyment', { username: myUsername });
//   };

//   const handleContinueWithAds = () => {
//     setVisible(false);
//     setTimeout(() => {
//       Alert.alert('Ads now');
//     //   Linking.openURL('https://www.google.com');
//     }, 2000);
//   };

//   return (
//     <Modal
//       transparent
//       animationType="fade"
//       visible={visible}
//       onRequestClose={() => setVisible(false)}
//     >
//       <View style={styles.overlay}>
//         <View style={styles.modalContainer}>
//           <Text style={styles.heading}>🚫 Premium Expired</Text>
//           <Text style={styles.subheading}>
//             Your Premium has expired. Buy Premium to remove ads & enjoy ad-free chat!
//           </Text>

//           <TouchableOpacity style={styles.buyBtn} onPress={handleBuyPremium}>
//             <Text style={styles.buyBtnText}>Get Premium</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.continueBtn}
//             onPress={handleContinueWithAds}
//           >
//             <Text style={styles.continueBtnText}>Continue With Ads</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     width: '80%',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 24,
//     alignItems: 'center',
//   },
//   heading: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     color: '#FF6F61',
//     textAlign: 'center',
//   },
//   subheading: {
//     fontSize: 14,
//     color: '#555',
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   buyBtn: {
//     backgroundColor: '#FF6F61',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 30,
//     marginBottom: 12,
//   },
//   buyBtnText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 15,
//   },
//   continueBtn: {
//     backgroundColor: '#ddd',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 30,
//   },
//   continueBtnText: {
//     color: '#333',
//     fontWeight: '700',
//     fontSize: 15,
//   },
// });





























import React, { useState, useEffect, useContext } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { ChatContext } from './contexapi';

export default function PremiumCheckModal() {
  const [visible, setVisible] = useState(false);
  const navigation = useNavigation();

  const { myUsername, isPremium, PremiumExpiry } = useContext(ChatContext);

  useEffect(() => {
    const checkPremium = async () => {
      if (isPremium) return;

      const lastAdTimestamp = await AsyncStorage.getItem('lastAdShownAt');
      const now = Date.now();

      if (lastAdTimestamp) {
        const diff = now - parseInt(lastAdTimestamp, 10);
        const oneDay = 24 * 60 * 60 * 1000;
        if (diff < oneDay) {
          // Ad already shown within last 24 hours
          return;
        }
      }

      if (!PremiumExpiry) {
        setTimeout(() => setVisible(true), 2000);
        return;
      }

      const expiryDate = new Date(PremiumExpiry);
      const today = new Date();

      if (expiryDate < today) {
        setTimeout(() => setVisible(true), 2000);
      }
    };

    checkPremium();
  }, [isPremium, PremiumExpiry]);

  const handleBuyPremium = () => {
    setVisible(false);
    navigation.navigate('pyment', { username: myUsername });
  };

  const handleContinueWithAds = async () => {
    setVisible(false);
    // Save timestamp when ad is shown
    await AsyncStorage.setItem('lastAdShownAt', Date.now().toString());
    setTimeout(() => {
      // Alert.alert('Ads now');
      Linking.openURL('https://www.profitableratecpm.com/eqs5nu9jm?key=319cd27f3c9afb489ef0396450df746a');
    }, 2000);
  };

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={() => setVisible(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.heading}>🚫 Premium Expired</Text>
          <Text style={styles.subheading}>
            Your Premium has expired. Buy Premium to remove ads & enjoy ad-free chat!
          </Text>

          <TouchableOpacity style={styles.buyBtn} onPress={handleBuyPremium}>
            <Text style={styles.buyBtnText}>Get Premium</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={handleContinueWithAds}
          >
            <Text style={styles.continueBtnText}>Continue With Ads</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#FF6F61',
    textAlign: 'center',
  },
  subheading: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
  },
  buyBtn: {
    backgroundColor: '#FF6F61',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 12,
  },
  buyBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  continueBtn: {
    backgroundColor: '#ddd',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
  },
  continueBtnText: {
    color: '#333',
    fontWeight: '700',
    fontSize: 15,
  },
});
