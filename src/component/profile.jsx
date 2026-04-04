import React, { useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Image,
    ScrollView,
    TouchableOpacity,
    ToastAndroid,
    StatusBar,
    Dimensions
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-vector-icons/Ionicons';
import MIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ChatContext } from '../component/contexapi.jsx';

const { width } = Dimensions.get('window');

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
            if (userdata.token?.token) {
                await AsyncStorage.setItem('userToken', userdata.token.token);
            }
            if (userdata.isPremium) {
                await AsyncStorage.setItem('isPremium', 'true');
                if (userdata.premiumExpiry) {
                    await AsyncStorage.setItem('premiumExpiry', userdata.premiumExpiry);
                }
            } else {
                await AsyncStorage.setItem('isPremium', 'false');
                await AsyncStorage.removeItem('premiumExpiry');
            }
            await AsyncStorage.setItem('userdata', JSON.stringify(userdata));
            setLoading(false);
        };
        loadUserData();
    }, [userdata]);

    const maskToken = (token) => {
        if (!token) return 'No Token';
        return token.slice(0, 8) + '••••••••' + token.slice(-4);
    };

    const copyToken = async () => {
        if (!userData?.token?.token) {
            ToastAndroid.show('No token available', ToastAndroid.SHORT);
            return;
        }
        Clipboard.setString(userData.token.token);
        ToastAndroid.show('Token copied to clipboard!', ToastAndroid.SHORT);
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#6366f1" />
            </View>
        );
    }

    if (!userData) {
        return (
            <View style={styles.center}>
                <Text style={{ color: '#fff' }}>User data not available</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

            {/* TOP HEADER SECTION */}
            <LinearGradient colors={['#1e293b', '#0f172a']} style={styles.header}>
                <View style={styles.avatarWrapper}>
                    <Image
                        source={{ uri: userData.avatar || 'https://ui-avatars.com/api/?name=' + userData.username + '&background=6366f1&color=fff' }}
                        style={styles.avatar}
                    />
                    {userData.isPremium && (
                        <View style={styles.crownBadge}>
                            <MIcon name="crown" size={20} color="#fbbf24" />
                        </View>
                    )}
                </View>

                <Text style={styles.usernameText}>{userData.username}</Text>
                <Text style={styles.userRole}>AI Automation Developer</Text>

                {/* PREMIUM CARD */}
                {userData.isPremium ? (
                    <LinearGradient
                        colors={['#4f46e5', '#7c3aed']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.premiumBanner}
                    >
                        <View style={styles.premiumRow}>
                            <MIcon name="shield-check" size={24} color="#fff" />
                            <View style={{ marginLeft: 12 }}>
                                <Text style={styles.premiumTitle}>Premium Active</Text>
                                <Text style={styles.premiumSubtitle}>
                                    Expires: {new Date(userData.premiumExpiry).toLocaleDateString()}
                                </Text>
                            </View>
                        </View>
                    </LinearGradient>
                ) : (
                    <TouchableOpacity style={styles.getPremiumBtn}>
                        <Text style={styles.getPremiumText}>Upgrade to Premium</Text>
                    </TouchableOpacity>
                )}
            </LinearGradient>

            {/* DETAILS SECTION */}
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Account Information</Text>

                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <Icon name="person-outline" size={22} color="#94a3b8" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>User ID</Text>
                            <Text style={styles.infoValue}>{userData._id}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Icon name="key-outline" size={22} color="#94a3b8" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>Access Token</Text>
                            <Text style={styles.tokenText}>{maskToken(userData.token?.token)}</Text>
                        </View>
                        <TouchableOpacity style={styles.copyIconBtn} onPress={copyToken}>
                            <Icon name="copy-outline" size={20} color="#6366f1" />
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Preferences</Text>

                {/* SETTINGS OPTIONS */}
                <View style={styles.infoCard}>
                    <TouchableOpacity style={styles.menuItem}>
                        <Icon name="notifications-outline" size={22} color="#94a3b8" />
                        <Text style={styles.menuText}>Notifications</Text>
                        <Icon name="chevron-forward" size={20} color="#475569" />
                    </TouchableOpacity>
                    <View style={styles.divider} />
                    <TouchableOpacity style={styles.menuItem}>
                        <Icon name="lock-closed-outline" size={22} color="#94a3b8" />
                        <Text style={styles.menuText}>Privacy & Security</Text>
                        <Icon name="chevron-forward" size={20} color="#475569" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutBtn}>
                    <Icon name="log-out-outline" size={22} color="#ef4444" />
                    <Text style={styles.logoutText}>Logout Session</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
    header: {
        paddingTop: 40,
        paddingBottom: 30,
        alignItems: 'center',
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 15,
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        borderWidth: 3,
        borderColor: '#6366f1',
    },
    crownBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#1e293b',
        padding: 6,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#fbbf24',
    },
    usernameText: { fontSize: 26, color: '#fff', fontWeight: '800', letterSpacing: 0.5 },
    userRole: { fontSize: 14, color: '#94a3b8', marginTop: 4, fontWeight: '500' },

    premiumBanner: {
        marginTop: 20,
        width: width * 0.85,
        padding: 15,
        borderRadius: 20,
        elevation: 10,
        shadowColor: '#6366f1',
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    premiumRow: { flexDirection: 'row', alignItems: 'center' },
    premiumTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    premiumSubtitle: { color: '#e0e7ff', fontSize: 12 },

    getPremiumBtn: {
        marginTop: 20,
        backgroundColor: '#1e293b',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#334155',
    },
    getPremiumText: { color: '#6366f1', fontWeight: '700' },

    content: { padding: 20 },
    sectionTitle: { color: '#64748b', fontSize: 13, fontWeight: '700', textTransform: 'uppercase', marginBottom: 10, marginLeft: 5, letterSpacing: 1 },

    infoCard: {
        backgroundColor: '#1e293b',
        borderRadius: 20,
        padding: 15,
        marginBottom: 25,
    },
    infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
    infoTextContainer: { flex: 1, marginLeft: 15 },
    infoLabel: { color: '#94a3b8', fontSize: 12, marginBottom: 2 },
    infoValue: { color: '#f1f5f9', fontSize: 15, fontWeight: '600' },
    tokenText: { color: '#6366f1', fontSize: 14, fontWeight: '500' },
    copyIconBtn: { padding: 8, backgroundColor: '#0f172a', borderRadius: 10 },

    divider: { height: 1, backgroundColor: '#334155', marginVertical: 5 },

    menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
    menuText: { flex: 1, marginLeft: 15, color: '#f1f5f9', fontSize: 16, fontWeight: '500' },

    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: 20,
        marginTop: 10,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    logoutText: { color: '#ef4444', fontWeight: '700', marginLeft: 10, fontSize: 16 }
});