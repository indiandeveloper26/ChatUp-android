import React, { useState, useEffect, useContext } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ToastAndroid,
    Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatContext } from "../component/contexapi";
import api from "./basaxiosapi";
import { useRoute } from "@react-navigation/native";

export default function TokenPremiumScreen() {
    const { updatePremium } = useContext(ChatContext);
    const [tokenInput, setTokenInput] = useState("");
    const [savedToken, setSavedToken] = useState("");

    let router = useRoute()

    let { user } = router.params

    console.log('user', user)

    useEffect(() => {
        const loadToken = async () => {
            const t = await AsyncStorage.getItem("userToken");
            if (t) setSavedToken(t);
        };
        loadToken();
    }, []);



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
                "token/verify", // ⬅️ localhost mat use karo on real device
                {
                    username: user,
                    token: tokenInput.trim(),
                },
                {
                    headers: { "Content-Type": "application/json" },
                    timeout: 10000,
                }
            );

            const data = res.data;

            console.log('data', res)

            if (!data?.success) {
                Alert.alert("Failed", data.message || "Invalid token");
                return;
            }

            // ✅ update premium (Context)
            await updatePremium(true, data.premiumExpiry);

            // ✅ save token locally
            await AsyncStorage.setItem("userToken", tokenInput.trim());

            ToastAndroid.show("🎉 Premium Activated!", ToastAndroid.LONG);
            setTokenInput("");

        } catch (err) {
            console.log("Token verify error:", err?.response?.data || err.message);
            Alert.alert(
                "Error",
                err?.response?.data?.message || "Server error"
            );
        }
    };



    return (
        <View style={styles.container}>
            <Text style={styles.title}>Activate Premium</Text>
            <Text style={styles.subtitle}>
                Enter your token to activate premium access for 1 month.
            </Text>

            <TextInput
                placeholder="Enter token here"
                value={tokenInput}
                onChangeText={setTokenInput}
                style={styles.input}
                placeholderTextColor="#aaa"
            />

            <TouchableOpacity style={styles.button} onPress={handleActivate}>
                <Text style={styles.buttonText}>Activate Premium</Text>
            </TouchableOpacity>

            {savedToken ? (
                <Text style={styles.savedTokenText}>
                    Your saved token: {savedToken.slice(0, 4)}****{savedToken.slice(-4)}
                </Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: { fontSize: 28, fontWeight: "700", color: "#FFD700", marginBottom: 10 },
    subtitle: { fontSize: 16, color: "#ccc", textAlign: "center", marginBottom: 30 },
    input: {
        width: "100%",
        backgroundColor: "#1F1F1F",
        padding: 15,
        borderRadius: 10,
        color: "#fff",
        marginBottom: 20,
    },
    button: {
        backgroundColor: "#22C55E",
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 10,
        width: "100%",
        alignItems: "center",
    },
    buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
    savedTokenText: { color: "#aaa", marginTop: 20, fontSize: 14 },
});
