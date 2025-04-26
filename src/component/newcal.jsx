import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const newcal = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');


  let navigation=useNavigation()

  const handlePress = async(value) => {
    if (value === 'C') {





            // /Alert.alert("tjoken here")
        //            const pass = await AsyncStorage.getItem('tokenn')
        //             // Alert.alert("tjoken here",JSON.stringify(pass))
        //   if (!pass) {
        //     navigation.navigate('loging')
          
        //   }
        //   else{
        //     navigation.navigate('chatlist')
          
        //   }
            






      setInput('');
      setResult('');
    } else if (value === '=') {
      try {
        setResult(eval(input).toString());
      } catch (error) {
        setResult('Error');
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    // ['C']
  ];


  let  clear=async()=>{
    setInput('');
    setResult('');



  }

  let clearlog =async()=>{
    // Alert.alert("tjoken here")
               const pass = await AsyncStorage.getItem('tokenn')
                // Alert.alert("tjoken here",JSON.stringify(pass))
      if (!pass) {
        navigation.navigate('loging')
      
      }
      else{
        navigation.navigate('chatlist')
      
      }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.inputText}>{input}</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>
      <View style={styles.buttonContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button) => (
              <TouchableOpacity
                key={button}
                style={styles.button}
                onPress={() => handlePress(button)}
              >
                <Text style={styles.buttonText}>{button}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
      <TouchableOpacity onPress={()=>navigation.navigate("loging")}>
  <Text style={{color:"white"}}>loging</Text>
</TouchableOpacity>

<TouchableOpacity onLongPress={()=>clearlog()} style={{backgroundColor:"white", marginBlock:57}} onPress={()=>clear()}>
    <Text style={{backgroundColor:"green", color:"white", textAlign:'center', fontSize:28}}>C</Text>
</TouchableOpacity>


    </SafeAreaView>
  );
};

export default newcal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    padding: 20,
    backgroundColor: '#1c1c1c',
  },
  inputText: {
    color: '#fff',
    fontSize: 36,
    textAlign: 'right',
  },
  resultText: {
    color: '#00ffae',
    fontSize: 24,
    textAlign: 'right',
    marginTop: 10,
  },
  buttonContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#333',
    flex: 1,
    margin: 5,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
  },
});
