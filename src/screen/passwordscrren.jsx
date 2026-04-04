import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import LinearGradient from "react-native-linear-gradient";
import { TextInput, Surface, Provider as PaperProvider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi";

const { width } = Dimensions.get("window");

export default function CreatePasswordScreen() {
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [errors, setErrors] = useState({});

  const { setlogin } = useContext(ChatContext);
  const navigation = useNavigation();

  // Branding Colors
  const primaryColor = "#6366F1"; // Modern Indigo
  const secondaryColor = "#A855F7"; // Purple

  const savePassword = async () => {
    if (!password.trim() || !verifyPassword.trim()) {
      setErrors({
        password: !password.trim() ? "Required" : null,
        verify: !verifyPassword.trim() ? "Required" : null,
      });
      return;
    }
    if (password !== verifyPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      await AsyncStorage.setItem("userPassword", password);
      await AsyncStorage.setItem("login", "true");
      Alert.alert("Success", "Security lock established.");
      setlogin(true);
      navigation.navigate("ChatList");
    } catch (e) {
      Alert.alert("Error", "Failed to save security key.");
    }
  };

  const skipPassword = async () => {
    await AsyncStorage.setItem("login", "true");
    setlogin(true);
    navigation.navigate("ChatList");
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

        <LinearGradient
          colors={["#0F172A", "#1E1E2E"]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* Security Header */}
              <View style={styles.header}>
                <View style={styles.iconGlow}>
                  <Icon name="shield-lock-outline" size={55} color="#fff" />
                </View>
                <Text style={styles.brandTitle}>SECURITY</Text>
                <Text style={styles.brandSubtitle}>Establish Your Access Key</Text>
              </View>

              {/* Glassmorphism Card */}
              <Surface style={styles.glassCard}>
                <Text style={styles.loginHeader}>App Lock Setup</Text>

                <TextInput
                  label="Enter Password"
                  mode="flat"
                  value={password}
                  secureTextEntry={!showPassword}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (errors.password) setErrors({ ...errors, password: null });
                  }}
                  error={!!errors.password}
                  left={<TextInput.Icon icon="form-textbox-password" color="#94A3B8" />}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? "eye-off" : "eye"}
                      color="#94A3B8"
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                  style={styles.inputStyle}
                  activeUnderlineColor={primaryColor}
                  textColor="#fff"
                />

                <TextInput
                  label="Verify Password"
                  mode="flat"
                  value={verifyPassword}
                  secureTextEntry={!showVerify}
                  onChangeText={(t) => {
                    setVerifyPassword(t);
                    if (errors.verify) setErrors({ ...errors, verify: null });
                  }}
                  error={!!errors.verify}
                  left={<TextInput.Icon icon="check-shield-outline" color="#94A3B8" />}
                  right={
                    <TextInput.Icon
                      icon={showVerify ? "eye-off" : "eye"}
                      color="#94A3B8"
                      onPress={() => setShowVerify(!showVerify)}
                    />
                  }
                  style={[styles.inputStyle, { marginTop: 10 }]}
                  activeUnderlineColor={primaryColor}
                  textColor="#fff"
                />

                {/* Create Button */}
                <TouchableOpacity activeOpacity={0.9} onPress={savePassword} style={styles.btnContainer}>
                  <LinearGradient
                    colors={[primaryColor, secondaryColor]}
                    style={styles.loginBtn}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Text style={styles.loginBtnText}>ACTIVATE LOCK</Text>
                  </LinearGradient>
                </TouchableOpacity>

                {/* Skip Button */}
                <TouchableOpacity style={styles.skipBtn} onPress={skipPassword}>
                  <Text style={styles.skipBtnText}>I'll setup later (Skip)</Text>
                </TouchableOpacity>
              </Surface>
            </ScrollView>
          </KeyboardAvoidingView>
        </LinearGradient>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center", padding: 25 },
  header: { alignItems: "center", marginBottom: 35 },
  iconGlow: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "rgba(99, 102, 241, 0.15)",
    justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.2)",
    marginBottom: 15,
  },
  brandTitle: { fontSize: 42, fontWeight: "900", color: "#fff", letterSpacing: 6 },
  brandSubtitle: { fontSize: 14, color: "rgba(255,255,255,0.6)", fontWeight: "400", textTransform: 'uppercase' },
  glassCard: {
    borderRadius: 35, padding: 30, width: "100%",
    backgroundColor: "rgba(30, 41, 59, 0.7)",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
    elevation: 10,
  },
  loginHeader: { fontSize: 22, fontWeight: "700", color: "#fff", marginBottom: 25, textAlign: "center" },
  inputStyle: { backgroundColor: "transparent", fontSize: 16 },
  btnContainer: { marginTop: 25 },
  loginBtn: { height: 60, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  loginBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold", letterSpacing: 2 },
  skipBtn: { marginTop: 20, alignItems: "center", padding: 10 },
  skipBtnText: { color: "rgba(255,255,255,0.5)", fontSize: 14, textDecorationLine: 'underline' },
});