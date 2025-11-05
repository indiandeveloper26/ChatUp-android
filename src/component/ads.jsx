import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Image, TouchableOpacity } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function PopupAd({ duration = 33, onClose }) {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [visible, setVisible] = useState(true);
    const [secondsLeft, setSecondsLeft] = useState(duration);

    useEffect(() => {
        // Pop-in animation
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();

        // Countdown timer
        const countdown = setInterval(() => {
            setSecondsLeft(prev => {
                if (prev <= 1) {
                    clearInterval(countdown);
                    hideAd();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(countdown);
    }, []);

    const hideAd = () => {
        // Scale down + fade out animation
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 0.5,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start(() => {
            setVisible(false);
            if (onClose) onClose(); // notify parent
        });
    };

    if (!visible) return null;

    return (
        <View style={styles.overlay}>
            <Animated.View style={[styles.popup, { transform: [{ scale: scaleAnim }], opacity: fadeAnim }]}>
                <Image
                    source={{ uri: 'https://via.placeholder.com/200x120.png?text=Pop+Ad' }}
                    style={styles.adImage}
                    resizeMode="cover"
                />
                <Text style={styles.adHeadline}>Special Offer!</Text>
                <Text style={styles.adDesc}>Get 1 month Premium for free.</Text>

                {/* Countdown display */}
                <Text style={styles.countdownText}>
                    Ad closes in {secondsLeft} sec
                </Text>

                <TouchableOpacity style={styles.adButton} onPress={hideAd}>
                    <Text style={styles.adButtonText}>Close ads</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
    },
    popup: {
        width: width - 80,
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 8,
    },
    adImage: { width: '100%', height: 120, borderRadius: 10, marginBottom: 15 },
    adHeadline: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 5, textAlign: 'center' },
    adDesc: { fontSize: 14, color: '#555', textAlign: 'center', marginBottom: 10 },
    countdownText: { fontSize: 14, color: '#FF6F61', fontWeight: '700', marginBottom: 15 },
    adButton: {
        backgroundColor: '#FF6F61',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 25,
    },
    adButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
