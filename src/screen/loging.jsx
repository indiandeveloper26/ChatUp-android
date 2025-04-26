// // // screens/LoginScreen.js

// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import axios from 'axios';
// // import React, { useState } from 'react';
// // import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

// // const loging = () => {
// //   const [username, setUsername] = useState('');
// //   const [password, setPassword] = useState('');

// //   const handleLogin = async() => {

// //     let navigation=useNavigation()
// //     // For demonstration, a simple check to match username and password
// //     if (username  && password ) {
// //       // Navigate to the Home screen after successful login
// //     //   navigation.navigate('Home');

// //     try {
// //         const api=await  (await axios.post('http://192.168.31.144:4000/saveuser/login',{username:username,password:password})).data
// //         console.warn('first',api)
// //     // await AsyncStorage.setItem('tokenn',api.token)
// //     // await AsyncStorage.setItem('username',api.user.username)
// //         // await AsyncStorage.setItem('tokenn',api.token)
      
// //           if (api.token) {
// //             console.warn('tokenget set now')

// //             navigation.navigate('chatlist')
// //           }
   

// //     } catch (error) {
// //       console.warn('firsterr',error)
// //     }

 

// //     } else {
// //       // Show an error message if the credentials are incorrect
// //       Alert.alert('Invalid Credentials', 'Please check your username and password.');
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.header}>Login</Text>
      
// //       <TextInput
// //         style={styles.input}
// //         placeholder="Username"
// //         value={username}
// //         onChangeText={(text) => setUsername(text)}
// //       />
      
// //       <TextInput
// //         style={styles.input}
// //         placeholder="Password"
// //         secureTextEntry
// //         value={password}
// //         onChangeText={(text) => setPassword(text)}
// //       />
      
// //       <Button title="Login" onPress={handleLogin} />
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     padding: 20,
// //   },
// //   header: {
// //     fontSize: 24,
// //     marginBottom: 20,
// //     textAlign: 'center',
// //   },
// //   input: {
// //     height: 50,
// //     borderColor: '#ccc',
// //     borderWidth: 1,
// //     marginBottom: 20,
// //     paddingLeft: 10,
// //   },
// // });

// // export default loging;





// import React, { useState } from 'react';
// import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// const loging = () => {
//     let navigation=useNavigation()
//   // State variables to store form inputs
//   const [email, setEmail] = useState('');

//   const [loding, setloding] = useState(false)
//   // const [password, setPassword] = useState('');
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

 

//     if (!confirmPassword) {
//       setConfirmPasswordError('Passwords plses inter');
//       isValid = false;
//     }
  
//     // If form is valid, proceed with signup logic
//     if (isValid) {
  
//       try {
//         const api=await  (await axios.post('https://final-chat-sever-1-1.onrender.com/saveuser/login',{username:email,password:confirmPassword})).data
//         console.warn('first',api)
//         setloding(true)
//     await AsyncStorage.setItem('tokenn',api.token)
//     await AsyncStorage.setItem('username',api.user.username)
//         // await AsyncStorage.setItem('tokenn',api.token)
      
//           if (api.token) {
//             console.warn('tokenget set now')

//             // Alert.alert('data',JSON.stringify(api.user.username))

       


//             navigation.navigate('adduser',{"usernamem":api.user.username})
//           }
   

//     } catch (error) {
//       console.warn('firsterr',error)
//     }
  

   

   
//       // Here you would send the data to your server or API
//     } else {
//     console.warn('Error', 'Please fix the validation errors');
//     }
//   };

//   const apicall=async()=>{
//   let token= await AsyncStorage.getItem('username')
//   Alert.alert(JSON.stringify('fsadf'))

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

        
//     </View>
//       {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

//       {/* Confirm Password Input */}
//     <View style={{width:300 ,display:'flex',flexDirection:'row'}}>
//     <TextInput
//         style={[styles.input, confirmPasswordError ? styles.inputError : null]}
//         placeholder=" Password"
//         secureTextEntry={!confirmPasswordVisible}
//         value={confirmPassword}
//         onChangeText={setConfirmPassword}
//       />
//        <TouchableOpacity style={{marginTop:24}} onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
//         </TouchableOpacity>
//     </View>
//       {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}

//       {/* Signup Button */}


//       <View>
//       <TouchableOpacity onPress={(()=>navigation.navigate('singup'))}>
//       <Text>Crate new account</Text>
//       </TouchableOpacity>
//       </View>
//       <Button title="loging" onPress={handleSignup} />

//    {loding?  <ActivityIndicator size="large" color="#00ff00" />:null}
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

// export default loging;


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
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loding, setloding] = useState(false)


  let navigation=useNavigation()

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
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async() => {
    setloding(true)
    if (validate()) {
      // Perform login logic

          

      try {
                const api=await  (await axios.post('http://192.168.34.92:4000/saveuser/login',{username:username,password:password})).data
                console.warn('first',api)
                // setloding(true)
            await AsyncStorage.setItem('tokenn',api.token)
            await AsyncStorage.setItem('username',api.user.username)
                // await AsyncStorage.setItem('tokenn',api.token)
               Alert.alert("toekn",api.token)
                  if (api.token) {
                    console.warn('tokenget set now')
        
                    Alert.alert('data',JSON.stringify(api.user.username))
        
               
        
        
                    navigation.navigate('chatlist',{"usernamem":api.user.username})
                  }
                  setloding(false)
        
            } catch (error) {
              console.warn('firsterr',error)
            }
          
      console.log('Username:', username);
      console.log('Password:', password);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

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

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>
     <TouchableOpacity  onPress={()=>navigation.navigate("singup")}>
     <Text>caaaarte auucount</Text>
     </TouchableOpacity>

     {
      loding?<ActivityIndicator></ActivityIndicator> :null
     }
     
    </View>
  );
};

export default LoginScreen;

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
    backgroundColor: '#007bff',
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
