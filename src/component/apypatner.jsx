import React, { useState, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    TextInput,
    Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import RazorpayCheckout from "react-native-razorpay";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi.jsx";
import api from "./basaxiosapi.jsx";

export default function paypatner({ route }) {
    const [loading, setLoading] = useState(false);
    const [tokenModal, setTokenModal] = useState(false);
    const [tokenInput, setTokenInput] = useState("");
    const { updatePremium, myUsername } = useContext(ChatContext);

    const { userId } = route.params;
    console.log('paypatner', userId)

    // ✅ Razorpay Online Payment
    const handleUPIPayment = async () => {
        try {
            setLoading(true);
            const res = await api.post("/pyment/order", { amount: 2500 }); // ₹25
            const order = res.data;

            const options = {
                description: "Premium Membership",
                image: "https://yourapp.com/logo.png",
                currency: "INR",
                key: "rzp_test_Raxrq2Oolz0F21",
                amount: order.amount,
                order_id: order.id || order._id,
                name: "My App Premium",
                prefill: {
                    email: "test@example.com",
                    contact: "9569415328",
                    name: userId,
                },
                notes: { username: userId },
                theme: { color: "#FF6F61" },
            };

            RazorpayCheckout.open(options)
                .then(async (paymentData) => {
                    const verify = await api.post("/pyment/verify", {
                        razorpay_order_id: paymentData.razorpay_order_id,
                        razorpay_payment_id: paymentData.razorpay_payment_id,
                        razorpay_signature: paymentData.razorpay_signature,
                        username: userId,
                    });

                    const data = verify.data;
                    await AsyncStorage.setItem("isPremium", "true");
                    await AsyncStorage.setItem("premiumExpiry", data.premiumUntil.toString());
                    updatePremium(true, data.premiumUntil);

                    Alert.alert("✅ Premium Activated!", `Valid till: ${data.premiumUntil}`);
                })
                .catch((err) => {
                    console.log("Payment Failed:", err);
                    Alert.alert("❌ Payment Cancelled", err.error || "User cancelled");
                });
        } catch (err) {
            console.log("Error creating order:", err);
            Alert.alert("❌ Error", "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // ✅ Token Payment
    const handleTokenPayment = async () => {
        console.log('this tioken', tokenInput)
        if (!tokenInput.trim()) return Alert.alert("⚠️ Enter a valid token");

        try {
            setLoading(true);
            const res = await api.post("/tokenpayverify", {
                tokenn: tokenInput.trim(),
                username: userId,
            });
            console.log(res.data.active)


        } catch (err) {
            console.log("Token error:", err);
            Alert.alert("❌ Error", "Invalid or expired token.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <LinearGradient colors={["#FF6F61", "#DE4313"]} style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Unlock Premium Access</Text>
                <Text style={styles.subtitle}>
                    Get full access to exclusive features and remove all limits 🚀
                </Text>

                {/* 🔹 Option 1: UPI Payment */}
                <TouchableOpacity
                    style={[styles.optionCard, { borderColor: "#FF6F61" }]}
                    onPress={handleUPIPayment}
                    disabled={loading}
                >
                    <Icon name="wallet" size={28} color="#FF6F61" />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={styles.optionTitle}>Pay via UPI</Text>
                        <Text style={styles.optionDesc}>Instant Razorpay payment (₹25)</Text>
                    </View>
                    {loading ? (
                        <ActivityIndicator color="#FF6F61" />
                    ) : (
                        <Icon name="chevron-forward" size={22} color="#FF6F61" />
                    )}
                </TouchableOpacity>

                {/* 🔹 Option 2: Token Redeem */}
                <TouchableOpacity
                    style={[styles.optionCard, { borderColor: "#3B82F6" }]}
                    onPress={() => setTokenModal(true)}
                >
                    <Icon name="key" size={28} color="#3B82F6" />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={styles.optionTitle}>Activate via Token</Text>
                        <Text style={styles.optionDesc}>Use a premium token to unlock access {`your patner ${userId}`}</Text>
                    </View>
                    <Icon name="chevron-forward" size={22} color="#3B82F6" />
                </TouchableOpacity>

                <Text style={styles.username}>Logged in as: {myUsername}</Text>
            </View>

            {/* 🔹 Token Modal */}
            <Modal visible={tokenModal} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Enter Premium Token</Text>
                        <TextInput
                            value={tokenInput}
                            onChangeText={setTokenInput}
                            placeholder="Enter token code"
                            placeholderTextColor="#aaa"
                            style={styles.input}
                        />

                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={handleTokenPayment}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.modalButtonText}>Activate Now</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setTokenModal(false)}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },

    card: {
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 25,
        width: "88%",
        elevation: 8,
    },

    title: {
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center",
        color: "#222",
    },

    subtitle: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        marginVertical: 10,
        lineHeight: 20,
    },

    optionCard: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1.5,
        borderRadius: 15,
        padding: 14,
        marginVertical: 10,
        backgroundColor: "#fff",
    },

    optionTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111",
    },

    optionDesc: {
        fontSize: 12,
        color: "#666",
    },

    username: {
        textAlign: "center",
        marginTop: 15,
        fontSize: 13,
        color: "#888",
    },

    // 🔹 Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalBox: {
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 25,
        width: "85%",
        alignItems: "center",
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 12,
        color: "#111",
    },

    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 10,
        fontSize: 15,
        color: "#333",
        marginBottom: 15,
        textAlign: "center",
    },

    modalButton: {
        backgroundColor: "#3B82F6",
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 50,
        width: "100%",
        alignItems: "center",
    },

    modalButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },

    cancelText: {
        marginTop: 10,
        color: "#999",
        fontSize: 14,
    },
});
