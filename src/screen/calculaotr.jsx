

// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// const call = () => {

//   let navigation=useNavigation()


//   const longfun=async()=>{
//   //  Alert.alert("tjoken here")
//          const pass = await AsyncStorage.getItem('tokenn')
//           // Alert.alert("tjoken here",JSON.stringify(pass))
// if (!pass) {
//   navigation.navigate('loging')

// }
// else{
//   navigation.navigate('chatlist')

// }
//   }








//   const [input, setInput] = useState('');

//   const handlePress = (value) => {
//     setInput(input + value);
//   };

//   const handleClear = () => {
//     setInput('');
//   };

//   const handleCalculate = () => {
//     try {
//       setInput(eval(input).toString());
//     } catch (error) {
//       setInput('Error');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.result}>{input}</Text>
//       <View style={styles.buttonContainer}>
//         <View style={styles.row}>
//           <TouchableOpacity onLongPress={()=>navigation.navigate('gifted')} style={styles.button} onPress={() => handlePress('7')}>
//             <Text style={styles.buttonText}>7</Text>
//           </TouchableOpacity>
//           <TouchableOpacity  onLongPress={()=>navigation.navigate("serach")} style={styles.button} onPress={() => handlePress('8')}>
//             <Text style={styles.buttonText}>8</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('9')}>
//             <Text style={styles.buttonText}>9</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('/')}>
//             <Text style={styles.buttonText}>/</Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.row}>
//           <TouchableOpacity onLongPress={()=>navigation.navigate("loging")} style={styles.button} onPress={() => handlePress('4')}>
//             <Text style={styles.buttonText}>4</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onLongPress={()=>navigation.navigate("singup")} style={styles.button} onPress={() => handlePress('5')}>
//             <Text style={styles.buttonText}>5</Text>
//           </TouchableOpacity>
//           <TouchableOpacity  onLongPress={()=>navigation.navigate("adduser")} style={styles.button} onPress={() => handlePress('6')}>
//             <Text style={styles.buttonText}>6</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('*')}>
//             <Text style={styles.buttonText}>*</Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.row}>
//           <TouchableOpacity onLongPress={()=>navigation.navigate('loging')} style={styles.button} onPress={() => handlePress('1')}>
//             <Text style={styles.buttonText}>1</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('2')}>
//             <Text style={styles.buttonText}>2</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onLongPress={()=>navigation.navigate('gifted')} style={styles.button} onPress={() => handlePress('3')}>
//             <Text style={styles.buttonText}>3</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('-')}>
//             <Text style={styles.buttonText}>-</Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.row}>
//           <TouchableOpacity style={styles.button} onPress={() => handlePress('0')}>
//             <Text style={styles.buttonText}>0</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onLongPress={()=>longfun()} style={styles.button} onPress={handleClear}>
//             <Text style={styles.buttonText}>C</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.button} onPress={handleCalculate}>
//             <Text style={styles.buttonText}>=</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onLongPress={()=>Alert.alert("Ee")} style={styles.button} onPress={() => handlePress('+')}>
//             <Text style={styles.buttonText}>+</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     marginBottom:22

//   },
//   result: {
//     fontSize: 40,
//     marginBottom: 20,
//     padding: 10,
//     width: '100%',
//     textAlign: 'right',
//     backgroundColor: '#ccc',
//   },
//   buttonContainer: {
//     width: '80%',
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   button: {
//     width: 70,
//     height: 70,
//     backgroundColor: '#f0f0f0',
//     margin: 5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 35,
//   },
//   buttonText: {
//     fontSize: 24,
//   },
// });

// export default call;



import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Call = () => {
  const navigation = useNavigation();
  const [input, setInput] = useState('');

  // Check token and navigate accordingly
  const checkTokenAndNavigate = async () => {
    const pass = await AsyncStorage.getItem('tokenn');
    if (!pass) {
      navigation.navigate('loging');
    } else {
      navigation.navigate('chatlist');
    }
  };

  // Update input when number or operator is pressed
  const handlePress = (value) => {
    setInput(input + value);
  };

  // Clear the input
  const handleClear = () => {
    setInput('');
  };

  // Perform the calculation
  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (error) {
      setInput('Error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.result}>{input}</Text>
      <View style={styles.buttonContainer}>
        {/* Row 1 */}
        <View style={styles.row}>
          <TouchableOpacity onLongPress={() => navigation.navigate('gifted')} style={styles.button} onPress={() => handlePress('7')}>
            <Text style={styles.buttonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={() => navigation.navigate('search')} style={styles.button} onPress={() => handlePress('8')}>
            <Text style={styles.buttonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('9')}>
            <Text style={styles.buttonText}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('/')}>
            <Text style={styles.buttonText}>/</Text>
          </TouchableOpacity>
        </View>
        {/* Row 2 */}
        <View style={styles.row}>
          <TouchableOpacity onLongPress={() => navigation.navigate('loging')} style={styles.button} onPress={() => handlePress('4')}>
            <Text style={styles.buttonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={() => navigation.navigate('singup')} style={styles.button} onPress={() => handlePress('5')}>
            <Text style={styles.buttonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={() => navigation.navigate('adduser')} style={styles.button} onPress={() => handlePress('6')}>
            <Text style={styles.buttonText}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('*')}>
            <Text style={styles.buttonText}>*</Text>
          </TouchableOpacity>
        </View>
        {/* Row 3 */}
        <View style={styles.row}>
          <TouchableOpacity onLongPress={() => navigation.navigate('loging')} style={styles.button} onPress={() => handlePress('1')}>
            <Text style={styles.buttonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('2')}>
            <Text style={styles.buttonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={() => navigation.navigate('gifted')} style={styles.button} onPress={() => handlePress('3')}>
            <Text style={styles.buttonText}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('-')}>
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>
        {/* Row 4 */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('0')}>
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={checkTokenAndNavigate} style={styles.button} onPress={handleClear}>
            <Text style={styles.buttonText}>C</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleCalculate}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
          <TouchableOpacity onLongPress={() => Alert.alert("Ee")} style={styles.button} onPress={() => handlePress('+')}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 22,
  },
  result: {
    fontSize: 40,
    marginBottom: 20,
    padding: 10,
    width: '100%',
    textAlign: 'right',
    backgroundColor: '#ccc',
  },
  buttonContainer: {
    width: '80%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    width: 70,
    height: 70,
    backgroundColor: '#f0f0f0',
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35,
  },
  buttonText: {
    fontSize: 24,
  },
});

export default Call;
