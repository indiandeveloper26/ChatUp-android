import React, { useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    TouchableOpacity,
    ToastAndroid
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import api from './basaxiosapi.jsx';
import { ChatContext } from '../component/contexapi.jsx';

export default function ProfileScreen() {
    const { myUsername, userdata, isPremium, premiumExpiry } = useContext(ChatContext);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);





    useEffect(() => {
        console.log('perimun', { userdata })

    }, []);






    useEffect(() => {
        const fetchProfile = async () => {

            console.log('userdata', userdata)

            try {
                const res = await api.post('/userdata', { myUsername });
                if (res.data.dta) {
                    setUserData(res.data.dta);

                    // Save token locally if available
                    if (res.data.dta.tokenId?.token) {
                        await AsyncStorage.setItem('userToken', res.data.dta.tokenId.token);
                    }

                } else {
                    Alert.alert('Error', 'User data not found');
                }
            } catch (err) {
                console.error('Fetch profile error:', err);
                Alert.alert('Error', 'Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [myUsername]);

    const copyToken = async () => {
        const token = userData?.tokenId?.token;
        if (token) {
            await AsyncStorage.setItem('userToken', token); // ensure saved locally
            ToastAndroid.show('Token saved and copied!', ToastAndroid.SHORT);
        } else {
            ToastAndroid.show('No token available', ToastAndroid.SHORT);
        }
    };

    // Mask token for display
    const maskToken = (token) => {
        if (!token) return 'No Token';
        const start = token.slice(0, 4);
        const end = token.slice(-4);
        return `${start}****${end}`;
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
            <LinearGradient
                colors={['#FF6F61', '#DE4313']}
                style={styles.header}
            >
                <Image
                    source={{ uri: userData.avatar || 'https://via.placeholder.com/100' }}
                    style={styles.avatar}
                />
                <Text style={styles.username}>{userData.username}</Text>
            </LinearGradient>

            <View style={styles.card}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{userData.name || userData.username}</Text>

                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{userData.email || 'Not Provided'}</Text>

                <Text style={styles.label}>Token</Text>
                <View style={styles.tokenContainer}>
                    <Text style={styles.tokenValue}>
                        {maskToken(userData.tokenId?.token)}
                    </Text>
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

    header: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#fff',
        marginBottom: 10,
    },
    username: {
        fontSize: 24,
        color: '#fff',
        fontWeight: '700',
    },

    card: {
        backgroundColor: '#fff',
        margin: 20,
        padding: 20,
        borderRadius: 15,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    label: { fontSize: 16, fontWeight: '600', color: '#888', marginTop: 15 },
    value: { fontSize: 18, color: '#333', marginTop: 5 },

    tokenContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5,
        backgroundColor: '#F0F0F0',
        padding: 10,
        borderRadius: 10,
    },
    tokenValue: { fontSize: 16, color: '#555', flex: 1 },
    copyButton: { backgroundColor: '#FF6F61', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
    copyText: { color: '#fff', fontWeight: '600' },
});
