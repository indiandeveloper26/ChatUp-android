// import React, { useState } from 'react';
// import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
// // import Icon from 'react-native-vector-icons/FontAwesome'; // Import Icon
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// const Sing = () => {
//     let navigation=useNavigation()
//   // State variables to store form inputs
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
  
//   // State variables to store error messages
//   const [emailError, setEmailError] = useState('');
//   const [passwordError, setPasswordError] = useState('');
//   const [confirmPasswordError, setConfirmPasswordError] = useState('');
//   const [passwordVisible, setPasswordVisible] = useState(false); // Toggle for password visibility
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   // Email validation function


//   // Handle form submission (signup)
//   const handleSignup = async() => {
//     // Reset error messages
//     setEmailError('');
//     setPasswordError('');
//     setConfirmPasswordError('');

//     // Validate email, password, and confirm password
//     let isValid = true;

//     if (!email ) {
//       setEmailError('Please enter  a username');
//       isValid = false;
//     }

//     if (!password || password.length < 6) {
//       setPasswordError('Password must be at least 6 characters long');
//       isValid = false;
//     }

//     if (password !== confirmPassword) {
//       setConfirmPasswordError('Passwords do not match');
//       isValid = false;
//     }
  
//     // If form is valid, proceed with signup logic
//     if (isValid) {
  
  


//       try {
//           const api=await  (await axios.post('https://final-chat-sever-1-1.onrender.com/saveuser/singup',{username:email,password:confirmPassword})).data
//           console.warn('first',api.
//             crateuser.username
//             )

//             console.warn('first',api
//               .token
//               )
//           await AsyncStorage.setItem('tokenn',api.token)
//           await AsyncStorage.setItem('username',api. crateuser.username)
        
       
//           console.warn('tokenget',api)

//           if (api.token) {
//            navigation.navigate('adduser')
//           }

//       } catch (error) {
//         console.warn('firsterr',error)
//       }

   
//       // Here you would send the data to your server or API
//     } else {
//       Alert.alert('Error', 'Please fix the validation errors');
//     }
//   };

//   const apicall=async()=>{
//   let token= await AsyncStorage.getItem('tokenn')
//     console.log('token',token)

//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Signup</Text>

//       {/* Email Input */}
//       <TextInput
//         style={[styles.input, emailError ? styles.inputError : null]}
//         placeholder="username"
       
//         value={email}
//         onChangeText={setEmail}
//       /> 
//       {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

//       {/* Password Input */}
//     <View style={{width:300,display:'flex',flexDirection:'row'}}>
//     <TextInput
//         style={[styles.input, passwordError ? styles.inputError : null]}
//         placeholder="Password"
     
//         value={password}
//         secureTextEntry={!passwordVisible}

//         onChangeText={setPassword}
  
//       />
//         <TouchableOpacity style={{marginTop:24}} onPress={() => setPasswordVisible(!passwordVisible)}>
//           {/* <Icon name={passwordVisible ? 'eye-slash' : 'eye'} size={20} color="#00796b" /> */}
//         </TouchableOpacity>
//     </View>
//       {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

//       {/* Confirm Password Input */}
//     <View style={{width:300 ,display:'flex',flexDirection:'row'}}>
//     <TextInput
//         style={[styles.input, confirmPasswordError ? styles.inputError : null]}
//         placeholder="Confirm Password"
//         secureTextEntry={!confirmPasswordVisible}
//         value={confirmPassword}
//         onChangeText={setConfirmPassword}
//       />
//        <TouchableOpacity style={{marginTop:24}} onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
//           {/* <Icon name={passwordVisible ? 'eye-slash' : 'eye'} size={20} color="#00796b" /> */}
//         </TouchableOpacity>
//     </View>
//       {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}

//       {/* Signup Button */}
//       <Button title="Signup" onPress={handleSignup} />

//       <Button title="Signup22" onPress={apicall} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//     padding: 20,
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#333',
//   },
//   input: {
//     width: '100%',
//     padding: 12,
//     marginVertical: 10,
//     borderWidth: 1,
//     borderRadius: 8,
//     borderColor: '#ccc',
//     backgroundColor: '#fff',
//   },
//   inputError: {
//     borderColor: 'red',
//   },
//   errorText: {
//     color: 'red',
//     fontSize: 12,
//     marginBottom: 10,
//   },
// });

// export default Sing;



import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../component/basaxiosapi';

const Sing = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});


  let navigation= useNavigation()

  const validate = () => {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm Password is required';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async() => {
    if (validate()) {
      // Signup logic here

 

      try {
                  const api=await  (await api.post('saveuser/singup',{username:username,password:confirmPassword})).data
                  console.warn('first',api
                 
                    )
        
                    console.warn('first',api
                      .token
                      )
                           Alert.alert("singup")
                  await AsyncStorage.setItem('tokenn',api.token)
                  await AsyncStorage.setItem('username',api. crateuser.username)
                
               
                  console.warn('tokenget',api)
        
                  if (api.token) {
                   navigation.navigate('chatlist')
                  }
        
              } catch (error) {
                console.warn('firsterr',error)
              }
        
      console.log('Username:', username);
      console.log('Password:', password);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        style={[styles.input, errors.username && styles.errorInput]}
        placeholder="Username"
        value={username}
        onChangeText={text => {
          setUsername(text);
          if (errors.username) setErrors(prev => ({ ...prev, username: null }));
        }}
      />
      {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

      {/* Password Field */}
      <View style={[styles.passwordContainer, errors.password && styles.errorInput]}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={text => {
            setPassword(text);
            if (errors.password) setErrors(prev => ({ ...prev, password: null }));
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Icon
            name={showPassword ? 'eye-off' : 'eye'}
            size={24}
            color="gray"
          />
        </TouchableOpacity>
      </View>
      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

      {/* Confirm Password Field */}
      <View style={[styles.passwordContainer, errors.confirmPassword && styles.errorInput]}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Confirm Password"
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={text => {
            setConfirmPassword(text);
            if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: null }));
          }}
        />
        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
          <Icon
            name={showConfirmPassword ? 'eye-off' : 'eye'}
            size={24}
            color="gray"
          />
        </TouchableOpacity>
      </View>
      {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Sing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
    fontSize: 12,
    marginLeft: 4,
  },
  errorInput: {
    borderColor: 'red',
  },
  button: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
