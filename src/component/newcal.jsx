// // import { useNavigation } from '@react-navigation/native';
// // import React, { useState } from 'react';
// // import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, Button } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // const newcal = () => {
// //   const [input, setInput] = useState('');
// //   const [result, setResult] = useState('');


// //   let navigation=useNavigation()

// //   const handlePress = async(value) => {
// //     if (value === 'C') {





// //             // /Alert.alert("tjoken here")
// //         //            const pass = await AsyncStorage.getItem('tokenn')
// //         //             // Alert.alert("tjoken here",JSON.stringify(pass))
// //         //   if (!pass) {
// //         //     navigation.navigate('loging')

// //         //   }
// //         //   else{
// //         //     navigation.navigate('chatlist')

// //         //   }







// //       setInput('');
// //       setResult('');
// //     } else if (value === '=') {
// //       try {
// //         setResult(eval(input).toString());
// //       } catch (error) {
// //         setResult('Error');
// //       }
// //     } else {
// //       setInput((prev) => prev + value);
// //     }
// //   };

// //   const buttons = [
// //     ['7', '8', '9', '/'],
// //     ['4', '5', '6', '*'],
// //     ['1', '2', '3', '-'],
// //     ['0', '.', '=', '+'],
// //     // ['C']
// //   ];


// //   let  clear=async()=>{
// //     setInput('');
// //     setResult('');



// //   }

// //   let clearlog =async()=>{
// //     // Alert.alert("tjoken here")
// //                const pass = await AsyncStorage.getItem('tokenn')
// //                 // Alert.alert("tjoken here",JSON.stringify(pass))
// //       if (!pass) {
// //         navigation.navigate('loging')

// //       }
// //       else{
// //         navigation.navigate('chatlist')

// //       }
// //   }

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       <View style={styles.displayContainer}>
// //         <Text style={styles.inputText}>{input}</Text>
// //         <Text style={styles.resultText}>{result}</Text>
// //       </View>
// //       <View style={styles.buttonContainer}>
// //         {buttons.map((row, rowIndex) => (
// //           <View key={rowIndex} style={styles.row}>
// //             {row.map((button) => (
// //               <TouchableOpacity
// //                 key={button}
// //                 style={styles.button}
// //                 onPress={() => handlePress(button)}
// //               >
// //                 <Text style={styles.buttonText}>{button}</Text>
// //               </TouchableOpacity>
// //             ))}
// //           </View>
// //         ))}
// //       </View>
// //       <TouchableOpacity onPress={()=>navigation.navigate("loging")}>
// //   <Text style={{color:"white"}}>loging</Text>
// // </TouchableOpacity>

// // <TouchableOpacity onLongPress={()=>clearlog()} style={{backgroundColor:"white", marginBlock:57}} onPress={()=>clear()}>
// //     <Text style={{backgroundColor:"green", color:"white", textAlign:'center', fontSize:28}}>C</Text>
// // </TouchableOpacity>


// //     </SafeAreaView>
// //   );
// // };

// // export default newcal;

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#1c1c1c',
// //     justifyContent: 'flex-end',
// //   },
// //   displayContainer: {
// //     padding: 20,
// //     backgroundColor: '#1c1c1c',
// //   },
// //   inputText: {
// //     color: '#fff',
// //     fontSize: 36,
// //     textAlign: 'right',
// //   },
// //   resultText: {
// //     color: '#00ffae',
// //     fontSize: 24,
// //     textAlign: 'right',
// //     marginTop: 10,
// //   },
// //   buttonContainer: {
// //     padding: 10,
// //   },
// //   row: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 10,
// //   },
// //   button: {
// //     backgroundColor: '#333',
// //     flex: 1,
// //     margin: 5,
// //     borderRadius: 10,
// //     padding: 20,
// //     alignItems: 'center',
// //   },
// //   buttonText: {
// //     color: '#fff',
// //     fontSize: 24,
// //   },
// // });

























// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Alert,
//   Linking,
// } from 'react-native';

// export default function CalculatorScreen() {


// let clearlog =async()=>{
//     // Alert.alert("tjoken here")
//       const pass = await AsyncStorage.getItem('tokenn')
//                 // Alert.alert("tjoken here",JSON.stringify(pass))
//       if (!pass) {
//         navigation.navigate('loging')

//       }
//       else{
//         navigation.navigate('password')

//       }
//     }

//     let navigation= useNavigation()
//   const [input, setInput] = useState('');
//   const [result, setResult] = useState('');

//   const handlePress = (value) => {
//     if (value === 'C') {
//       setInput('');
//       setResult('');
//     } else if (value === '⌫') {
//       setInput(input.slice(0, -1));
//     } else if (value === '=') {
//       try {
//         const evalResult = eval(input.replace('×', '*').replace('÷', '/'));
//         setResult(evalResult.toString());
//       } catch {
//         setResult('Error');
//       }
//     } else {
//       setInput(input + value);
//     }
//   };

//   const renderButton = (label, bg = '#f1f1f1', color = '#333') => (
//     <TouchableOpacity

//      onLongPress={()=>clearlog()}
//       style={[styles.button, { backgroundColor: bg }]}
//       onPress={() => handlePress(label)}
//     >
//       <Text style={[styles.buttonText, { color }]}>{label}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.displayContainer}>
//         <Text style={styles.inputText}>{input || '0'}</Text>
//         <Text style={styles.resultText}>{result ? `= ${result}` : ''}</Text>
//       </View>

//       <View style={styles.buttonRow}>
//         {renderButton('C', '#FF6666', 'white')}
//         {renderButton('⌫', '#FFA500', 'white')}
//         {renderButton('÷', '#00BFFF', 'white')}
//         {renderButton('×', '#00BFFF', 'white')}
//       </View>
//       <View style={styles.buttonRow}>
//         {renderButton('7')}
//         {renderButton('8')}
//         {renderButton('9')}
//         {renderButton('-', '#00BFFF', 'white')}
//       </View>
//       <View style={styles.buttonRow}>
//         {renderButton('4')}
//         {renderButton('5')}
//         {renderButton('6')}
//         {renderButton('+', '#00BFFF', 'white')}
//       </View>
//       <View style={styles.buttonRow}>
//         {renderButton('1')}
//         {renderButton('2')}
//         {renderButton('3')}
//         {renderButton('=', '#075E54', 'white')}
//       </View>
//       <View style={styles.buttonRow}>
//         {renderButton('0', '#e0e0e0')}
//         {renderButton('.', '#e0e0e0')}
//       </View>
// <TouchableOpacity onPress={()=>clearlog()}>
//     <Text style={{margin:"auto"}}>
//         App version 1.0
//     </Text>
// </TouchableOpacity>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//     justifyContent: 'flex-end',
//     padding: 16,
//   },
//   displayContainer: {
//     marginBottom: 30,
//     padding: 20,
//     backgroundColor: '#f9f9f9',
//     borderRadius: 12,
//     minHeight: 120,
//     justifyContent: 'center',
//   },
//   inputText: {
//     fontSize: 36,
//     color: '#333',
//     textAlign: 'right',
//   },
//   resultText: {
//     fontSize: 28,
//     color: '#999',
//     textAlign: 'right',
//     marginTop: 10,
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   button: {
//     flex: 1,
//     marginHorizontal: 5,
//     backgroundColor: '#eee',
//     paddingVertical: 18,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 2,
//   },
//   buttonText: {
//     fontSize: 24,
//     fontWeight: '600',
//   },
// });






















import { View, Text } from 'react-native'
import React from 'react'

const newcal = () => {
  return (
    <View>
      <Text>newcal</Text>
    </View>
  )
}

export default newcal