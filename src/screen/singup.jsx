



// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation } from '@react-navigation/native';
// // // import axios from 'axios';
// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   Alert,
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


// // // const Sing = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [confirmPassword, setConfirmPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [errors, setErrors] = useState({});


// // //   let navigation= useNavigation()

// // //   const validate = () => {
// // //     const newErrors = {};

// // //     if (!username.trim()) {
// // //       newErrors.username = 'Username is required';
// // //     }

// // //     if (!password) {
// // //       newErrors.password = 'Password is required';
// // //     } else if (password.length < 6) {
// // //       newErrors.password = 'Password must be at least 6 characters';
// // //     }

// // //     if (!confirmPassword) {
// // //       newErrors.confirmPassword = 'Confirm Password is required';
// // //     } else if (password !== confirmPassword) {
// // //       newErrors.confirmPassword = 'Passwords do not match';
// // //     }

// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleSignup = async() => {

// // // //     let api= (await axios.get("http://10.119.234.92:4000/apitest")).data

// // // // console.log('apidata',api)
// // //     if (validate()) {
// // //       // Signup logic here

 

// // //       try {
// // //                   const api=await  (await api.post('http://10.119.234.92:4000/singup',{username:username,password:confirmPassword})).data
// // //                   console.warn('first',api
                 
// // //                     )
        
// // //                     console.warn('first',api
// // //                       .token
// // //                       )
// // //                            Alert.alert("singup")
// // //                   await AsyncStorage.setItem('tokenn',api.token)
// // //                   await AsyncStorage.setItem('username',api. crateuser.username)
                
               
// // //                   console.warn('tokenget',api)
        
// // //                   if (api.token) {
// // //                    navigation.navigate('chatlist')
// // //                   }
        
// // //               } catch (error) {
// // //                 console.warn('firsterr',error)
// // //               }
        
// // //       console.log('Username:', username);
// // //       console.log('Password:', password);
// // //     }
// // //   };

// // //   return (
// // //     <View style={styles.container}>
// // //       <Text style={styles.title}>Sign Up</Text>

// // //       <TextInput
// // //         style={[styles.input, errors.username && styles.errorInput]}
// // //         placeholder="Username"
// // //         value={username}
// // //         onChangeText={text => {
// // //           setUsername(text);
// // //           if (errors.username) setErrors(prev => ({ ...prev, username: null }));
// // //         }}
// // //       />
// // //       {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // //       {/* Password Field */}
// // //       <View style={[styles.passwordContainer, errors.password && styles.errorInput]}>
// // //         <TextInput
// // //           style={styles.passwordInput}
// // //           placeholder="Password"
// // //           secureTextEntry={!showPassword}
// // //           value={password}
// // //           onChangeText={text => {
// // //             setPassword(text);
// // //             if (errors.password) setErrors(prev => ({ ...prev, password: null }));
// // //           }}
// // //         />
// // //         <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // //           <Icon
// // //             name={showPassword ? 'eye-off' : 'eye'}
// // //             size={24}
// // //             color="gray"
// // //           />
// // //         </TouchableOpacity>
// // //       </View>
// // //       {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // //       {/* Confirm Password Field */}
// // //       <View style={[styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
// // //         <TextInput
// // //           style={styles.passwordInput}
// // //           placeholder="Confirm Password"
// // //           secureTextEntry={!showConfirmPassword}
// // //           value={confirmPassword}
// // //           onChangeText={text => {
// // //             setConfirmPassword(text);
// // //             if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null }));
// // //           }}
// // //         />
// // //         <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
// // //           <Icon
// // //             name={showConfirmPassword ? 'eye-off' : 'eye'}
// // //             size={24}
// // //             color="gray"
// // //           />
// // //         </TouchableOpacity>
// // //       </View>
// // //       {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

// // //       <TouchableOpacity style={styles.button} onPress={handleSignup}>
// // //         <Text style={styles.buttonText}>Sign Up</Text>
// // //       </TouchableOpacity>
// // //     </View>
// // //   );
// // // };

// // // export default Sing;

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     padding: 24,
// // //     justifyContent: 'center',
// // //     backgroundColor: '#fff',
// // //   },
// // //   title: {
// // //     fontSize: 28,
// // //     fontWeight: 'bold',
// // //     marginBottom: 24,
// // //     alignSelf: 'center',
// // //   },
// // //   input: {
// // //     borderWidth: 1,
// // //     borderColor: '#ccc',
// // //     borderRadius: 12,
// // //     padding: 12,
// // //     marginBottom: 8,
// // //   },
// // //   passwordContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     borderWidth: 1,
// // //     borderColor: '#ccc',
// // //     borderRadius: 12,
// // //     paddingHorizontal: 12,
// // //     marginBottom: 8,
// // //   },
// // //   passwordInput: {
// // //     flex: 1,
// // //     paddingVertical: 12,
// // //   },
// // //   errorText: {
// // //     color: 'red',
// // //     marginBottom: 8,
// // //     fontSize: 12,
// // //     marginLeft: 4,
// // //   },
// // //   errorInput: {
// // //     borderColor: 'red',
// // //   },
// // //   button: {
// // //     backgroundColor: '#28a745',
// // //     padding: 14,
// // //     borderRadius: 12,
// // //     alignItems: 'center',
// // //     marginTop: 12,
// // //   },
// // //   buttonText: {
// // //     color: '#fff',
// // //     fontSize: 16,
// // //   },
// // // });























// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation } from '@react-navigation/native';
// // // import axios from 'axios';
// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   Alert,
// // //   KeyboardAvoidingView,
// // //   Platform,
// // //   ScrollView
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import socket from '../component/socket';

// // // const Sing = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [confirmPassword, setConfirmPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [errors, setErrors] = useState({});

// // //   const navigation = useNavigation();

// // //   const validate = () => {
// // //     const newErrors = {};

// // //     if (!username.trim()) {
// // //       newErrors.username = 'Username is required';
// // //     }

// // //     if (!password) {
// // //       newErrors.password = 'Password is required';
// // //     } else if (password.length < 6) {
// // //       newErrors.password = 'Password must be at least 6 characters';
// // //     }

// // //     if (!confirmPassword) {
// // //       newErrors.confirmPassword = 'Confirm Password is required';
// // //     } else if (password !== confirmPassword) {
// // //       newErrors.confirmPassword = 'Passwords do not match';
// // //     }

// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // // //   const handleSignup = async () => {
// // // //     let usernmaee= username.toLocaleLowerCase()

// // // // //  const api = await (
// // // // //           await axios.post('http://10.119.234.92:4000/singup', {
// // // // //             username: 'sahilindai',
// // // // //             password: '22334455',
// // // // //           })
// // // // //         ).data;

// // // // //  console.log('api ',api)


// // // //     if (validate()) {
// // // //       // try {
// // // //       //   const api = await (
// // // //       //     await axios.post('http://10.119.234.92:4000/singup', {
// // // //       //       username: 'sahilindai',
// // // //       //       password: 22334455
// // // //       //     })
// // // //       //   ).data;

// // // //       //   Alert.alert('Signup successful');
// // // //       //   await AsyncStorage.setItem('tokenn', api.token);
// // // //       //   await AsyncStorage.setItem('username', api.crateuser.username);

// // // //       //   if (api.token) {
// // // //       //     navigation.navigate('chatlist');
// // // //       //   }
// // // //       // } catch (error) {
// // // //       //   console.warn('Signup error:', error);
// // // //       //   Alert.alert('Signup failed', 'Please try again later.');
// // // //       // }

// // // //       const api = await (
// // // //   await axios.post('http://10.68.142.92:4000/singup', {
// // // //     username: usernmaee,
// // // //     password: password,
// // // //   })
// // // // ).data;

// // // // if (api.token) {
// // // //   await AsyncStorage.setItem('tokenn', api.token);
// // // // }
// // // // if (api.user?.username) {
// // // //   await AsyncStorage.setItem('username', api.user.username);
// // // // }

// // // // Alert.alert('Signup successful');



// // // //   socket.emit('setUsername',username);

// // // // if (api.token) {
// // // //   navigation.navigate('passcrate');
// // // // }

// // // //     }
// // // //   };
// // // const handleSignup = async () => {
// // //   const lowerUsername = username.toLowerCase();

// // //   if (validate()) {
// // //     const api = await (
// // //       await axios.post('http://10.68.142.92:4000/singup', {
// // //         username: lowerUsername,
// // //         password: password,
// // //       })
// // //     ).data;

// // //     if (api.token) {
// // //       await AsyncStorage.setItem('tokenn', api.token);
// // //     }
// // //     if (api.user?.username) {
// // //       await AsyncStorage.setItem('username', api.user.username);
// // //     }

// // //     Alert.alert('Signup successful');

// // //     // ✅ सही username emit करो
// // //     socket.connect();
// // //     socket.emit('setUsername', username);

// // //     if (api.token) {
// // //       navigation.navigate('passcrate');
// // //     }
// // //   }
// // // };

// // //   return (
// // //     <KeyboardAvoidingView 
// // //       style={{ flex: 1 }}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // //     >
// // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // //         <Text style={styles.title}>Create Account</Text>

// // //         {/* Username */}
// // //         <TextInput
// // //           style={[styles.input, errors.username && styles.errorInput]}
// // //           placeholder="Username"
// // //           placeholderTextColor="#999"
// // //           value={username}
// // //           onChangeText={text => {
// // //             setUsername(text);
// // //             if (errors.username) setErrors(prev => ({ ...prev, username: null }));
// // //           }}
// // //         />
// // //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // //         {/* Password */}
// // //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput}
// // //             placeholder="Password"
// // //             placeholderTextColor="#999"
// // //             secureTextEntry={!showPassword}
// // //             value={password}
// // //             onChangeText={text => {
// // //               setPassword(text);
// // //               if (errors.password) setErrors(prev => ({ ...prev, password: null }));
// // //             }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color="#666" />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // //         {/* Confirm Password */}
// // //         <View style={[styles.input, styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput}
// // //             placeholder="Confirm Password"
// // //             placeholderTextColor="#999"
// // //             secureTextEntry={!showConfirmPassword}
// // //             value={confirmPassword}
// // //             onChangeText={text => {
// // //               setConfirmPassword(text);
// // //               if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null }));
// // //             }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
// // //             <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={24} color="#666" />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

// // //         {/* Button */}
// // //         <TouchableOpacity style={styles.button} onPress={handleSignup}>
// // //           <Text style={styles.buttonText}>Sign Up</Text>
// // //         </TouchableOpacity>
// // //              <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate("call")}>
// // //           <Text style={styles.buttonText}>call</Text>
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </KeyboardAvoidingView>
// // //   );
// // // };

// // // export default Sing;

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flexGrow: 1,
// // //     padding: 24,
// // //     justifyContent: 'center',
// // //     backgroundColor: '#f9f9f9',
// // //   },
// // //   title: {
// // //     fontSize: 30,
// // //     fontWeight: '600',
// // //     color: '#333',
// // //     marginBottom: 28,
// // //     alignSelf: 'center',
// // //   },
// // //   input: {
// // //     backgroundColor: '#fff',
// // //     borderRadius: 10,
// // //     paddingHorizontal: 14,
// // //     paddingVertical: Platform.OS === 'ios' ? 14 : 10,
// // //     marginBottom: 12,
// // //     borderWidth: 1,
// // //     borderColor: '#ddd',
// // //     shadowColor: '#000',
// // //     shadowOffset: { width: 0, height: 1 },
// // //     shadowOpacity: 0.06,
// // //     shadowRadius: 2,
// // //     elevation: 2,
// // //   },
// // //   passwordContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     justifyContent: 'space-between',
// // //   },
// // //   passwordInput: {
// // //     flex: 1,
// // //     paddingRight: 10,
// // //     color: '#000',
// // //   },
// // //   errorText: {
// // //     color: 'red',
// // //     fontSize: 12,
// // //     marginBottom: 8,
// // //     marginLeft: 4,
// // //   },
// // //   errorInput: {
// // //     borderColor: 'red',
// // //   },
// // //   button: {
// // //     backgroundColor: '#4CAF50',
// // //     paddingVertical: 14,
// // //     borderRadius: 12,
// // //     alignItems: 'center',
// // //     marginTop: 10,
// // //     shadowColor: '#4CAF50',
// // //     shadowOffset: { width: 0, height: 3 },
// // //     shadowOpacity: 0.3,
// // //     shadowRadius: 4,
// // //     elevation: 4,
// // //   },
// // //   buttonText: {
// // //     color: '#fff',
// // //     fontSize: 16,
// // //     fontWeight: '600',
// // //   },
// // // });















// // // // Sing.js
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation } from '@react-navigation/native';
// // // import axios from 'axios';
// // // import React, { useContext, useState } from 'react';
// // // import {
// // //   View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
// // //   KeyboardAvoidingView, Platform, ScrollView
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import socket from '../component/socket';
// // // import { ChatContext } from '../component/chatscreen.jsx';

// // // const Sing = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [confirmPassword, setConfirmPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [errors, setErrors] = useState({});
// // //   const navigation = useNavigation();
// // //     const { setMyUsername } = useContext(ChatContext);
  

// // //   const validate = () => {
// // //     const newErrors = {};
// // //     if (!username.trim()) newErrors.username = 'Username is required';
// // //     if (!password) newErrors.password = 'Password is required';
// // //     else if (password.length < 6) newErrors.password = 'Min 6 chars';
// // //     if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
// // //     else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleSignup = async () => {
// // //     if (!validate()) return;

// // //     const lowerUsername = username.toLowerCase();
// // //     const api = await axios.post('http://172.26.98.92:4000/singup', {
// // //       username: lowerUsername, password,
// // //     }).then(res => res.data);

// // //     if (api.token) await AsyncStorage.setItem('tokenn', api.token);
// // //     if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

// // //     Alert.alert('✅ Signup successful!');


// // //  setMyUsername(lowerUsername); // ✅✅✅ context को भी बता दो!
// // //   navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
// // //     navigation.navigate('ChatList');
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView style={{ flex: 1 }}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
// // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // //         <Text style={styles.title}>Create Account</Text>
// // //         <TextInput
// // //           style={[styles.input, errors.username && styles.errorInput]}
// // //           placeholder="Username"
// // //           value={username}
// // //           onChangeText={text => { setUsername(text); if (errors.username) setErrors(prev => ({ ...prev, username: null })); }}
// // //         />
// // //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput} placeholder="Password"
// // //             secureTextEntry={!showPassword} value={password}
// // //             onChangeText={text => { setPassword(text); if (errors.password) setErrors(prev => ({ ...prev, password: null })); }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // //         <View style={[styles.input, styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput} placeholder="Confirm Password"
// // //             secureTextEntry={!showConfirmPassword} value={confirmPassword}
// // //             onChangeText={text => { setConfirmPassword(text); if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null })); }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
// // //             <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={24} />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

// // //         <TouchableOpacity style={styles.button} onPress={handleSignup}>
// // //           <Text style={styles.buttonText}>Sign Up</Text>
// // //         </TouchableOpacity>
// // //           <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate("call")}>
// // //           <Text style={styles.buttonText}>home</Text>
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </KeyboardAvoidingView>
// // //   );
// // // };

// // // export default Sing;

// // // const styles = StyleSheet.create({
// // //   container: { flexGrow: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f9f9f9' },
// // //   title: { fontSize: 30, fontWeight: '600', color: '#333', marginBottom: 28, alignSelf: 'center' },
// // //   input: { backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 14, paddingVertical: Platform.OS === 'ios' ? 14 : 10, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
// // //   passwordContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
// // //   passwordInput: { flex: 1, paddingRight: 10 },
// // //   errorText: { color: 'red', fontSize: 12, marginBottom: 8 },
// // //   errorInput: { borderColor: 'red' },
// // //   button: { backgroundColor: '#4CAF50', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
// // //   buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
// // // });




























// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation } from '@react-navigation/native';
// // // import { useColorScheme } from 'react-native';
// // // import axios from 'axios';
// // // import React, { useContext, useState } from 'react';
// // // import {
// // //   View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
// // //   KeyboardAvoidingView, Platform, ScrollView
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import socket from '../component/socket';
// // // import { ChatContext } from '../component/contexapi';

// // // const Sing = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [confirmPassword, setConfirmPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [errors, setErrors] = useState({});
// // //   const navigation = useNavigation();
// // //   const { setMyUsername } = useContext(ChatContext);

// // //   const scheme = useColorScheme();
// // //   const isDark = scheme === 'dark';

// // //   const styles = StyleSheet.create({
// // //     container: {
// // //       flexGrow: 1,
// // //       padding: 24,
// // //       justifyContent: 'center',
// // //       backgroundColor: isDark ? '#121212' : '#f9f9f9',
// // //     },
// // //     title: {
// // //       fontSize: 30,
// // //       fontWeight: '600',
// // //       color: isDark ? '#ffffff' : '#333333',
// // //       marginBottom: 28,
// // //       alignSelf: 'center',
// // //     },
// // //     input: {
// // //       backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
// // //       color: isDark ? '#ffffff' : '#000000',
// // //       borderRadius: 10,
// // //       paddingHorizontal: 14,
// // //       paddingVertical: Platform.OS === 'ios' ? 14 : 10,
// // //       marginBottom: 12,
// // //       borderWidth: 1,
// // //       borderColor: isDark ? '#333333' : '#dddddd',
// // //     },
// // //     passwordContainer: {
// // //       flexDirection: 'row',
// // //       alignItems: 'center',
// // //       justifyContent: 'space-between',
// // //     },
// // //     passwordInput: {
// // //       flex: 1,
// // //       paddingRight: 10,
// // //       color: isDark ? '#ffffff' : '#000000',
// // //     },
// // //     errorText: {
// // //       color: '#ff6b6b',
// // //       fontSize: 12,
// // //       marginBottom: 8,
// // //       marginLeft: 4,
// // //     },
// // //     errorInput: {
// // //       borderColor: '#ff6b6b',
// // //     },
// // //     button: {
// // //       backgroundColor: isDark ? '#bb86fc' : '#4CAF50',
// // //       paddingVertical: 14,
// // //       borderRadius: 12,
// // //       alignItems: 'center',
// // //       marginTop: 10,
// // //     },
// // //     buttonText: {
// // //       color: '#ffffff',
// // //       fontSize: 16,
// // //       fontWeight: '600',
// // //     },
// // //   });

// // //   const validate = () => {
// // //     const newErrors = {};
// // //     if (!username.trim()) newErrors.username = 'Username is required';
// // //     if (!password) newErrors.password = 'Password is required';
// // //     else if (password.length < 6) newErrors.password = 'Min 6 chars';
// // //     if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
// // //     else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleSignup = async () => {
// // //     if (!validate()) return;

// // //     const lowerUsername = username.toLowerCase();
// // //     const api = await axios.post('https://chat-app-v-8-0-server.onrender.com/singup', {
// // //       username: lowerUsername, password,
// // //     }).then(res => res.data);

// // //     if (api.token) await AsyncStorage.setItem('tokenn', api.token);
// // //     if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

// // //     Alert.alert('✅ Signup successful!');

// // //     setMyUsername(lowerUsername);
// // //     navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
// // //     navigation.navigate('passcrate');
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView style={{ flex: 1 }}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
// // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // //         <Text style={styles.title}>Create Account</Text>
// // //         <TextInput
// // //           style={[styles.input, errors.username && styles.errorInput]}
// // //           placeholder="Username"
// // //           placeholderTextColor={isDark ? '#aaa' : '#666'}
// // //           value={username}
// // //           onChangeText={text => { setUsername(text); if (errors.username) setErrors(prev => ({ ...prev, username: null })); }}
// // //         />
// // //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput}
// // //             placeholder="Password"
// // //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// // //             secureTextEntry={!showPassword}
// // //             value={password}
// // //             onChangeText={text => { setPassword(text); if (errors.password) setErrors(prev => ({ ...prev, password: null })); }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color={isDark ? '#fff' : '#000'} />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // //         <View style={[styles.input, styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
// // //           <TextInput
// // //             style={styles.passwordInput}
// // //             placeholder="Confirm Password"
// // //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// // //             secureTextEntry={!showConfirmPassword}
// // //             value={confirmPassword}
// // //             onChangeText={text => { setConfirmPassword(text); if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null })); }}
// // //           />
// // //           <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
// // //             <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={24} color={isDark ? '#fff' : '#000'} />
// // //           </TouchableOpacity>
// // //         </View>
// // //         {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

// // //         <TouchableOpacity style={styles.button} onPress={handleSignup}>
// // //           <Text style={styles.buttonText}>Sign Up</Text>
// // //         </TouchableOpacity>
// // //         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("call")}>
// // //           <Text style={styles.buttonText}>home</Text>
// // //         </TouchableOpacity>
// // //          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("loging")}>
// // //           <Text style={styles.buttonText}>Login</Text>
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </KeyboardAvoidingView>
// // //   );
// // // };

// // // export default Sing;










// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import { useColorScheme, ActivityIndicator } from 'react-native';
// // import axios from 'axios';
// // import React, { useContext, useState } from 'react';
// // import {
// //   View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
// //   KeyboardAvoidingView, Platform, ScrollView
// // } from 'react-native';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { ChatContext } from '../component/contexapi';

// // const Sing = () => {
// //   const [username, setUsername] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [confirmPassword, setConfirmPassword] = useState('');
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// //   const [errors, setErrors] = useState({});
// //   const [loading, setLoading] = useState(false); // ✅ Loading state
// //   const navigation = useNavigation();
// //   const { setMyUsername } = useContext(ChatContext);

// //   const scheme = useColorScheme();
// //   const isDark = scheme === 'dark';

// //   const styles = StyleSheet.create({
// //     container: {
// //       flexGrow: 1,
// //       padding: 24,
// //       justifyContent: 'center',
// //       backgroundColor: isDark ? '#121212' : '#f9f9f9',
// //     },
// //     title: {
// //       fontSize: 30,
// //       fontWeight: '600',
// //       color: isDark ? '#ffffff' : '#333333',
// //       marginBottom: 28,
// //       alignSelf: 'center',
// //     },
// //     input: {
// //       backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
// //       color: isDark ? '#ffffff' : '#000000',
// //       borderRadius: 10,
// //       paddingHorizontal: 14,
// //       paddingVertical: Platform.OS === 'ios' ? 14 : 10,
// //       marginBottom: 12,
// //       borderWidth: 1,
// //       borderColor: isDark ? '#333333' : '#dddddd',
// //     },
// //     passwordContainer: {
// //       flexDirection: 'row',
// //       alignItems: 'center',
// //       justifyContent: 'space-between',
// //     },
// //     passwordInput: {
// //       flex: 1,
// //       paddingRight: 10,
// //       color: isDark ? '#ffffff' : '#000000',
// //     },
// //     errorText: {
// //       color: '#ff6b6b',
// //       fontSize: 12,
// //       marginBottom: 8,
// //       marginLeft: 4,
// //     },
// //     errorInput: {
// //       borderColor: '#ff6b6b',
// //     },
// //     button: {
// //       backgroundColor: isDark ? '#bb86fc' : '#4CAF50',
// //       paddingVertical: 14,
// //       borderRadius: 12,
// //       alignItems: 'center',
// //       marginTop: 10,
// //     },
// //     buttonText: {
// //       color: '#ffffff',
// //       fontSize: 16,
// //       fontWeight: '600',
// //     },
// //   });

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!username.trim()) newErrors.username = 'Username is required';
// //     if (!password) newErrors.password = 'Password is required';
// //     else if (password.length < 6) newErrors.password = 'Min 6 chars';
// //     if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
// //     else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleSignup = async () => {
// //     if (!validate()) return;

// //     setLoading(true); // ✅ Loading on
// //     const lowerUsername = username.toLowerCase();

// //     try {
// //       const api = await axios.post('https://chat-app-v-8-0-server.onrender.com/singup', {
// //         username: lowerUsername, password,
// //       }).then(res => res.data);

// //       if (api.token) await AsyncStorage.setItem('tokenn', api.token);
// //       if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

// //       Alert.alert('✅ Signup successful!');

// //       setMyUsername(lowerUsername);
// //       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
// //     } catch (error) {
// //       console.log(error);
// //       Alert.alert('❌ Signup failed', 'Please try again!');
// //     } finally {
// //       setLoading(false); // ✅ Loading off
// //     }
// //   };

// //   return (
// //     <KeyboardAvoidingView style={{ flex: 1 }}
// //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
// //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// //         <Text style={styles.title}>Create Account</Text>

// //         <TextInput
// //           style={[styles.input, errors.username && styles.errorInput]}
// //           placeholder="Username"
// //           placeholderTextColor={isDark ? '#aaa' : '#666'}
// //           value={username}
// //           onChangeText={text => { setUsername(text); if (errors.username) setErrors(prev => ({ ...prev, username: null })); }}
// //         />
// //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// //           <TextInput
// //             style={styles.passwordInput}
// //             placeholder="Password"
// //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// //             secureTextEntry={!showPassword}
// //             value={password}
// //             onChangeText={text => { setPassword(text); if (errors.password) setErrors(prev => ({ ...prev, password: null })); }}
// //           />
// //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color={isDark ? '#fff' : '#000'} />
// //           </TouchableOpacity>
// //         </View>
// //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// //         <View style={[styles.input, styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
// //           <TextInput
// //             style={styles.passwordInput}
// //             placeholder="Confirm Password"
// //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// //             secureTextEntry={!showConfirmPassword}
// //             value={confirmPassword}
// //             onChangeText={text => { setConfirmPassword(text); if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null })); }}
// //           />
// //           <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
// //             <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={24} color={isDark ? '#fff' : '#000'} />
// //           </TouchableOpacity>
// //         </View>
// //         {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

// //         <TouchableOpacity
// //           style={[styles.button, loading && { opacity: 0.6 }]}
// //           onPress={handleSignup}
// //           disabled={loading} // ✅ Disable while loading
// //         >
// //           <Text style={styles.buttonText}>
// //             {loading ? 'Creating Account...' : 'Sign Up'}
// //           </Text>
// //         </TouchableOpacity>

// //         {loading && (
// //           <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 20 }} />
// //         )}

// //         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("call")} disabled={loading}>
// //           <Text style={styles.buttonText}>Home</Text>
// //         </TouchableOpacity>
// //         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("loging")} disabled={loading}>
// //           <Text style={styles.buttonText}>Login</Text>
// //         </TouchableOpacity>
// //       </ScrollView>
// //     </KeyboardAvoidingView>
// //   );
// // };

// // export default Sing;






















// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { ActivityIndicator } from 'react-native';
// import axios from 'axios';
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
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { ChatContext } from '../component/contexapi';
// import api from '../component/basaxiosapi';

// const Sing = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const navigation = useNavigation();
//   const { setMyUsername } = useContext(ChatContext);

//   const styles = StyleSheet.create({
//     container: {
//       flexGrow: 1,
//       padding: 24,
//       justifyContent: 'center',
//       backgroundColor: '#000',
//     },
//     title: {
//       fontSize: 32,
//       fontWeight: 'bold',
//       color: '#fff',
//       marginBottom: 28,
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
//       paddingVertical: Platform.OS === 'ios' ? 14 : 12,
//       color: '#fff',
//     },
//     errorText: {
//       color: '#ff5252',
//       fontSize: 12,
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
//     else if (password.length < 6) newErrors.password = 'Min 6 chars';
//     if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
//     else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSignup = async () => {
//     if (!validate()) return;

//     setLoading(true);
//     const lowerUsername = username.toLowerCase();

//     try {
//       const api = await api.post('/singup', {
//         username: lowerUsername,
//         password,
//       }).then(res => res.data);

//       if (api.token) await AsyncStorage.setItem('tokenn', api.token);
//       if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

//       Alert.alert('✅ Signup successful!');
//       setMyUsername(lowerUsername);
//       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
//     } catch (error) {
//       console.log(error);
//       Alert.alert('❌ Signup failed', 'Please try again!');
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
//         <Text style={styles.title}>Create Account</Text>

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
//             onChangeText={text => {
//               setUsername(text);
//               if (errors.username) setErrors(prev => ({ ...prev, username: null }));
//             }}
//           />
//         </View>
//         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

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
//             onChangeText={text => {
//               setPassword(text);
//               if (errors.password) setErrors(prev => ({ ...prev, password: null }));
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

//         <View style={styles.inputWrapper}>
//           <Icon
//             name="lock-check-outline"
//             size={22}
//             color="#fff"
//             style={{ marginRight: 8 }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Confirm Password"
//             placeholderTextColor="#aaa"
//             secureTextEntry={!showConfirmPassword}
//             value={confirmPassword}
//             onChangeText={text => {
//               setConfirmPassword(text);
//               if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null }));
//             }}
//           />
//           <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
//             <Icon
//               name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
//               size={22}
//               color="#fff"
//             />
//           </TouchableOpacity>
//         </View>
//         {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

//         <TouchableOpacity
//           style={[styles.button, loading && { opacity: 0.6 }]}
//           onPress={handleSignup}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.buttonText}>Sign Up</Text>
//           )}
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, styles.buttonAlt]}
//           onPress={() => navigation.navigate('loging')}
//           disabled={loading}
//         >
//           <Text style={styles.buttonText}>Login</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Sing;













































import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native';
import axios from 'axios';
import React, { useContext, useState } from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ChatContext } from '../component/contexapi';
import api from '../component/basaxiosapi';

const Sing = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium } = useContext(ChatContext);

  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      padding: 24,
      justifyContent: 'center',
      backgroundColor: '#000',
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 28,
      alignSelf: 'center',
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: 16,
      marginBottom: 20,
    },
    input: {
      flex: 1,
      paddingVertical: Platform.OS === 'ios' ? 14 : 12,
      color: '#fff',
    },
    errorText: {
      color: '#ff5252',
      fontSize: 12,
      marginBottom: 8,
      marginLeft: 4,
    },
    button: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 8,
      borderWidth: 1.2,
      borderColor: '#fff',
    },
    buttonAlt: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      marginTop: 12,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 16,
    },
  });

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Min 6 chars';
    if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;

    setLoading(true);
    const lowerUsername = username.toLowerCase();

    try {
      const response = await api.post('/singup', {
        username: lowerUsername,
        password,
      });
      const apiRes = response.data;

      if (apiRes.token) await AsyncStorage.setItem('tokenn', apiRes.token);
      if (apiRes.user?.username) {
        await AsyncStorage.setItem('username', apiRes.user.username);
        setMyUsername(apiRes.user.username);
      }

      // ✅ Save premium info if backend gives it
      if (apiRes.user?.premiumExpiry) {
        await AsyncStorage.setItem('premiumExpiry', apiRes.user.premiumExpiry);
      }
      if (apiRes.user?.isPremium !== undefined) {
        await AsyncStorage.setItem('isPremium', apiRes.user.isPremium.toString());
        updatePremium(apiRes.user.isPremium, apiRes.user.premiumExpiry);
      }

      Alert.alert('✅ Signup successful! You got 2 days premium!');
      navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
    } catch (error) {
      console.log(error);
      Alert.alert('❌ Signup failed', 'Please try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create Account</Text>

        {/* Username */}
        <View style={styles.inputWrapper}>
          <Icon
            name="account-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#aaa"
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
          <Icon
            name="lock-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
            }}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        {/* Confirm Password */}
        <View style={styles.inputWrapper}>
          <Icon
            name="lock-check-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#aaa"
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
              name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
        {errors.confirmPassword && (
          <Text style={styles.errorText}>{errors.confirmPassword}</Text>
        )}

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleSignup}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonAlt]}
          onPress={() => navigation.navigate('loging')}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Sing;
