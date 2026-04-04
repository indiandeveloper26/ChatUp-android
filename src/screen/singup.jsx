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
  ActivityIndicator,
  useColorScheme,
  StatusBar,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import LinearGradient from "react-native-linear-gradient";
import { TextInput, Surface, Provider as PaperProvider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi.jsx";
import api from "../component/basaxiosapi.jsx";

const { width } = Dimensions.get("window");

const Sing = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium } = useContext(ChatContext);
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const primaryColor = "#6366F1";
  const secondaryColor = "#A855F7";

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Min 6 characters";
    if (!confirmPassword) newErrors.confirmPassword = "Confirm your password";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      const { data } = await api.post("/singup", {
        username: username.toLowerCase().trim(),
        password,
      });

      if (data.token) await AsyncStorage.setItem("tokenn", data.token);
      if (data.user?.username) {
        await AsyncStorage.setItem("username", data.user.username);
        setMyUsername(data.user.username);
      }

      if (data.user?.premiumExpiry) {
        await AsyncStorage.setItem("premiumExpiry", data.user.premiumExpiry);
      }
      if (data.user?.isPremium !== undefined) {
        await AsyncStorage.setItem("isPremium", data.user.isPremium.toString());
        updatePremium(data.user.isPremium, data.user.premiumExpiry);
      }

      Alert.alert("Success", "Signup successful! Welcome.");
      navigation.navigate("createpassword");
    } catch (error) {
      Alert.alert("Signup Failed", "Could not create account. Try another username.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

        <LinearGradient
          colors={isDark ? ["#0F172A", "#1E1E2E"] : ["#4F46E5", "#7C3AED", "#C026D3"]}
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
              {/* Header Section - Matching Login */}
              <View style={styles.header}>
                <View style={styles.iconGlow}>
                  <Icon name="account-plus-outline" size={50} color="#fff" />
                </View>
                <Text style={styles.brandTitle}>JOIN</Text>
                <Text style={styles.brandSubtitle}>Create Your Secure Account</Text>
              </View>

              {/* Signup Card */}
              <Surface
                style={[
                  styles.glassCard,
                  { backgroundColor: isDark ? "rgba(30, 41, 59, 0.7)" : "rgba(255, 255, 255, 0.25)" }
                ]}
              >
                {/* Username Input */}
                <TextInput
                  label="Username"
                  mode="flat"
                  value={username}
                  onChangeText={(t) => {
                    setUsername(t);
                    if (errors.username) setErrors({ ...errors, username: null });
                  }}
                  error={!!errors.username}
                  left={<TextInput.Icon icon="account-outline" color={isDark ? "#94A3B8" : "#fff"} />}
                  style={styles.inputStyle}
                  activeUnderlineColor={isDark ? primaryColor : "#fff"}
                  textColor="#fff"
                  placeholderTextColor="rgba(255,255,255,0.6)"
                />
                {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

                {/* Password Input */}
                <TextInput
                  label="Password"
                  mode="flat"
                  value={password}
                  secureTextEntry={!showPassword}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (errors.password) setErrors({ ...errors, password: null });
                  }}
                  error={!!errors.password}
                  left={<TextInput.Icon icon="lock-outline" color={isDark ? "#94A3B8" : "#fff"} />}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? "eye-off" : "eye"}
                      color={isDark ? "#94A3B8" : "#fff"}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                  style={styles.inputStyle}
                  activeUnderlineColor={isDark ? primaryColor : "#fff"}
                  textColor="#fff"
                />
                {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                {/* Confirm Password Input */}
                <TextInput
                  label="Confirm Password"
                  mode="flat"
                  value={confirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  onChangeText={(t) => {
                    setConfirmPassword(t);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
                  }}
                  error={!!errors.confirmPassword}
                  left={<TextInput.Icon icon="lock-check-outline" color={isDark ? "#94A3B8" : "#fff"} />}
                  right={
                    <TextInput.Icon
                      icon={showConfirmPassword ? "eye-off" : "eye"}
                      color={isDark ? "#94A3B8" : "#fff"}
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    />
                  }
                  style={styles.inputStyle}
                  activeUnderlineColor={isDark ? primaryColor : "#fff"}
                  textColor="#fff"
                />
                {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

                {/* Signup Button */}
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={handleSignup}
                  disabled={loading}
                  style={styles.btnContainer}
                >
                  <LinearGradient
                    colors={[primaryColor, secondaryColor]}
                    style={styles.loginBtn}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginBtnText}>CREATE ACCOUNT</Text>}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Navigation to Login */}
                <View style={styles.footer}>
                  <Text style={{ color: "rgba(255,255,255,0.7)" }}>Already have an account?</Text>
                  <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                    <Text style={styles.signupText}> Sign In</Text>
                  </TouchableOpacity>
                </View>
              </Surface>
            </ScrollView>
          </KeyboardAvoidingView>
        </LinearGradient>
      </View>
    </PaperProvider>
  );
};

export default Sing;

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center", padding: 25 },
  header: { alignItems: "center", marginBottom: 30 },
  iconGlow: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.2)",
    marginBottom: 15,
  },
  brandTitle: { fontSize: 48, fontWeight: "900", color: "#fff", letterSpacing: 5 },
  brandSubtitle: { fontSize: 14, color: "rgba(255,255,255,0.6)", fontWeight: "400", textTransform: 'uppercase', letterSpacing: 2 },
  glassCard: {
    borderRadius: 35, padding: 30, width: "100%",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.15)",
    overflow: "hidden", elevation: 12,
  },
  inputStyle: { marginBottom: 5, backgroundColor: "transparent", fontSize: 16 },
  errorText: { color: "#FFAAAA", fontSize: 12, marginBottom: 10, marginLeft: 5 },
  btnContainer: { marginTop: 25 },
  loginBtn: { height: 60, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  loginBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold", letterSpacing: 2 },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 30 },
  signupText: { color: "#fff", fontWeight: "900", textDecorationLine: "underline" },
});