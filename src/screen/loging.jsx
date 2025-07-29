// // // // // import React, { useState } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   Text,
// // // // //   TextInput,
// // // // //   TouchableOpacity,
// // // // //   StyleSheet,
// // // // //   Alert,
// // // // //   KeyboardAvoidingView,
// // // // //   Platform,
// // // // //   ScrollView
// // // // // } from 'react-native';
// // // // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // // // import axios from 'axios';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import { useNavigation } from '@react-navigation/native';

// // // // // const Login = () => {
// // // // //   const [username, setUsername] = useState('');
// // // // //   const [password, setPassword] = useState('');
// // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // //   const [errors, setErrors] = useState({});

// // // // //   const navigation = useNavigation();

// // // // //   const validate = () => {
// // // // //     const newErrors = {};
// // // // //     if (!username.trim()) newErrors.username = 'Username is required';
// // // // //     if (!password) newErrors.password = 'Password is required';
// // // // //     setErrors(newErrors);
// // // // //     return Object.keys(newErrors).length === 0;
// // // // //   };

// // // // //   const handleLogin = async () => {
    

// // // // //   navigation.navigate("call")
// // // // //   };

// // // // //   return (
// // // // //     <KeyboardAvoidingView 
// // // // //       style={{ flex: 1 }}
// // // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // // // //     >
// // // // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // // // //         <Text style={styles.title}>Login</Text>

// // // // //         {/* Username */}
// // // // //         <TextInput
// // // // //           style={[styles.input, errors.username && styles.errorInput]}
// // // // //           placeholder="Username"
// // // // //           placeholderTextColor="#999"
// // // // //           value={username}
// // // // //           onChangeText={text => {
// // // // //             setUsername(text);
// // // // //             if (errors.username) setErrors(prev => ({ ...prev, username: null }));
// // // // //           }}
// // // // //         />
// // // // //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // // // //         {/* Password */}
// // // // //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// // // // //           <TextInput
// // // // //             style={styles.passwordInput}
// // // // //             placeholder="Password"
// // // // //             placeholderTextColor="#999"
// // // // //             secureTextEntry={!showPassword}
// // // // //             value={password}
// // // // //             onChangeText={text => {
// // // // //               setPassword(text);
// // // // //               if (errors.password) setErrors(prev => ({ ...prev, password: null }));
// // // // //             }}
// // // // //           />
// // // // //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // // // //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color="#666" />
// // // // //           </TouchableOpacity>
// // // // //         </View>
// // // // //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // // // //         {/* Button */}
// // // // //         <TouchableOpacity style={styles.button} onPress={handleLogin}>
// // // // //           <Text style={styles.buttonText}>Login</Text>
// // // // //         </TouchableOpacity>
// // // // //          <TouchableOpacity onPress={()=>navigation.navigate("singup")}>
// // // // //           <Text>crate account</Text>
// // // // //         </TouchableOpacity>
// // // // //          <TouchableOpacity style={styles.button} onPress={handleLogin}>
// // // // //           <Text style={styles.buttonText}>Login</Text>
// // // // //         </TouchableOpacity>
// // // // //            <TouchableOpacity  onPress={()=>navigation.navigate("call")}>
// // // // //           <Text >call</Text>
// // // // //         </TouchableOpacity>
// // // // //       </ScrollView>
// // // // //     </KeyboardAvoidingView>
// // // // //   );
// // // // // };

// // // // // export default Login;

// // // // // const styles = StyleSheet.create({
// // // // //   container: {
// // // // //     flexGrow: 1,
// // // // //     padding: 24,
// // // // //     justifyContent: 'center',
// // // // //     backgroundColor: '#f9f9f9',
// // // // //   },
// // // // //   title: {
// // // // //     fontSize: 30,
// // // // //     fontWeight: '600',
// // // // //     color: '#333',
// // // // //     marginBottom: 28,
// // // // //     alignSelf: 'center',
// // // // //   },
// // // // //   input: {
// // // // //     backgroundColor: '#fff',
// // // // //     borderRadius: 10,
// // // // //     paddingHorizontal: 14,
// // // // //     paddingVertical: Platform.OS === 'ios' ? 14 : 10,
// // // // //     marginBottom: 12,
// // // // //     borderWidth: 1,
// // // // //     borderColor: '#ddd',
// // // // //     shadowColor: '#000',
// // // // //     shadowOffset: { width: 0, height: 1 },
// // // // //     shadowOpacity: 0.06,
// // // // //     shadowRadius: 2,
// // // // //     elevation: 2,
// // // // //   },
// // // // //   passwordContainer: {
// // // // //     flexDirection: 'row',
// // // // //     alignItems: 'center',
// // // // //     justifyContent: 'space-between',
// // // // //   },
// // // // //   passwordInput: {
// // // // //     flex: 1,
// // // // //     paddingRight: 10,
// // // // //     color: '#000',
// // // // //   },
// // // // //   errorText: {
// // // // //     color: 'red',
// // // // //     fontSize: 12,
// // // // //     marginBottom: 8,
// // // // //     marginLeft: 4,
// // // // //   },
// // // // //   errorInput: {
// // // // //     borderColor: 'red',
// // // // //   },
// // // // //   button: {
// // // // //     backgroundColor: '#007AFF',
// // // // //     paddingVertical: 14,
// // // // //     borderRadius: 12,
// // // // //     alignItems: 'center',
// // // // //     marginTop: 10,
// // // // //     shadowColor: '#007AFF',
// // // // //     shadowOffset: { width: 0, height: 3 },
// // // // //     shadowOpacity: 0.3,
// // // // //     shadowRadius: 4,
// // // // //     elevation: 4,
// // // // //   },
// // // // //   buttonText: {
// // // // //     color: '#fff',
// // // // //     fontSize: 16,
// // // // //     fontWeight: '600',
// // // // //   },
// // // // // });



















// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import { useNavigation } from '@react-navigation/native';
// // // // import { useColorScheme } from 'react-native';
// // // // import axios from 'axios';
// // // // import React, { useContext, useState } from 'react';
// // // // import {
// // // //   View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
// // // //   KeyboardAvoidingView, Platform, ScrollView
// // // // } from 'react-native';
// // // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // // import api from '../component/basaxiosapi.jsx';
// // // // import { ChatContext } from '../component/contexapi.jsx';

// // // // const Login = () => {
// // // //   const [username, setUsername] = useState('');
// // // //   const [password, setPassword] = useState('');
// // // //   const [showPassword, setShowPassword] = useState(false);
// // // //   const [errors, setErrors] = useState({});
// // // //   const navigation = useNavigation();
// // // //   const { setMyUsername } = useContext(ChatContext);

// // // //   const scheme = useColorScheme();
// // // //   const isDark = scheme === 'dark';

// // // //   const styles = StyleSheet.create({
// // // //     container: {
// // // //       flexGrow: 1,
// // // //       padding: 24,
// // // //       justifyContent: 'center',
// // // //       backgroundColor: isDark ? '#121212' : '#f0f4f7',
// // // //     },
// // // //     title: {
// // // //       fontSize: 34,
// // // //       fontWeight: '700',
// // // //       color: isDark ? '#ffffff' : '#1a1a1a',
// // // //       marginBottom: 30,
// // // //       alignSelf: 'center',
// // // //     },
// // // //     input: {
// // // //       backgroundColor: isDark ? '#1e1e1e' : '#fff',
// // // //       color: isDark ? '#ffffff' : '#000000',
// // // //       borderRadius: 14,
// // // //       paddingHorizontal: 18,
// // // //       paddingVertical: Platform.OS === 'ios' ? 16 : 12,
// // // //       marginBottom: 16,
// // // //       borderWidth: 1.5,
// // // //       borderColor: isDark ? '#333' : '#cfd8dc',
// // // //     },
// // // //     passwordContainer: {
// // // //       flexDirection: 'row',
// // // //       alignItems: 'center',
// // // //       justifyContent: 'space-between',
// // // //     },
// // // //     passwordInput: {
// // // //       flex: 1,
// // // //       paddingRight: 12,
// // // //       color: isDark ? '#ffffff' : '#000000',
// // // //     },
// // // //     errorText: {
// // // //       color: '#ff6b6b',
// // // //       fontSize: 13,
// // // //       marginBottom: 10,
// // // //       marginLeft: 4,
// // // //     },
// // // //     errorInput: {
// // // //       borderColor: '#ff6b6b',
// // // //     },
// // // //     button: {
// // // //       backgroundColor: isDark ? '#bb86fc' : '#6200ee',
// // // //       paddingVertical: 16,
// // // //       borderRadius: 14,
// // // //       alignItems: 'center',
// // // //       marginTop: 16,
// // // //     },
// // // //     buttonText: {
// // // //       color: '#ffffff',
// // // //       fontSize: 17,
// // // //       fontWeight: '700',
// // // //     },
// // // //   });

// // // //   const validate = () => {
// // // //     const newErrors = {};
// // // //     if (!username.trim()) newErrors.username = 'Username is required';
// // // //     if (!password) newErrors.password = 'Password is required';
// // // //     setErrors(newErrors);
// // // //     return Object.keys(newErrors).length === 0;
// // // //   };

// // // //   const handleLogin = async () => {
// // // //     if (!validate()) return;

// // // //     const lowerUsername = username.toLowerCase();
// // // //     try {
// // // //       const api = await axios.post('http://172.26.98.92:4000/log', {
// // // //         username: lowerUsername, password,
// // // //       }).then(res => res.data);

// // // //       if (api.token) await AsyncStorage.setItem('tokenn', api.token);
// // // //       if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

// // // //       Alert.alert('✅ Login successful!');

// // // //       setMyUsername(lowerUsername);
// // // //       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
// // // //       navigation.navigate("passcrate");
// // // //     } catch (error) {
// // // //       console.log(error);
// // // //       Alert.alert('❌ Invalid username or password');
// // // //     }
// // // //   };

// // // //   return (
// // // //     <KeyboardAvoidingView style={{ flex: 1 }}
// // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
// // // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // // //         <Text style={styles.title}>Login</Text>

// // // //         <TextInput
// // // //           style={[styles.input, errors.username && styles.errorInput]}
// // // //           placeholder="Username"
// // // //           placeholderTextColor={isDark ? '#aaa' : '#666'}
// // // //           value={username}
// // // //           onChangeText={text => { setUsername(text); if (errors.username) setErrors(prev => ({ ...prev, username: null })); }}
// // // //         />
// // // //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// // // //         <View style={[styles.input, styles.passwordContainer, errors.password && styles.errorInput]}>
// // // //           <TextInput
// // // //             style={styles.passwordInput}
// // // //             placeholder="Password"
// // // //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// // // //             secureTextEntry={!showPassword}
// // // //             value={password}
// // // //             onChangeText={text => { setPassword(text); if (errors.password) setErrors(prev => ({ ...prev, password: null })); }}
// // // //           />
// // // //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// // // //             <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color={isDark ? '#fff' : '#000'} />
// // // //           </TouchableOpacity>
// // // //         </View>
// // // //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// // // //         <TouchableOpacity style={styles.button} onPress={handleLogin}>
// // // //           <Text style={styles.buttonText}>Login</Text>
// // // //         </TouchableOpacity>

// // // //         <TouchableOpacity style={[styles.button, { backgroundColor: '#2196F3' }]}
// // // //           onPress={() => navigation.navigate('singup')}>
// // // //           <Text style={styles.buttonText}>Go to Sign Up</Text>
// // // //         </TouchableOpacity>
// // // //       </ScrollView>
// // // //     </KeyboardAvoidingView>
// // // //   );
// // // // };

// // // // export default Login;



















// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation } from '@react-navigation/native';
// // // import { useColorScheme, ActivityIndicator } from 'react-native';
// // // import axios from 'axios';
// // // import React, { useContext, useState } from 'react';
// // // import {
// // //   View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
// // //   KeyboardAvoidingView, Platform, ScrollView
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import { ChatContext } from '../component/contexapi.jsx';

// // // const Login = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [errors, setErrors] = useState({});
// // //   const [loading, setLoading] = useState(false); // ✅ Loading State

// // //   const navigation = useNavigation();
// // //   const { setMyUsername } = useContext(ChatContext);

// // //   const scheme = useColorScheme();
// // //   const isDark = scheme === 'dark';

// // //   const styles = StyleSheet.create({
// // //     container: {
// // //       flexGrow: 1,
// // //       padding: 24,
// // //       justifyContent: 'center',
// // //       backgroundColor: isDark ? '#121212' : '#f0f4f7',
// // //     },
// // //     title: {
// // //       fontSize: 34,
// // //       fontWeight: '700',
// // //       color: isDark ? '#ffffff' : '#1a1a1a',
// // //       marginBottom: 30,
// // //       alignSelf: 'center',
// // //     },
// // //     input: {
// // //       backgroundColor: isDark ? '#1e1e1e' : '#fff',
// // //       color: isDark ? '#ffffff' : '#000000',
// // //       borderRadius: 14,
// // //       paddingHorizontal: 18,
// // //       paddingVertical: Platform.OS === 'ios' ? 16 : 12,
// // //       marginBottom: 16,
// // //       borderWidth: 1.5,
// // //       borderColor: isDark ? '#333' : '#cfd8dc',
// // //     },
// // //     passwordContainer: {
// // //       flexDirection: 'row',
// // //       alignItems: 'center',
// // //       justifyContent: 'space-between',
// // //     },
// // //     passwordInput: {
// // //       flex: 1,
// // //       paddingRight: 12,
// // //       color: isDark ? '#ffffff' : '#000000',
// // //     },
// // //     errorText: {
// // //       color: '#ff6b6b',
// // //       fontSize: 13,
// // //       marginBottom: 10,
// // //       marginLeft: 4,
// // //     },
// // //     errorInput: {
// // //       borderColor: '#ff6b6b',
// // //     },
// // //     button: {
// // //       backgroundColor: isDark ? '#bb86fc' : '#6200ee',
// // //       paddingVertical: 16,
// // //       borderRadius: 14,
// // //       alignItems: 'center',
// // //       marginTop: 16,
// // //     },
// // //     buttonText: {
// // //       color: '#ffffff',
// // //       fontSize: 17,
// // //       fontWeight: '700',
// // //     },
// // //   });

// // //   const validate = () => {
// // //     const newErrors = {};
// // //     if (!username.trim()) newErrors.username = 'Username is required';
// // //     if (!password) newErrors.password = 'Password is required';
// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleLogin = async () => {
// // //     if (!validate()) return;

// // //     setLoading(true); // ✅ Start Loading
// // //     const lowerUsername = username.toLowerCase();

// // //     try {
// // //       const api = await axios.post('http://172.26.98.92:4000/log', {
// // //         username: lowerUsername,
// // //         password,
// // //       }).then(res => res.data);

// // //       if (api.token) await AsyncStorage.setItem('tokenn', api.token);
      
// // //     if (api.userdata.premiumExpiry) await AsyncStorage.setItem('premiunexpiry',api.userdata.premiumExpiry);
// // //         if (api.userdata.premiumExpiry) await AsyncStorage.setItem('isPremium',api.userdata.isPremium);

// // //       if (api.user?.username) await AsyncStorage.setItem('username', api.user.username);

// // //       Alert.alert('✅ Login successful!');
// // //       console.log(api.userdata.premiumExpiry, api.userdata.
// // // isPremium      )



// // //       setMyUsername(lowerUsername);
// // //       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
// // //     } catch (error) {
// // //       console.log(error);
// // //       Alert.alert('❌ Invalid username or password');
// // //     } finally {
// // //       setLoading(false); // ✅ Stop Loading
// // //     }
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView style={{ flex: 1 }}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
// // //       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
// // //         <Text style={styles.title}>Login</Text>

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

// // //         <TouchableOpacity
// // //           style={[styles.button, loading && { opacity: 0.6 }]}
// // //           onPress={handleLogin}
// // //           disabled={loading} // ✅ Disable if loading
// // //         >
// // //           <Text style={styles.buttonText}>
// // //             {loading ? 'Logging in...' : 'Login'}
// // //           </Text>
// // //         </TouchableOpacity>

// // //         {loading && (
// // //           <ActivityIndicator size="large" color="#6200ee" style={{ marginTop: 20 }} />
// // //         )}

// // //         <TouchableOpacity style={[styles.button, { backgroundColor: '#2196F3' }]}
// // //           onPress={() => navigation.navigate('singup')}
// // //           onLongPress={()=>console.warn("hii")}
// // //           disabled={loading} // ✅ Block SignUp too while loading
// // //         >
// // //           <Text style={styles.buttonText}>Go to Sign Up</Text>
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </KeyboardAvoidingView>
// // //   );
// // // };

// // // export default Login;













// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import { useColorScheme, ActivityIndicator } from 'react-native';
// // import axios from 'axios';
// // import React, { useContext, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   StyleSheet,
// //   Alert,
// //   KeyboardAvoidingView,
// //   Platform,
// //   ScrollView,
// // } from 'react-native';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { ChatContext } from '../component/contexapi.jsx';

// // const Login = () => {
// //   const [username, setUsername] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [errors, setErrors] = useState({});
// //   const [loading, setLoading] = useState(false);

// //   const navigation = useNavigation();
// //   const { setMyUsername, updatePremium } = useContext(ChatContext);

// //   const scheme = useColorScheme();
// //   const isDark = scheme === 'dark';

// //   const styles = StyleSheet.create({
// //     container: {
// //       flexGrow: 1,
// //       padding: 24,
// //       justifyContent: 'center',
// //       backgroundColor: isDark ? '#121212' : '#f0f4f7',
// //     },
// //     title: {
// //       fontSize: 34,
// //       fontWeight: '700',
// //       color: isDark ? '#ffffff' : '#1a1a1a',
// //       marginBottom: 30,
// //       alignSelf: 'center',
// //     },
// //     input: {
// //       backgroundColor: isDark ? '#1e1e1e' : '#fff',
// //       color: isDark ? '#ffffff' : '#000000',
// //       borderRadius: 14,
// //       paddingHorizontal: 18,
// //       paddingVertical: Platform.OS === 'ios' ? 16 : 12,
// //       marginBottom: 16,
// //       borderWidth: 1.5,
// //       borderColor: isDark ? '#333' : '#cfd8dc',
// //     },
// //     passwordContainer: {
// //       flexDirection: 'row',
// //       alignItems: 'center',
// //       justifyContent: 'space-between',
// //     },
// //     passwordInput: {
// //       flex: 1,
// //       paddingRight: 12,
// //       color: isDark ? '#ffffff' : '#000000',
// //     },
// //     errorText: {
// //       color: '#ff6b6b',
// //       fontSize: 13,
// //       marginBottom: 10,
// //       marginLeft: 4,
// //     },
// //     errorInput: {
// //       borderColor: '#ff6b6b',
// //     },
// //     button: {
// //       backgroundColor: isDark ? '#bb86fc' : '#6200ee',
// //       paddingVertical: 16,
// //       borderRadius: 14,
// //       alignItems: 'center',
// //       marginTop: 16,
// //     },
// //     buttonText: {
// //       color: '#ffffff',
// //       fontSize: 17,
// //       fontWeight: '700',
// //     },
// //   });

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!username.trim()) newErrors.username = 'Username is required';
// //     if (!password) newErrors.password = 'Password is required';
// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleLogin = async () => {
// //     if (!validate()) return;

// //     setLoading(true);
// //     const lowerUsername = username.toLowerCase();

// //     try {
// //       const { data: api } = await axios.post('http://172.26.98.92:4000/log', {
// //         username: lowerUsername,
// //         password,
// //       });

// //       if (api.token) {
// //         await AsyncStorage.setItem('tokenn', api.token);
// //       }

// //       if (api.user?.username) {
// //         await AsyncStorage.setItem('username', api.user.username);
// //         setMyUsername(api.user.username);
// //       }

// //       if (api.userdata) {
// //         if (api.userdata.premiumExpiry) {
// //           await AsyncStorage.setItem('premiumExpiry', api.userdata.premiumExpiry);
// //         }

// //         if (api.userdata.isPremium !== undefined) {
// //           await AsyncStorage.setItem('isPremium', api.userdata.isPremium.toString());
// //           updatePremium(api.userdata.isPremium); // ✅ Update context for app state
// //         }
// //       }

// //       Alert.alert('✅ Login successful!');
// //       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });

// //     } catch (error) {
// //       console.log(error);
// //       Alert.alert('❌ Invalid username or password');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <KeyboardAvoidingView
// //       style={{ flex: 1 }}
// //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// //     >
// //       <ScrollView
// //         contentContainerStyle={styles.container}
// //         keyboardShouldPersistTaps="handled"
// //       >
// //         <Text style={styles.title}>Login</Text>

// //         <TextInput
// //           style={[styles.input, errors.username && styles.errorInput]}
// //           placeholder="Username"
// //           placeholderTextColor={isDark ? '#aaa' : '#666'}
// //           value={username}
// //           onChangeText={text => {
// //             setUsername(text);
// //             if (errors.username) setErrors(prev => ({ ...prev, username: null }));
// //           }}
// //         />
// //         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

// //         <View
// //           style={[
// //             styles.input,
// //             styles.passwordContainer,
// //             errors.password && styles.errorInput,
// //           ]}
// //         >
// //           <TextInput
// //             style={styles.passwordInput}
// //             placeholder="Password"
// //             placeholderTextColor={isDark ? '#aaa' : '#666'}
// //             secureTextEntry={!showPassword}
// //             value={password}
// //             onChangeText={text => {
// //               setPassword(text);
// //               if (errors.password) setErrors(prev => ({ ...prev, password: null }));
// //             }}
// //           />
// //           <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
// //             <Icon
// //               name={showPassword ? 'eye-off' : 'eye'}
// //               size={24}
// //               color={isDark ? '#fff' : '#000'}
// //             />
// //           </TouchableOpacity>
// //         </View>
// //         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

// //         <TouchableOpacity
// //           style={[styles.button, loading && { opacity: 0.6 }]}
// //           onPress={handleLogin}
// //           disabled={loading}
// //         >
// //           <Text style={styles.buttonText}>
// //             {loading ? 'Logging in...' : 'Login'}
// //           </Text>
// //         </TouchableOpacity>

// //         {loading && (
// //           <ActivityIndicator
// //             size="large"
// //             color="#6200ee"
// //             style={{ marginTop: 20 }}
// //           />
// //         )}

// //         <TouchableOpacity
// //           style={[styles.button, { backgroundColor: '#2196F3' }]}
// //           onPress={() => navigation.navigate('singup')}
// //           disabled={loading}
// //         >
// //           <Text style={styles.buttonText}>Go to Sign Up</Text>
// //         </TouchableOpacity>
// //       </ScrollView>
// //     </KeyboardAvoidingView>
// //   );
// // };

// // export default Login;




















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

// const Login = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const navigation = useNavigation();
//   const { setMyUsername, updatePremium } = useContext(ChatContext);

//   const isDark = useColorScheme() === 'dark';

//   const styles = StyleSheet.create({
//     container: {
//       flexGrow: 1,
//       justifyContent: 'center',
//       padding: 24,
//       backgroundColor: isDark ? '#121212' : '#f5f5f5',
//     },
//     title: {
//       fontSize: 32,
//       fontWeight: 'bold',
//       color: isDark ? '#fff' : '#222',
//       marginBottom: 32,
//       alignSelf: 'center',
//     },
//     inputWrapper: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: isDark ? '#1e1e1e' : '#fff',
//       borderRadius: 12,
//       borderWidth: 1.5,
//       borderColor: isDark ? '#333' : '#ddd',
//       paddingHorizontal: 16,
//       marginBottom: 20,
//       elevation: 3,
//     },
//     input: {
//       flex: 1,
//       paddingVertical: Platform.OS === 'ios' ? 16 : 12,
//       color: isDark ? '#fff' : '#000',
//     },
//     errorText: {
//       color: '#ff5252',
//       fontSize: 13,
//       marginBottom: 8,
//       marginLeft: 4,
//     },
//     button: {
//       backgroundColor: '#6200ee',
//       paddingVertical: 16,
//       borderRadius: 12,
//       alignItems: 'center',
//       marginTop: 8,
//     },
//     buttonAlt: {
//       backgroundColor: '#2196F3',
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
//       const { data: api } = await axios.post('http://172.26.98.92:4000/log', {
//         username: lowerUsername,
//         password,
//       });

//       if (api.token) await AsyncStorage.setItem('tokenn', api.token);
//       if (api.user?.username) {
//         await AsyncStorage.setItem('username', api.user.username);
//         setMyUsername(api.user.username);
//       }

//       if (api.userdata) {
//         if (api.userdata.premiumExpiry) {
//           await AsyncStorage.setItem('premiumExpiry', api.userdata.premiumExpiry);
//         }
//         if (api.userdata.isPremium !== undefined) {
//           await AsyncStorage.setItem('isPremium', api.userdata.isPremium.toString());
//           updatePremium(api.userdata.isPremium);
//         }
//       }

//       Alert.alert('✅ Login Successful!');
//       navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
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
//         <Text style={styles.title}>Welcome Back 👋</Text>

//         {/* Username */}
//         <View style={styles.inputWrapper}>
//           <Icon
//             name="account-outline"
//             size={22}
//             color={isDark ? '#aaa' : '#555'}
//             style={{ marginRight: 8 }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Username"
//             placeholderTextColor={isDark ? '#aaa' : '#666'}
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
//             color={isDark ? '#aaa' : '#555'}
//             style={{ marginRight: 8 }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             placeholderTextColor={isDark ? '#aaa' : '#666'}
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
//               color={isDark ? '#aaa' : '#555'}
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
//           onPress={() => navigation.navigate('singup')}
//         >
//           <Text style={styles.buttonText}>Create Account</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Login;
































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
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ChatContext } from '../component/contexapi.jsx';
import api from '../component/basaxiosapi.jsx';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium } = useContext(ChatContext);

  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#000', // Pure black background
    },
    title: {
      fontSize: 34,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 32,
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
      paddingVertical: Platform.OS === 'ios' ? 16 : 12,
      color: '#fff',
    },
    errorText: {
      color: '#ff5252',
      fontSize: 13,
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
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleLogin = async () => {
  if (!validate()) return;
  setLoading(true);
  const lowerUsername = username.toLowerCase();

  try {
    const { data } = await api.post('/log', {
      username: lowerUsername,
      password,
    });

    if (data.token) await AsyncStorage.setItem('tokenn', data.token);
    if (data.user?.username) {
      await AsyncStorage.setItem('username', data.user.username);
      setMyUsername(data.user.username);
    }

    if (data.userdata) {
      if (data.userdata.premiumExpiry) {
        await AsyncStorage.setItem('premiumExpiry', data.userdata.premiumExpiry);
      }
      if (data.userdata.isPremium !== undefined) {
        await AsyncStorage.setItem('isPremium', data.userdata.isPremium.toString());
        updatePremium(data.userdata.isPremium, data.userdata.premiumExpiry);
      }
    }

    Alert.alert('✅ Login Successful!');
    navigation.reset({ index: 0, routes: [{ name: 'passcrate' }] });
  } catch (err) {
    console.log(err);
    Alert.alert('❌ Invalid username or password');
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
        {/* <Text style={styles.title}>Welcome Back 👋</Text> */}
<Text style={styles.title}>Welcome  to login 👋</Text> 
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

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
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
          style={[styles.button, styles.buttonAlt]}
          onPress={() => navigation.navigate('singup')}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;
