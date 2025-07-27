// // import React, { useState } from 'react';
// // import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // export default function passcrate({ navigation }) {
// //   const [password, setPassword] = useState('');
// //   const [confirmPassword, setConfirmPassword] = useState('');
// //   const [error, setError] = useState('');

// //   const handleSavePassword = async () => {
// //     if (password.length < 4) {
// //       setError('Password must be at least 4 characters');
// //       return;
// //     }

// //     if (password !== confirmPassword) {
// //       setError('Passwords do not match');
// //       return;
// //     }

// //     try {
// //       await AsyncStorage.setItem('userpassword', password);
// //       Alert.alert('Success', 'Password saved successfully');
// //       navigation.replace('ChatList'); // jaise tumhara verify screen hai
// //     } catch (err) {
// //       console.error(err);
// //       setError('Failed to save password');
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.label}>Create Password:</Text>
// //       <TextInput
// //         style={styles.input}
// //         secureTextEntry
// //         value={password}
// //         onChangeText={setPassword}
// //         placeholder="Enter new password"
// //       />

// //       <Text style={styles.label}>Confirm Password:</Text>
// //       <TextInput
// //         style={styles.input}
// //         secureTextEntry
// //         value={confirmPassword}
// //         onChangeText={setConfirmPassword}
// //         placeholder="Re-enter password"
// //       />

// //       {error.length > 0 && <Text style={styles.error}>{error}</Text>}

// //       <Button title="Save Password" onPress={handleSavePassword} />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     padding: 20,
// //   },
// //   label: {
// //     marginBottom: 6,
// //     fontWeight: 'bold',
// //   },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: '#aaa',
// //     borderRadius: 8,
// //     padding: 12,
// //     marginBottom: 16,
// //   },
// //   error: {
// //     color: 'red',
// //     marginBottom: 12,
// //   },
// // });

























// import React, { useState } from 'react';
// import {
//   View,
//   TextInput,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   useColorScheme,
//   Platform,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function Passcrate({ navigation }) {
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [error, setError] = useState('');

//   const scheme = useColorScheme();
//   const isDark = scheme === 'dark';

//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       justifyContent: 'center',
//       padding: 24,
//       backgroundColor: isDark ? '#121212' : '#f9f9f9',
//     },
//     label: {
//       marginBottom: 8,
//       fontSize: 16,
//       fontWeight: '600',
//       color: isDark ? '#ffffff' : '#333333',
//     },
//     input: {
//       backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
//       color: isDark ? '#ffffff' : '#000000',
//       borderRadius: 10,
//       paddingHorizontal: 16,
//       paddingVertical: Platform.OS === 'ios' ? 14 : 12,
//       marginBottom: 16,
//       borderWidth: 1.5,
//       borderColor: isDark ? '#333333' : '#cccccc',
//     },
//     error: {
//       color: '#ff6b6b',
//       marginBottom: 12,
//       fontSize: 13,
//     },
//     button: {
//       backgroundColor: isDark ? '#bb86fc' : '#6200ee',
//       paddingVertical: 16,
//       borderRadius: 12,
//       alignItems: 'center',
//       marginTop: 10,
//     },
//     buttonText: {
//       color: '#ffffff',
//       fontSize: 16,
//       fontWeight: '600',
//     },
//   });

//   const handleSavePassword = async () => {
//     if (password.length < 4) {
//       setError('Password must be at least 4 characters');
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     try {
//       await AsyncStorage.setItem('userpassword', password);
//       Alert.alert('✅ Success', 'Password saved successfully');
//       navigation.replace('ChatList');
//     } catch (err) {
//       console.error(err);
//       setError('Failed to save password');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Create Password:</Text>
//       <TextInput
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//         placeholder="Enter new password"
//         placeholderTextColor={isDark ? '#aaa' : '#666'}
//       />

//       <Text style={styles.label}>Confirm Password:</Text>
//       <TextInput
//         style={styles.input}
//         secureTextEntry
//         value={confirmPassword}
//         onChangeText={setConfirmPassword}
//         placeholder="Re-enter password"
//         placeholderTextColor={isDark ? '#aaa' : '#666'}
//       />

//       {error.length > 0 && <Text style={styles.error}>{error}</Text>}

//       <TouchableOpacity style={styles.button} onPress={handleSavePassword}>
//         <Text style={styles.buttonText}>Save Password</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }





































import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  useColorScheme,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Passcrate({ navigation }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const isDark = useColorScheme() === 'dark';

  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#000', // Pure black background
    },
    title: {
      fontSize: 30,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 32,
      alignSelf: 'center',
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: '#fff',
      marginBottom: 8,
    },
    inputWrapper: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: 'rgba(255,255,255,0.3)',
      marginBottom: 16,
    },
    input: {
      color: '#fff',
      paddingHorizontal: 16,
      paddingVertical: Platform.OS === 'ios' ? 16 : 12,
    },
    error: {
      color: '#ff6b6b',
      marginBottom: 12,
      fontSize: 13,
    },
    button: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1.2,
      borderColor: '#fff',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 12,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '700',
    },
  });

  const handleSavePassword = async () => {
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await AsyncStorage.setItem('userpassword', password);
      Alert.alert('✅ Success', 'Password saved successfully');
      navigation.replace('ChatList');
    } catch (err) {
      console.error(err);
      setError('Failed to save password');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Password 🔐</Text>

        <Text style={styles.label}>New Password</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="Enter new password"
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="Re-enter password"
            placeholderTextColor="#aaa"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {error.length > 0 && <Text style={styles.error}>{error}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleSavePassword}>
          <Text style={styles.buttonText}>Save Password</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
