




























// import React, { useContext, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   ActivityIndicator,
//   useColorScheme,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { ChatContext } from '../component/contexapi.jsx';
// import api from '../component/basaxiosapi.jsx';

// const Login = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const navigation = useNavigation();
//   const { setMyUsername, logied, setlogied, updatePremium } = useContext(ChatContext);

//   const styles = StyleSheet.create({
//     container: {
//       flexGrow: 1,
//       justifyContent: 'center',
//       padding: 24,
//       backgroundColor: '#000', // Pure black background
//     },
//     title: {
//       fontSize: 34,
//       fontWeight: 'bold',
//       color: '#fff',
//       marginBottom: 32,
//       alignSelf: 'center',
//     },
//     inputWrapper: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: 'rgba(255,255,255,0.1)',
//       borderRadius: 12,
//       borderWidth: 1.5,
//       borderColor: 'rgba(255,255,255,0.2)',
//       paddingHorizontal: 16,
//       marginBottom: 20,
//     },
//     input: {
//       flex: 1,
//       paddingVertical: Platform.OS === 'ios' ? 16 : 12,
//       color: '#fff',
//     },
//     errorText: {
//       color: '#ff5252',
//       fontSize: 13,
//       marginBottom: 8,
//       marginLeft: 4,
//     },
//     button: {
//       backgroundColor: 'rgba(255,255,255,0.1)',
//       paddingVertical: 16,
//       borderRadius: 12,
//       alignItems: 'center',
//       marginTop: 8,
//       borderWidth: 1.2,
//       borderColor: '#fff',
//     },
//     buttonAlt: {
//       backgroundColor: 'rgba(255,255,255,0.2)',
//       marginTop: 12,
//     },
//     buttonText: {
//       color: '#fff',
//       fontWeight: '700',
//       fontSize: 16,
//     },
//   });

//   const validate = () => {
//     const newErrors = {};
//     if (!username.trim()) newErrors.username = 'Username is required';
//     if (!password) newErrors.password = 'Password is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleLogin = async () => {
//     if (!validate()) return;
//     setLoading(true);
//     const lowerUsername = username.toLowerCase();

//     try {
//       const { data } = await api.post('/log', {
//         username: lowerUsername,
//         password,
//       });

//       console.log(data)

//       if (data.token) await AsyncStorage.setItem('tokenn', data.token);
//       if (data.user?.username) {
//         await AsyncStorage.setItem('username', data.user.username);
//         setMyUsername(data.user.username);
//       }

//       if (data.userdata) {
//         if (data.userdata.premiumExpiry) {
//           await AsyncStorage.setItem('premiumExpiry', data.userdata.premiumExpiry);
//         }
//         if (data.userdata.isPremium !== undefined) {
//           await AsyncStorage.setItem('isPremium', data.userdata.isPremium.toString());
//           updatePremium(data.userdata.isPremium, data.userdata.premiumExpiry);
//         }
//       }

//       Alert.alert('✅ Login Successful!');
//       setlogied(true)
//       navigation.replace("ChatList");
//     } catch (err) {
//       console.log(err);
//       Alert.alert('❌ Invalid username or password');
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.container}
//         keyboardShouldPersistTaps="handled"
//       >
//         {/* <Text style={styles.title}>Welcome Back 👋</Text> */}
//         <Text style={styles.title}>Welcome  to login 👋</Text>
//         {/* Username */}
//         <View style={styles.inputWrapper}>
//           <Icon
//             name="account-outline"
//             size={22}
//             color="#fff"
//             style={{ marginRight: 8 }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Username"
//             placeholderTextColor="#aaa"
//             value={username}
//             onChangeText={(text) => {
//               setUsername(text);
//               if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
//             }}
//           />
//         </View>
//         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

//         {/* Password */}
//         <View style={styles.inputWrapper}>
//           <Icon
//             name="lock-outline"
//             size={22}
//             color="#fff"
//             style={{ marginRight: 8 }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             placeholderTextColor="#aaa"
//             secureTextEntry={!showPassword}
//             value={password}
//             onChangeText={(text) => {
//               setPassword(text);
//               if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
//             }}
//           />
//           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//             <Icon
//               name={showPassword ? 'eye-off-outline' : 'eye-outline'}
//               size={22}
//               color="#fff"
//             />
//           </TouchableOpacity>
//         </View>
//         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

//         {/* Login Button */}
//         <TouchableOpacity
//           style={[styles.button, loading && { opacity: 0.6 }]}
//           onPress={handleLogin}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.buttonText}>Login</Text>
//           )}
//         </TouchableOpacity>

//         {/* Signup Button */}
//         <TouchableOpacity
//           style={[styles.button, styles.buttonAlt]}
//           onPress={() => navigation.navigate('Sin')}
//         >
//           <Text style={styles.buttonText}>Create Account</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Login;





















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
  ActivityIndicator,
  useColorScheme,
  Image,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi.jsx";
import api from "../component/basaxiosapi.jsx";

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

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    const lowerUsername = username.toLowerCase();

    try {
      const { data } = await api.post("/log", {
        username: lowerUsername,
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

      navigation.navigate('createpassword');
    } catch (err) {
      Alert.alert("Error", "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: isDark ? "#0F172A" : "#F8FAFC" }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        <View style={styles.headerSection}>
          <Image
            source={require("../../assets/images/login.jpg")}
            style={styles.logo}
          />
          <Text style={[styles.title, { color: isDark ? "#F8FAFC" : "#1E293B" }]}>Welcome Back</Text>
          <Text style={[styles.subtitle, { color: isDark ? "#94A3B8" : "#64748B" }]}>
            Sign in to continue your conversations
          </Text>
        </View>

        <View style={[styles.formCard, { backgroundColor: isDark ? "#1E293B" : "#FFFFFF" }]}>
          {/* Username Field */}
          <Text style={[styles.label, { color: isDark ? "#CBD5E1" : "#475569" }]}>Username</Text>
          <View style={[styles.inputWrapper, {
            backgroundColor: isDark ? "#0F172A" : "#F1F5F9",
            borderColor: errors.username ? "#EF4444" : "transparent"
          }]}>
            <Icon name="account-circle-outline" size={20} color="#64748B" />
            <TextInput
              style={[styles.input, { color: isDark ? "#F8FAFC" : "#1E293B" }]}
              placeholder="Enter your username"
              placeholderTextColor="#94A3B8"
              value={username}
              autoCapitalize="none"
              onChangeText={(text) => {
                setUsername(text);
                if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
              }}
            />
          </View>
          {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

          {/* Password Field */}
          <Text style={[styles.label, { color: isDark ? "#CBD5E1" : "#475569" }, { marginTop: 12 }]}>Password</Text>
          <View style={[styles.inputWrapper, {
            backgroundColor: isDark ? "#0F172A" : "#F1F5F9",
            borderColor: errors.password ? "#EF4444" : "transparent"
          }]}>
            <Icon name="lock-open-outline" size={20} color="#64748B" />
            <TextInput
              style={[styles.input, { color: isDark ? "#F8FAFC" : "#1E293B" }]}
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
              }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="#64748B"
              />
            </TouchableOpacity>
          </View>
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          {/* Login Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.loginBtn, loading && { opacity: 0.8 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginBtnText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={{ color: isDark ? "#94A3B8" : "#64748B" }}>New here? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Sing")}>
              <Text style={styles.signupText}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 24,
    justifyContent: "center",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 24,
    marginBottom: 20,
    backgroundColor: '#ddd'
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    marginTop: 8,
    textAlign: "center",
  },
  formCard: {
    borderRadius: 24,
    padding: 20,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    // Elevation for Android
    elevation: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    height: 56,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  loginBtn: {
    backgroundColor: "#3B82F6",
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  signupText: {
    color: "#3B82F6",
    fontWeight: "bold",
  },
});