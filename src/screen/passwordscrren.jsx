// import React, { useContext, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import Icon from "react-native-vector-icons/Ionicons";
// import { ChatContext } from "../component/contexapi";
// import { useNavigation } from "@react-navigation/native";

// export default function CreatePasswordScreen({ navigation }) {
//   const [password, setPassword] = useState("");
//   const [verifyPassword, setVerifyPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showVerify, setShowVerify] = useState(false);

//   let { setlogin } = useContext(ChatContext)

//   let navigationn = useNavigation()

//   const savePassword = async () => {
//     if (!password.trim() || !verifyPassword.trim()) {
//       Alert.alert("Error", "Please fill both fields");
//       return;
//     }
//     if (password !== verifyPassword) {
//       Alert.alert("Error", "Passwords do not match");
//       return;
//     }

//     await AsyncStorage.setItem("userPassword", password);
//     await AsyncStorage.setItem("login", "true");
//     Alert.alert("Success", "Password created successfully");
//     navigationn.navigate('ChatList')

//     setlogin(true)
//   };

//   return (
//     <View style={styles.bg}>
//       <KeyboardAvoidingView
//         style={styles.container}
//         behavior={Platform.OS === "ios" ? "padding" : undefined}
//       >
//         <View style={styles.card}>
//           <Text style={styles.title}>Create Password</Text>

//           {/* Password Input */}
//           <View style={styles.inputContainer}>
//             <TextInput
//               placeholder="Enter password"
//               placeholderTextColor="#AAA"
//               secureTextEntry={!showPassword}
//               style={styles.input}
//               value={password}
//               onChangeText={setPassword}
//             />
//             <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//               <Icon
//                 name={showPassword ? "eye-off" : "eye"}
//                 size={22}
//                 color="#888"
//               />
//             </TouchableOpacity>
//           </View>

//           {/* Verify Password */}
//           <View style={styles.inputContainer}>
//             <TextInput
//               placeholder="Verify password"
//               placeholderTextColor="#AAA"
//               secureTextEntry={!showVerify}
//               style={styles.input}
//               value={verifyPassword}
//               onChangeText={setVerifyPassword}
//             />
//             <TouchableOpacity onPress={() => setShowVerify(!showVerify)}>
//               <Icon
//                 name={showVerify ? "eye-off" : "eye"}
//                 size={22}
//                 color="#888"
//               />
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.button} onPress={savePassword}>
//             <Text style={styles.buttonText}>Create</Text>
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   bg: {
//     flex: 1,
//     backgroundColor: "#121212", // Solid dark background
//   },
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     padding: 20,
//   },
//   card: {
//     width: "100%",
//     backgroundColor: "#1E1E1E",
//     borderRadius: 20,
//     padding: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.3,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 10,
//     elevation: 6,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "bold",
//     color: "#fff",
//     marginBottom: 25,
//     textAlign: "center",
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#2B2B2B",
//     borderRadius: 12,
//     paddingHorizontal: 15,
//     marginBottom: 18,
//   },
//   input: {
//     flex: 1,
//     height: 50,
//     color: "#fff",
//   },
//   button: {
//     backgroundColor: "#0FBCF9",
//     paddingVertical: 14,
//     borderRadius: 15,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 17,
//     fontWeight: "bold",
//   },
// });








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
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { useNavigation } from "@react-navigation/native";

export default function CreatePasswordScreen({ navigation }) {
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  let { setlogin } = useContext(ChatContext);
  let navigationn = useNavigation();

  // ✅ Save password handler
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
    await AsyncStorage.setItem("login", "true");
    Alert.alert("Success", "Password created successfully");
    navigationn.navigate("ChatList");
    setlogin(true);
  };

  // ✅ Skip password handler
  const skipPassword = async () => {
    await AsyncStorage.setItem("login", "true"); // Optional: mark login
    navigationn.navigate("ChatList");
    setlogin(true);
  };

  return (
    <View style={styles.bg}>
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
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color="#888"
              />
            </TouchableOpacity>
          </View>

          {/* Verify Password */}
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

          {/* Create Button */}
          <TouchableOpacity style={styles.button} onPress={savePassword}>
            <Text style={styles.buttonText}>Create</Text>
          </TouchableOpacity>

          {/* Skip Button */}
          <TouchableOpacity style={styles.skipButton} onPress={skipPassword}>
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
