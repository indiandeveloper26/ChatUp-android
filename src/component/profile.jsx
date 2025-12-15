import React, { useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Image,
    ScrollView,
    TouchableOpacity,
    ToastAndroid
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import Clipboard from '@react-native-clipboard/clipboard';
import { ChatContext } from '../component/contexapi.jsx';

export default function ProfileScreen() {
    const { myUsername, userdata } = useContext(ChatContext);

    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserData = async () => {
            if (!userdata) {
                setLoading(false);
                return;
            }

            setUserData(userdata);

            // Save JWT token locally
            if (userdata.token?.token) {
                await AsyncStorage.setItem('userToken', userdata.token.token);
            }

            // Save premium status locally
            if (userdata.isPremium) {
                await AsyncStorage.setItem('isPremium', 'true');
                if (userdata.premiumExpiry) {
                    await AsyncStorage.setItem('premiumExpiry', userdata.premiumExpiry);
                }
            } else {
                await AsyncStorage.setItem('isPremium', 'false');
                await AsyncStorage.removeItem('premiumExpiry');
            }

            // Save full userdata locally
            await AsyncStorage.setItem('userdata', JSON.stringify(userdata));

            setLoading(false);
        };

        loadUserData();
    }, [userdata]);

    const maskToken = (token) => {
        if (!token) return 'No Token';
        return token.slice(0, 4) + '****' + token.slice(-4);
    };

    const copyToken = async () => {
        if (!userData?.token?.token) {
            ToastAndroid.show('No token available', ToastAndroid.SHORT);
            return;
        }

        Clipboard.setString(userData.token.token);
        await AsyncStorage.setItem('userToken', userData.token.token);
        ToastAndroid.show('Token copied!', ToastAndroid.SHORT);
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF6F61" />
            </View>
        );
    }

    if (!userData) {
        return (
            <View style={styles.center}>
                <Text>User data not available</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.header}>
                <Image
                    source={{ uri: userData.avatar || 'https://via.placeholder.com/100' }}
                    style={styles.avatar}
                />
                <Text style={styles.username}>{userData.username}</Text>

                <View style={styles.premiumBadgeContainer}>
                    {userData.isPremium ? (
                        <LinearGradient
                            colors={['#FFD700', '#FFA500']}
                            style={styles.premiumBadge}
                        >
                            <Text style={styles.premiumText}>🌟 Premium Member</Text>
                            <Text style={styles.expiryText}>
                                Valid till: {new Date(userData.premiumExpiry).toLocaleDateString()}
                            </Text>
                        </LinearGradient>
                    ) : (
                        <View style={[styles.premiumBadge, { backgroundColor: '#444' }]}>
                            <Text style={[styles.premiumText, { color: '#ccc' }]}>🚫 Not Premium</Text>
                        </View>
                    )}
                </View>
            </LinearGradient>

            <View style={styles.card}>
                <Text style={styles.label}>User ID</Text>
                <Text style={styles.value}>{userData._id}</Text>

                <Text style={styles.label}>Username</Text>
                <Text style={styles.value}>{userData.username}</Text>

                <Text style={styles.label}>Token</Text>
                <View style={styles.tokenContainer}>
                    <Text style={styles.tokenValue}>{maskToken(userData.token?.token)}</Text>
                    <TouchableOpacity style={styles.copyButton} onPress={copyToken}>
                        <Text style={styles.copyText}>Copy</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F7F7F7' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { height: 260, justifyContent: 'center', alignItems: 'center', borderBottomLeftRadius: 25, borderBottomRightRadius: 25 },
    avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#fff', marginBottom: 10 },
    username: { fontSize: 24, color: '#fff', fontWeight: '700' },
    premiumBadgeContainer: { marginTop: 15, alignItems: 'center' },
    premiumBadge: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 25, alignItems: 'center', elevation: 4 },
    premiumText: { fontSize: 15, fontWeight: '700', color: '#fff' },
    expiryText: { fontSize: 12, color: '#fff', marginTop: 4 },
    card: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 15, elevation: 6 },
    label: { fontSize: 15, fontWeight: '600', color: '#888', marginTop: 15 },
    value: { fontSize: 17, color: '#333', marginTop: 5 },
    tokenContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, backgroundColor: '#F0F0F0', padding: 10, borderRadius: 10 },
    tokenValue: { fontSize: 16, color: '#555', flex: 1 },
    copyButton: { backgroundColor: '#FF6F61', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, marginLeft: 10 },
    copyText: { color: '#fff', fontWeight: '600' },
});
