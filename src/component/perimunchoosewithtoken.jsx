import React, { useState, useEffect, useContext } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ToastAndroid,
    Alert,
    SafeAreaView,
    StatusBar,
    Dimensions
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatContext } from "../component/contexapi";
import api from "./basaxiosapi";
import { useRoute } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get('window');

export default function TokenPremiumScreen() {
    const { updatePremium } = useContext(ChatContext);
    const [tokenInput, setTokenInput] = useState("");
    const [savedToken, setSavedToken] = useState("");

    let router = useRoute();
    let { user } = router.params;

    useEffect(() => {
        const loadToken = async () => {
            const t = await AsyncStorage.getItem("userToken");
            if (t) setSavedToken(t);
        };
        loadToken();
    }, []);

    // --- LOGIC SECTION (NO CHANGES) ---
    const handleActivate = async () => {
        if (!tokenInput.trim()) {
            ToastAndroid.show("Token required", ToastAndroid.SHORT);
            return;
        }
        try {
            const username = await AsyncStorage.getItem("username");
            if (!username) {
                Alert.alert("Error", "User not logged in");
                return;
            }
            const res = await api.post(
                "token/verify",
                { username: user, token: tokenInput.trim() },
                { headers: { "Content-Type": "application/json" }, timeout: 10000 }
            );
            const data = res.data;
            if (!data?.success) {
                Alert.alert("Failed", data.message || "Invalid token");
                return;
            }
            await updatePremium(true, data.premiumExpiry);
            await AsyncStorage.setItem("userToken", tokenInput.trim());
            ToastAndroid.show("🎉 Premium Activated!", ToastAndroid.LONG);
            setTokenInput("");
        } catch (err) {
            Alert.alert("Error", err?.response?.data?.message || "Server error");
        }
    };

    // --- UI DESIGN SECTION ---
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient colors={['#0F172A', '#020617']} style={styles.background}>

                {/* Decorative Glow */}
                <View style={styles.glowTop} />

                <View style={styles.content}>
                    <View style={styles.iconCircle}>
                        <Text style={{ fontSize: 40 }}>🎫</Text>
                    </View>

                    <Text style={styles.title}>Redeem Token</Text>
                    <Text style={styles.subtitle}>
                        Activate 30-day premium access for <Text style={styles.highlight}>{user}</Text> by entering your secret token.
                    </Text>

                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>SECRET TOKEN</Text>
                        <TextInput
                            placeholder="CF-XXXX-XXXX"
                            value={tokenInput}
                            onChangeText={setTokenInput}
                            style={styles.input}
                            placeholderTextColor="#475569"
                            autoCapitalize="characters"
                        />
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.button}
                        onPress={handleActivate}
                    >
                        <LinearGradient
                            colors={['#22C55E', '#16A34A']}
                            style={styles.btnGradient}
                        >
                            <Text style={styles.buttonText}>ACTIVATE ACCESS</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    {savedToken ? (
                        <View style={styles.savedCard}>
                            <Text style={styles.savedTokenText}>
                                Previously used: {savedToken.slice(0, 4)}****{savedToken.slice(-4)}
                            </Text>
                        </View>
                    ) : null}

                    <Text style={styles.footerNote}>Tokens are case-sensitive and one-time use only.</Text>
                </View>
            </LinearGradient>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { flex: 1, paddingHorizontal: 25, justifyContent: 'center' },
    glowTop: {
        position: 'absolute',
        top: -100,
        alignSelf: 'center',
        width: width * 1.5,
        height: 300,
        backgroundColor: 'rgba(34, 197, 94, 0.05)',
        borderRadius: width,
    },
    content: { alignItems: 'center', width: '100%' },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(34, 197, 94, 0.2)',
        marginBottom: 25
    },
    title: { fontSize: 32, fontWeight: '900', color: '#fff', letterSpacing: 1 },
    subtitle: { fontSize: 15, color: '#94A3B8', textAlign: 'center', marginTop: 10, lineHeight: 22, marginBottom: 40 },
    highlight: { color: '#22C55E', fontWeight: 'bold' },

    inputContainer: { width: '100%', marginBottom: 25 },
    inputLabel: { color: '#64748B', fontSize: 12, fontWeight: 'bold', marginBottom: 10, marginLeft: 5, letterSpacing: 2 },
    input: {
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 20,
        color: "#fff",
        fontSize: 18,
        fontWeight: 'bold',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        textAlign: 'center',
        letterSpacing: 3
    },
    button: { width: '100%', height: 60, borderRadius: 20, overflow: 'hidden', elevation: 10, shadowColor: '#22C55E', shadowOpacity: 0.3, shadowRadius: 10 },
    btnGradient: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    buttonText: { color: "#fff", fontWeight: "900", fontSize: 16, letterSpacing: 1 },

    savedCard: {
        marginTop: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)'
    },
    savedTokenText: { color: "#64748B", fontSize: 13, fontStyle: 'italic' },
    footerNote: { color: '#475569', fontSize: 12, marginTop: 40, textAlign: 'center' }
});