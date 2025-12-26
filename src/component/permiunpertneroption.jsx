import React, { useContext } from "react";
import {
    View, Text, StyleSheet, TouchableOpacity, ToastAndroid, Alert, ScrollView
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ChatContext } from "../component/contexapi";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function PremiumPartnerScreen({ route }) {
    const { updatePremium } = useContext(ChatContext);
    const { user } = route.params; // Partner user ka data route se aayega


    let navigation = useNavigation()
    const handlePayment = async () => {
        navigation.navigate('Payment', { 'myUsername': user })

    };

    const handleToken = async () => {
        navigation.navigate('chooseperimuntoken', { 'user': user })
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <LinearGradient colors={['#FF6F61', '#DE4313']} style={styles.header}>
                <Text style={styles.headerText}>Activate Premium</Text>
                <Text style={styles.subText}>for your partner    <Text style={{ fontSize: 22, fontWeight: "bold" }}>{user}</Text></Text>
                <Text style={styles.partnerName}>{user.username}</Text>
            </LinearGradient>

            <View style={styles.buttonsContainer}>
                <TouchableOpacity onPress={handlePayment} style={styles.buttonWrapper}>
                    <LinearGradient colors={['#FF6F61', '#FF3D00']} style={styles.button}>
                        <Text style={styles.buttonText}>Premium via Payment</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleToken} style={styles.buttonWrapper}>
                    <LinearGradient colors={['#22C55E', '#16A34A']} style={styles.button}>
                        <Text style={styles.buttonText}>Premium via Token</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            <Text style={styles.note}>
                ⚡ Premium will be active for 30 days from activation.
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#F7F7F7"
    },
    header: {
        width: "100%",
        borderRadius: 15,
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: "center",
        marginBottom: 40,
        elevation: 5
    },
    headerText: { fontSize: 24, fontWeight: "700", color: "#fff" },
    subText: { fontSize: 16, color: "#FFE5D9", marginTop: 5 },
    partnerName: { fontSize: 20, fontWeight: "600", color: "#FFF", marginTop: 10 },

    buttonsContainer: {
        width: "100%",
        alignItems: "center"
    },
    buttonWrapper: {
        width: "90%",
        marginVertical: 10,
        borderRadius: 12,
        elevation: 4
    },
    button: {
        paddingVertical: 18,
        alignItems: "center",
        borderRadius: 12
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700"
    },
    note: {
        marginTop: 30,
        fontSize: 14,
        color: "#555",
        textAlign: "center"
    }
});
