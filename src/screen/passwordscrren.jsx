import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableHighlight } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function PasswordScreen() {

    let navigation= useNavigation()
  const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

    let veryfypass=async()=>{
        let pass= await AsyncStorage.getItem('userpassword')
      let token= await AsyncStorage.getItem('tokenn')
        // Alert.alert("usernapass",JSON.stringify(`pass${pass} tokenn${token}`))


        if (pass===password) {
navigation.navigate("ChatList")

        }
        else{
   Alert.alert(" plses inter valid password")

        }
    }
useEffect(() => {


}, [])


//   const handleCheckPassword = async () => {
//     try {
//       const savedPassword = await AsyncStorage.getItem('appPassword');

//       if (savedPassword) {
//         if (password === savedPassword) {
//           // ✅ Match ho gaya, navigate karo
//           navigation.replace('Home');
//         } else {
//           setError('Invalid Password');
//         }
//       } else {
//         setError('No password saved locally!');
//       }
//     } catch (err) {
//       console.log(err);
//       setError('Something went wrong');
//     }
//   };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter Password:</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
      />
      {/* {error.length > 0 && <Text style={styles.error}>{error}</Text>} */}

      <Button title="Check Password" onPress={veryfypass} />
      <TouchableHighlight onPress={()=>navigation.navigate("singup")}>
        <Text>
            go singup
        </Text>
      </TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  label: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
});










