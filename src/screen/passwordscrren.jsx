import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";

export default function CreatePasswordScreen({ navigation }) {
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  const savePassword = async () => {
    if (!password.trim() || !verifyPassword.trim()) {
      Alert.alert("Error", "Please fill both fields");
      return;
    }
    if (password !== verifyPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    await AsyncStorage.setItem("userPassword", password);
    Alert.alert("Success", "Password created successfully");
    navigation.replace("EnterPassword"); // Navigate to next screen
  };

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" }}
      style={styles.bg}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.card}>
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
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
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
            <TouchableOpacity
              onPress={() => setShowVerify(!showVerify)}
            >
              <Icon
                name={showVerify ? "eye-off" : "eye"}
                size={22}
                color="#888"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={savePassword}>
            <Text style={styles.buttonText}>Create</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, resizeMode: "cover" },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  card: {
    width: "100%",
    backgroundColor: "#1F1F1F",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
    backgroundColor: "#2A2A2A",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 50,
    color: "#fff",
    fontSize: 16,
  },
  button: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 20,
    backgroundColor: "#0FBCF9",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#0FBCF9",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
