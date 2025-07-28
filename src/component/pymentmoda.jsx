import React, { useState, useEffect } from 'react';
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

export default function PremiumCheckModal() {
  const [visible, setVisible] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const checkPremium = async () => {
      const expiry = await AsyncStorage.getItem('prfemiumExpiry');
      if (!expiry) {

   setTimeout(() => {
            setVisible(true);

   }, 4000);
        return;
      }

      const expiryDate = new Date(expiry);
      const today = new Date();

      if (expiryDate < today) {
          setTimeout(() => {
            setVisible(true);

   }, 4000);
      }
    };

    checkPremium();
  }, []);

  const handleBuyPremium = () => {
    setVisible(false);
    navigation.navigate('pyment');
            setVisible(true);

  };

  const handleContinueWithAds = () => {
    setVisible(false);
    setTimeout(() => {

        Alert.alert("Ads now")
      Linking.openURL(
        'www.google.com'
      );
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
