// // import React, { useState, useEffect } from 'react';
// // import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, ScrollView } from 'react-native';

// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import io from 'socket.io-client';
// // import axios from 'axios';
// // import { useNavigation } from '@react-navigation/native';
// // import socket from '../component/socket';

// // // Connect to the Socket.IO server
// //   // Replace with your server's IP address if needed

// // const room = ({route}) => {

// //   const { itemm } = route.params;

// //   console.log ('chatroom',user)

// //   Alert.alert("mess",JSON.stringify(itemm.from))

// // let navigation= useNavigation()
// // // Alert.alert(JSON.stringify(item))

// // console.warn('usrnmae','useraddd')

// //   // Alert.alert(item)

// //   const [localgetnema, setusernam] = useState(null);




 



 
 
// // //    }


// // useEffect(() => {

// //   // userget()

// // }, [])







// // // all statat here


// // const [username, setUsername] = useState('');
// // const [recipientUsername, setRecipientUsername] = useState('');
// // const [socketId, setSocketId] = useState(null);
// // const [usernames, setusername] = useState('');
// // const [localusername, setlocalusername] = useState('');
// // const [chatmess,setMessagess ] = useState('');
// // // all statat here

// // const [usrma, setusrma] = useState()
// // let userlocal=async()=>{
 
// //     const getusrname= await AsyncStorage.getItem('username')
    
// //     setusrma(getusrname)
// //     Alert.alert("username",getUsername)
   
// //   }

// //   useEffect(() => {
// //   userlocal()
// //   }, [third])
  




// // useEffect(() => {




  

    

// //       socket.on('privateMessage', (data) => {
// //     setMessagess((prevMessages) => [...prevMessages, `${data.from}: ${data.message}`]);

// //     console.log('private',data)
// //   });


// //   socketInstance.on('usernameSet', (data) => {

// //     console.log('private',data)
// //   });


// //   socketInstance.on('server', (data) => {

// //     console.log('private',data)
// //   });
// //   // Listen for private messages from other users


// //   // Listen for errors (e.g., user not found)
// //   socketInstance.on('error', (msg) => {
// //     console.error(msg);
// //   });

// //   // Get the socket.id once connected
// //   socketInstance.on('connect', () => {
// //     setSocketId(socketInstance.id);
// //   });

// //   return () => {
// //     socketInstance.disconnect();
// //   };
// // }, []);

// // // socket.on("hello",(data)=>{
// // //   console.log(data)
// // // })

// // // const setUser = async() => {
// // //   const getusrname= await AsyncStorage.getItem('username')
// // //   Alert.alert("usename connect",getusrname)

// // //   socket.emit('setUsername','sahil' );
// // // //   if (socket) {

// // // // try {
// // // //       socket.emit('setUsername','sahil' );
// // // //       Alert.alert("usename connect")

// // // // } catch (error) {

// // // // console.warn(error)

// // // // }      // Alert.alert('setuser')

// // // //   }



// // // };

// // // useEffect(() => {

  
// // // setUser()
// // // }, [])


// // useEffect(() => {
// //   const getUsername = async () => {
// //     try {
// //       const storedUsername = await AsyncStorage.getItem('username');
// //       if (storedUsername) {
// //         setUsername(storedUsername);
// //         socketInstance.emit('setUsername', 'sahilindia');

// //         Alert.alert("serusername")
// //       }
// //     } catch (e) {
// //       console.log('Error fetching username:', e);
// //     }
// //   };

// //   getUsername();
// // }, []);



// // const sendPrivateMessage = () => {

// //   setMessages((pre)=>[...pre,message])
 
// //     socket.emit('sendMessage', 'kahna', message);
// //      // Clear the input field after sending the message

// //      setMessage('')
  
// // };



// // // Alert.alert('usr ',item)
// //   const [message, setMessage] = useState('');
// //   const [messages, setMessages] = useState([]);










// //   useEffect(() => {
// //     const getUsername = async () => {
// //       try {
// //         const storedUsername = await AsyncStorage.getItem('username');
// //         if (storedUsername) {
// //           setUsername(storedUsername);
// //           socketInstance.emit('setUsername','sahil' );        
// //             Alert.alert("hello mot")
// //         }
// //       } catch (e) {
// //         console.log('Error fetching username:', e);
// //       }
// //     };

// //     getUsername();
// //   }, []);


// //   const getUsername = async () => {

// //     // setUsername(storedUsername);
// //     socket.emit('setUsername','sahil' );        
// //       Alert.alert("hello mot")
// //     // try {
// //     //   const storedUsername = await AsyncStorage.getItem('username');
// //     //   if (storedUsername) {
// //     //     setUsername(storedUsername);
// //     //     socket.emit('setUsername','sahil' );        
// //     //       Alert.alert("hello mot")
// //     //   }
// //     // } catch (e) {
// //     //   console.log('Error fetching username:', e);
// //     // }


// //   };




// //   return (

   
    

// // <>



// // <Button title='setuser' onPress={()=>getUsername()}></Button>


// // <Button title='setuser' onPress={()=>navigation.navigate("roomc")}></Button>
// // </>


 
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     paddingTop: 50,
// //     paddingHorizontal: 20,
// //   },
// //   input: {
// //     height: 40,
// //     borderColor: '#ddd',
// //     borderWidth: 1,
// //     marginBottom: 10,
// //     paddingHorizontal: 10,
// //   },
// //   message: {
// //     fontSize: 18,
// //     marginVertical: 5,
// //   },
// // });

// // export default room;


// // ChatRoom.js

// import React, { useEffect, useState } from 'react';
// import { View, Text, TextInput, Button, FlatList } from 'react-native';
// import io from 'socket.io-client';

// const socket = io('http://YOUR_LOCAL_IP:4000'); // Replace with your local IP if testing on physical device

// export default function ChatRoom() {
//   const [username, setUsername] = useState('');
//   const [isUsernameSet, setIsUsernameSet] = useState(false);
//   const [recipient, setRecipient] = useState('');
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);

//   useEffect(() => {
//     socket.on('usernameSet', (msg) => {
//       console.log(msg);
//       setIsUsernameSet(true);
//     });

//     socket.on('privateMessage', (data) => {
//       setMessages((prev) => [...prev, `${data.username}: ${data.message}`]);
//     });

//     socket.on('error', (msg) => {
//       alert(msg);
//     });

//     socket.on('test', (msg) => {
//       console.log('Test event from server:', msg);
//     });

//     return () => {
//       socket.disconnect();
//     };
//   }, []);

//   const handleSetUsername = () => {
//     socket.emit('setUsername', username);
//   };

//   const handleSendMessage = () => {
//     if (recipient && message) {
//       socket.emit('sendMessage', recipient, message);
//       setMessages((prev) => [...prev, `You: ${message}`]);
//       setMessage('');
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       {!isUsernameSet ? (
//         <>
//           <Text>Enter your username:</Text>
//           <TextInput
//             value={username}
//             onChangeText={setUsername}
//             placeholder="Username"
//             style={{ borderWidth: 1, marginBottom: 10 }}
//           />
//           <Button title="Set Username" onPress={handleSetUsername} />
//         </>
//       ) : (
//         <>
//           <Text>Send message to:</Text>
//           <TextInput
//             value={recipient}
//             onChangeText={setRecipient}
//             placeholder="Recipient username"
//             style={{ borderWidth: 1, marginBottom: 10 }}
//           />
//           <TextInput
//             value={message}
//             onChangeText={setMessage}
//             placeholder="Message"
//             style={{ borderWidth: 1, marginBottom: 10 }}
//           />
//           <Button title="Send Message" onPress={handleSendMessage} />

//           <Text style={{ marginTop: 20, fontWeight: 'bold' }}>Messages:</Text>
//           <FlatList
//             data={messages}
//             keyExtractor={(item, index) => index.toString()}
//             renderItem={({ item }) => <Text>{item}</Text>}
//           />
//         </>
//       )}
//     </View>
//   );
// }
