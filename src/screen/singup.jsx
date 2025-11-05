import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ImageBackground,
  ActivityIndicator,
  Image,
  useColorScheme,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { ChatContext } from "../component/contexapi";
import api from "../component/basaxiosapi";

// ✅ Static background image & optional logo
import bgImage from "../../assets/images/login.jpg"
import logo from "../../assets/images/login.jpg"

const Sing = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium, setlogied } = useContext(ChatContext);

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Min 6 chars";
    if (!confirmPassword) newErrors.confirmPassword = "Confirm password is required";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);
    const lowerUsername = username.toLowerCase();

    try {
      const { data } = await api.post("/singup", {
        username: lowerUsername,
        password,
      });
      console.log('carating user', data)

      if (data.token) await AsyncStorage.setItem("tokenn", data.token);
      if (data.user?.username) {
        await AsyncStorage.setItem("username", data.user.username);
        setMyUsername(data.user.username);
      }

      // ✅ Save premium info
      if (data.user?.premiumExpiry) {
        await AsyncStorage.setItem("premiumExpiry", data.user.premiumExpiry);
      }
      if (data.user?.isPremium !== undefined) {
        await AsyncStorage.setItem("isPremium", data.user.isPremium.toString());
        updatePremium(data.user.isPremium, data.user.premiumExpiry);
      }

      Alert.alert("✅ Signup successful! You got 2 days premium!");
      navigation.reset({ index: 0, routes: [{ name: "ChatList" }] });
      setlogied(true)

    } catch (error) {
      console.log(error);
      Alert.alert("❌ Signup failed", "Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View
          style={[
            styles.card,
            { backgroundColor: isDark ? "rgba(0,0,0,0.75)" : "rgba(255,255,255,0.9)" },
          ]}
        >
          <Image source={logo} style={styles.logo} />
          <Text style={[styles.title, { color: isDark ? "#fff" : "#0F172A" }]}>
            Create Account
          </Text>
          <Text style={[styles.subtitle, { color: isDark ? "#CBD5E1" : "#475569" }]}>
            Sign up to start chatting
          </Text>

          {/* Username */}
          <View style={styles.inputWrapper}>
            <Icon name="account-outline" size={22} color="#6B7280" style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.input, { color: isDark ? "#fff" : "#111827" }]}
              placeholder="Username"
              placeholderTextColor="#9CA3AF"
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
              }}
            />
          </View>
          {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

          {/* Password */}
          <View style={styles.inputWrapper}>
            <Icon name="lock-outline" size={22} color="#6B7280" style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.input, { color: isDark ? "#fff" : "#111827" }]}
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
              }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          {/* Confirm Password */}
          <View style={styles.inputWrapper}>
            <Icon name="lock-check-outline" size={22} color="#6B7280" style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.input, { color: isDark ? "#fff" : "#111827" }]}
              placeholder="Confirm Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errors.confirmPassword)
                  setErrors((prev) => ({ ...prev, confirmPassword: null }));
              }}
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <Icon
                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>
          {errors.confirmPassword && (
            <Text style={styles.errorText}>{errors.confirmPassword}</Text>
          )}

          {/* Signup Button */}
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.button, styles.altButton]}
            onPress={() => navigation.navigate("Login")}
            disabled={loading}
          >
            <Text style={[styles.buttonText, { color: "#0F172A" }]}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

    </KeyboardAvoidingView>
  );
};

export default Sing;

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    textAlign: "center",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 12,
    marginBottom: 16,
    width: "100%",
  },
  input: {
    flex: 1,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  button: {
    backgroundColor: "#2563EB",
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  altButton: {
    backgroundColor: "#fff",
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
