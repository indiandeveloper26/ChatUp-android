import React, { useContext, useState, useEffect } from "react";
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
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { useNavigation } from "@react-navigation/native";

export default function VerifyPasswordScreen({ navigation }) {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [savedPassword, setSavedPassword] = useState(null);

    const { setlogin } = useContext(ChatContext);
    const navigationn = useNavigation();

    // ✅ Fetch saved password on mount
    useEffect(() => {
        const getSavedPassword = async () => {
            const storedPassword = await AsyncStorage.getItem("userPassword");
            setSavedPassword(storedPassword);
        };
        getSavedPassword();
    }, []);

    // ✅ Verify password handler
    const verifyPassword = async () => {
        if (!password.trim()) {
            Alert.alert("Error", "Please enter your password");
            return;
        }

        if (password === savedPassword) {
            await AsyncStorage.setItem("login", "true");
            Alert.alert("Success", "Password verified successfully");
            setlogin(true);
            navigationn.navigate("ChatList");
        } else {
            Alert.alert("Error", "Password does not match");
        }
    };

    // ✅ Skip password verification
    const skipVerification = async () => {
        await AsyncStorage.setItem("login", "true");
        setlogin(true);
        navigationn.navigate("ChatList");
    };

    return (
        <View style={styles.bg}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View style={styles.card}>
                    <Text style={styles.title}>Verify Password</Text>

                    {/* Password Input */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            placeholder="Enter your password"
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

                    {/* Verify Button */}
                    <TouchableOpacity style={styles.button} onPress={verifyPassword}>
                        <Text style={styles.buttonText}>Verify</Text>
                    </TouchableOpacity>

                    {/* Skip Button */}
                    <TouchableOpacity style={styles.skipButton} onPress={skipVerification}>
                        <Text style={styles.skipText}>Skip</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    bg: {
        flex: 1,
        backgroundColor: "#121212",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },
    card: {
        width: "100%",
        backgroundColor: "#1E1E1E",
        borderRadius: 20,
        padding: 25,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 6,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 25,
        textAlign: "center",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#2B2B2B",
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 18,
    },
    input: {
        flex: 1,
        height: 50,
        color: "#fff",
    },
    button: {
        backgroundColor: "#0FBCF9",
        paddingVertical: 14,
        borderRadius: 15,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "bold",
    },
    skipButton: {
        marginTop: 15,
        alignItems: "center",
    },
    skipText: {
        color: "#0FBCF9",
        fontSize: 16,
        fontWeight: "bold",
    },
});
