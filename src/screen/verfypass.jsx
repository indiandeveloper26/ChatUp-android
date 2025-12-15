import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

export default function VerifyPasswordScreen({ navigation }) {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [storedPassword, setStoredPassword] = useState("");

    useEffect(() => {
        const getPassword = async () => {
            const savedPassword = await AsyncStorage.getItem("userPassword");
            setStoredPassword(savedPassword || "");
        };
        getPassword();
    }, []);

    const verifyPassword = () => {
        if (!password) {
            Alert.alert("Error", "Please enter your password");
            return;
        }
        if (password === storedPassword) {
            Alert.alert("Success", "Password verified!");
            navigation.replace("ChatList"); // next screen after verification
        } else {
            Alert.alert("Error", "Password is incorrect");
        }
    };

    return (
        <LinearGradient
            colors={["#1F1C2C", "#928DAB"]}
            style={styles.container}
        >
            <KeyboardAvoidingView
                style={styles.innerContainer}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <Text style={styles.title}>Verify Password</Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Enter password"
                        placeholderTextColor="#AAA"
                        secureTextEntry={!showPassword}
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Icon
                            name={showPassword ? "eye-off" : "eye"}
                            size={22}
                            color="#888"
                        />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.button} onPress={verifyPassword}>
                    <LinearGradient
                        colors={["#FF6B6B", "#FFD93D"]}
                        style={styles.gradientButton}
                    >
                        <Text style={styles.buttonText}>Verify</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    innerContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 25,
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 40,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#2C2C38",
        paddingHorizontal: 15,
        borderRadius: 20,
        marginBottom: 20,
        height: 55,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 8,
        elevation: 5,
    },
    input: {
        flex: 1,
        color: "#fff",
        fontSize: 16,
    },
    button: { marginTop: 20, borderRadius: 30, overflow: "hidden" },
    gradientButton: {
        paddingVertical: 15,
        alignItems: "center",
        borderRadius: 30,
    },
    buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
});
