




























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























import React, { useContext, useEffect, useState } from "react";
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
  useColorScheme,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi.jsx";
import api from "../component/basaxiosapi.jsx";

// ✅ Import your static background image
import bgImage from "../../assets/images/login.jpg"; // put your image in /assets folder

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, login, setlogin, updatePremium } = useContext(ChatContext);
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

    console.log('login')
    if (!validate()) return;
    setLoading(true);
    const lowerUsername = username.toLowerCase();

    try {
      const { data } = await api.post("/log", {
        username: lowerUsername,
        password,
      });
      console.log(data)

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

      Alert.alert("✅ Login Successful!");
      navigation.navigate('createpassword')
      // setlogin(true)


    } catch (err) {
      console.log(err);
      Alert.alert("❌ Invalid username or password");
    } finally {
      setLoading(false);
    }
  };




  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Glass Login Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: isDark ? "rgba(0,0,0,0.75)" : "rgba(255,255,255,0.9)" },
          ]}
        >
          <Image
            source={require("../../assets/images/login.jpg")} // optional logo
            style={styles.logo}
          />

          <Text
            style={[
              styles.title,
              { color: isDark ? "#fff" : "#0F172A" },
            ]}
          >
            Welcome 👋
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: isDark ? "#CBD5E1" : "#475569" },
            ]}
          >
            Sign in to continue chatting
          </Text>

          {/* Username Field */}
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

          {/* Password Field */}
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

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          {/* Signup Button */}
          <TouchableOpacity
            style={[styles.button, styles.signupButton]}
            onPress={() => navigation.navigate("Sing")}
          >
            <Text style={[styles.buttonText, { color: "#0F172A" }]}>
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

    </KeyboardAvoidingView>
  );
};

export default Login;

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
    width: 120,
    height: 120,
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
  signupButton: {
    backgroundColor: "#fff",
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
