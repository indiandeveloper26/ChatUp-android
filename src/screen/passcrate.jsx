import React, { useState } from "react";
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

export default function CreatePasswordScreen({ navigation }) {
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  const savePassword = async () => {
    if (!password || !verifyPassword) {
      Alert.alert("Error", "Please fill both fields");
      return;
    }
    if (password !== verifyPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    await AsyncStorage.setItem("userPassword", password);
    Alert.alert("Success", "Password created successfully");
    navigation.replace("EnterPassword"); // next screen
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
        <Text style={styles.title}>Create Password</Text>

        {/* Password Input */}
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

        {/* Verify Password Input */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Verify password"
            placeholderTextColor="#AAA"
            secureTextEntry={!showVerify}
            style={styles.input}
            value={verifyPassword}
            onChangeText={setVerifyPassword}
          />
          <TouchableOpacity onPress={() => setShowVerify(!showVerify)}>
            <Icon
              name={showVerify ? "eye-off" : "eye"}
              size={22}
              color="#888"
            />
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.button} onPress={savePassword}>
          <LinearGradient
            colors={["#FF6B6B", "#FFD93D"]}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Create Password</Text>
          </LinearGradient>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  button: {
    marginTop: 20,
    borderRadius: 30,
    overflow: "hidden",
  },
  gradientButton: {
    paddingVertical: 15,
    alignItems: "center",
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
