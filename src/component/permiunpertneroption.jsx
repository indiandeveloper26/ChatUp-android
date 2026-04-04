import React, { useContext } from "react";
import {
    View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, SafeAreaView, StatusBar
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ChatContext } from "../component/contexapi";
import { useNavigation, useRoute } from "@react-navigation/native";

const { width } = Dimensions.get('window');

export default function PremiumPartnerScreen() {
    const { user } = useRoute().params;
    const navigation = useNavigation();

    const handlePayment = async () => {
        navigation.navigate('Payment', { 'myUsername': user });
    };

    const handleToken = async () => {
        navigation.navigate('chooseperimuntoken', { 'user': user });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient colors={['#0F172A', '#1E293B']} style={styles.fullBg}>

                <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

                    {/* Top Decorative Circle */}
                    <View style={styles.topGlow} />

                    {/* Header Section */}
                    <View style={styles.headerSection}>
                        <View style={styles.crownCircle}>
                            <Text style={{ fontSize: 35 }}>👑</Text>
                        </View>
                        <Text style={styles.mainHeading}>Elevate Their Experience</Text>
                        <Text style={styles.subHeading}>Unlock pro features for your favorite person</Text>
                    </View>

                    {/* Partner Card - Floating Style */}
                    <View style={styles.partnerCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.02)']}
                            style={styles.glassEffect}
                        >
                            <Text style={styles.giftingTo}>GIFTING TO</Text>
                            <Text style={styles.partnerName}>{user}</Text>
                            <View style={styles.statusBadge}>
                                <View style={styles.dot} />
                                <Text style={styles.statusText}>Ready to Activate</Text>
                            </View>
                        </LinearGradient>
                    </View>

                    <Text style={styles.methodTitle}>Select Activation Method</Text>

                    {/* Option 1: Payment */}
                    <TouchableOpacity activeOpacity={0.9} onPress={handlePayment} style={styles.actionCard}>
                        <LinearGradient colors={['#6366F1', '#4F46E5']} style={styles.iconBox}>
                            <Text style={{ fontSize: 20 }}>💳</Text>
                        </LinearGradient>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardTitle}>Instant Payment</Text>
                            <Text style={styles.cardSub}>Quick activation via UPI / Card</Text>
                        </View>
                        <Text style={styles.priceTag}>₹25</Text>
                    </TouchableOpacity>

                    {/* Option 2: Token */}
                    <TouchableOpacity activeOpacity={0.9} onPress={handleToken} style={styles.actionCard}>
                        <LinearGradient colors={['#10B981', '#059669']} style={styles.iconBox}>
                            <Text style={{ fontSize: 20 }}>🎟️</Text>
                        </LinearGradient>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardTitle}>Use Gift Token</Text>
                            <Text style={styles.cardSub}>Redeem a 30-day access code</Text>
                        </View>
                        <View style={styles.freeBadge}>
                            <Text style={styles.freeText}>TOKEN</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.footerNote}>
                        <Text style={styles.noteTitle}>✨ What they get:</Text>
                        <Text style={styles.noteDesc}>Unlimited HD Video Calls • Voice Messages • Priority Support</Text>
                    </View>

                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
                        <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>

                </ScrollView>
            </LinearGradient>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    fullBg: { flex: 1 },
    scrollContainer: { padding: 25, alignItems: 'center' },
    topGlow: {
        position: 'absolute',
        top: -100,
        width: width * 1.2,
        height: 300,
        backgroundColor: '#6366F1',
        opacity: 0.1,
        borderRadius: 200,
    },
    headerSection: { alignItems: 'center', marginTop: 20, marginBottom: 35 },
    crownCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.3)',
        marginBottom: 20
    },
    mainHeading: { color: '#fff', fontSize: 26, fontWeight: '900', textAlign: 'center' },
    subHeading: { color: '#94A3B8', fontSize: 14, textAlign: 'center', marginTop: 8 },

    partnerCard: { width: '100%', marginBottom: 40 },
    glassEffect: {
        padding: 25,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
    },
    giftingTo: { color: '#6366F1', fontSize: 12, fontWeight: 'bold', letterSpacing: 2 },
    partnerName: { color: '#fff', fontSize: 32, fontWeight: '800', marginVertical: 5 },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20
    },
    dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981', marginRight: 8 },
    statusText: { color: '#10B981', fontSize: 12, fontWeight: 'bold' },

    methodTitle: { alignSelf: 'flex-start', color: '#64748B', fontSize: 14, fontWeight: '700', marginBottom: 15, textTransform: 'uppercase' },
    actionCard: {
        width: '100%',
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 22,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)'
    },
    iconBox: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    cardInfo: { flex: 1, marginLeft: 15 },
    cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
    cardSub: { color: '#64748B', fontSize: 12, marginTop: 2 },
    priceTag: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    freeBadge: { backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    freeText: { color: '#94A3B8', fontSize: 10, fontWeight: '900' },

    footerNote: { marginTop: 20, alignItems: 'center', backgroundColor: 'rgba(99, 102, 241, 0.05)', padding: 15, borderRadius: 20, width: '100%' },
    noteTitle: { color: '#818CF8', fontSize: 14, fontWeight: 'bold' },
    noteDesc: { color: '#64748B', fontSize: 12, marginTop: 5, textAlign: 'center' },

    cancelBtn: { marginTop: 30, paddingBottom: 20 },
    cancelBtnText: { color: '#475569', fontSize: 14, fontWeight: '600' }
});