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

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium } = useContext(ChatContext);
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const primaryColor = "#6366F1";
  const secondaryColor = "#A855F7";

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      setErrors({
        username: !username.trim() ? "Username is required" : null,
        password: !password ? "Password is required" : null,
      });
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/log", {
        username: username.toLowerCase().trim(),
        password,
      });

      if (data.token) await AsyncStorage.setItem("tokenn", data.token);
      if (data.user?.username) {
        await AsyncStorage.setItem("username", data.user.username);
        setMyUsername(data.user.username);
      }

      if (data.userdata) {
        if (data.userdata.premiumExpiry)
          await AsyncStorage.setItem("premiumExpiry", data.userdata.premiumExpiry);
        if (data.userdata.isPremium !== undefined) {
          await AsyncStorage.setItem("isPremium", data.userdata.isPremium.toString());
          updatePremium(data.userdata.isPremium, data.userdata.premiumExpiry);
        }
      }
      navigation.navigate("createpassword");
    } catch (err) {
      Alert.alert("Login Failed", "Invalid credentials. Please check and try again.");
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
              {/* Top Section - Changed CodeFlux to LOGIN */}
              <View style={styles.header}>
                <View style={styles.iconGlow}>
                  <Icon name="lock-open-variant-outline" size={50} color="#fff" />
                </View>
                <Text style={styles.brandTitle}>LOGIN</Text>
                <Text style={styles.brandSubtitle}>Secure Terminal Access</Text>
              </View>

              {/* Form Card */}
              <Surface
                style={[
                  styles.glassCard,
                  { backgroundColor: isDark ? "rgba(30, 41, 59, 0.7)" : "rgba(255, 255, 255, 0.25)" }
                ]}
              >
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

                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={handleLogin}
                  disabled={loading}
                  style={styles.btnContainer}
                >
                  <LinearGradient
                    colors={[primaryColor, secondaryColor]}
                    style={styles.loginBtn}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginBtnText}>SIGN IN</Text>}
                  </LinearGradient>
                </TouchableOpacity>

                <View style={styles.footer}>
                  <Text style={{ color: "rgba(255,255,255,0.7)" }}>Don't have an account?</Text>
                  <TouchableOpacity onPress={() => navigation.navigate("Sing")}>
                    <Text style={styles.signupText}> Create One</Text>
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

export default Login;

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