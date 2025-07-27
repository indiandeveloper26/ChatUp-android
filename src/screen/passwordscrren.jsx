// // import React, { useEffect, useState } from 'react';
// // import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableHighlight } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';

// // export default function PasswordScreen() {

// //     let navigation= useNavigation()
// //   const [password, setPassword] = useState('');
// // //   const [error, setError] = useState('');

// //     let veryfypass=async()=>{
// //         let pass= await AsyncStorage.getItem('userpassword')
// //       let token= await AsyncStorage.getItem('tokenn')
// //         // Alert.alert("usernapass",JSON.stringify(`pass${pass} tokenn${token}`))


// //         if (pass===password) {
// // navigation.navigate("ChatList")

// //         }
// //         else{
// //    Alert.alert(" plses inter valid password")

// //         }
// //     }
// // useEffect(() => {


// // }, [])


// // //   const handleCheckPassword = async () => {
// // //     try {
// // //       const savedPassword = await AsyncStorage.getItem('appPassword');

// // //       if (savedPassword) {
// // //         if (password === savedPassword) {
// // //           // ✅ Match ho gaya, navigate karo
// // //           navigation.replace('Home');
// // //         } else {
// // //           setError('Invalid Password');
// // //         }
// // //       } else {
// // //         setError('No password saved locally!');
// // //       }
// // //     } catch (err) {
// // //       console.log(err);
// // //       setError('Something went wrong');
// // //     }
// // //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.label}>Enter Password:</Text>
// //       <TextInput
// //         style={styles.input}
// //         secureTextEntry
// //         value={password}
// //         onChangeText={setPassword}
// //         placeholder="Password"
// //       />
// //       {/* {error.length > 0 && <Text style={styles.error}>{error}</Text>} */}

// //       <Button title="Check Password" onPress={veryfypass} />
// //       <TouchableHighlight onPress={()=>navigation.navigate("singup")}>
// //         <Text>
// //             go singup
// //         </Text>
// //       </TouchableHighlight>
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
// //     marginBottom: 8,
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










// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   TextInput,
//   Text,
//   StyleSheet,
//   Alert,
//   TouchableOpacity,
//   useColorScheme,
//   Platform,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';

// export default function PasswordScreen() {
//   const navigation = useNavigation();
//   const [password, setPassword] = useState('');
//   const scheme = useColorScheme();
//   const isDark = scheme === 'dark';

//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       justifyContent: 'center',
//       padding: 24,
//       backgroundColor: isDark ? '#121212' : '#f9f9f9',
//     },
//     heading: {
//       fontSize: 26,
//       fontWeight: '700',
//       color: isDark ? '#ffffff' : '#1a1a1a',
//       marginBottom: 30,
//       alignSelf: 'center',
//     },
//     label: {
//       marginBottom: 6,
//       fontSize: 15,
//       fontWeight: '500',
//       color: isDark ? '#e0e0e0' : '#333333',
//     },
//     input: {
//       backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
//       color: isDark ? '#ffffff' : '#000000',
//       borderRadius: 12,
//       paddingHorizontal: 16,
//       paddingVertical: Platform.OS === 'ios' ? 14 : 12,
//       marginBottom: 18,
//       borderWidth: 1.5,
//       borderColor: isDark ? '#333333' : '#cfd8dc',
//     },
//     button: {
//       backgroundColor: isDark ? '#bb86fc' : '#6200ee',
//       paddingVertical: 16,
//       borderRadius: 14,
//       alignItems: 'center',
//       marginTop: 8,
//     },
//     buttonText: {
//       color: '#ffffff',
//       fontSize: 16,
//       fontWeight: '700',
//     },
//     link: {
//       marginTop: 20,
//       color: isDark ? '#90caf9' : '#1976d2',
//       textAlign: 'center',
//       fontWeight: '600',
//     },
//   });

//   const veryfypass = async () => {
//     let pass = await AsyncStorage.getItem('userpassword');
//     let token = await AsyncStorage.getItem('tokenn');

//     if (pass === password) {
//       navigation.navigate('ChatList');
//     } else {
//       Alert.alert('❌ Invalid', 'Please enter a valid password');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Verify Password</Text>

//       <Text style={styles.label}>Enter your password</Text>
//       <TextInput
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//         placeholder="Password"
//         placeholderTextColor={isDark ? '#aaa' : '#666'}
//       />

//       <TouchableOpacity style={styles.button} onPress={veryfypass}>
//         <Text style={styles.buttonText}>Check Password</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('singup')}>
//         <Text style={styles.link}>Go to Sign Up</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }




























import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function PasswordScreen() {
  const navigation = useNavigation();
  const [password, setPassword] = useState('');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#000',
    },
    heading: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 32,
      alignSelf: 'center',
    },
    label: {
      marginBottom: 8,
      fontSize: 15,
      fontWeight: '600',
      color: '#eee',
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    input: {
      flex: 1,
      paddingVertical: Platform.OS === 'ios' ? 14 : 12,
      color: '#fff',
    },
    button: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1.2,
      borderColor: '#fff',
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '700',
    },
    link: {
      marginTop: 24,
      color: '#90caf9',
      textAlign: 'center',
      fontWeight: '600',
    },
  });

  const veryfypass = async () => {
    let pass = await AsyncStorage.getItem('userpassword');

    if (pass === password) {
      navigation.navigate('ChatList');
    } else {
      Alert.alert('❌ Invalid', 'Please enter a valid password');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🔒 Verify Password</Text>

      <Text style={styles.label}>Enter your password</Text>
      <View style={styles.inputWrapper}>
        <Icon
          name="lock-outline"
          size={22}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <TextInput
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor="#aaa"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={veryfypass}>
        <Text style={styles.buttonText}>Check Password</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('singup')}>
        <Text style={styles.link}>Go to Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}
