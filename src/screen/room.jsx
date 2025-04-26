// import React, { useEffect, useState } from 'react';
// import { View, Text, Button, Alert } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// // import from global socket.js
// import socket from '../component/socket';
// import ChatScreen from '../component/chatscreen';
// import { io } from 'socket.io-client';
// const roomc = ({route}) => {

//   // const { item } = route.params;
//   const [username, setUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [connected, setConnected] = useState(false);

//   useEffect(() => {

//     const socket = io(' http://192.168.31.144:4000',)
//     const joinChat = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       if (storedUsername) {
//         setUsername(storedUsername);
//     //  Alert.alert("usernmae0,",storedUsername)
//         // Connect and setup listeners
//         if (!socket.connected) {
//           socket.connect();
//           // Alert.alert("usernmae0,",storedUsername)
//         }

//         socket.emit('setUsername', storedUsername);

//         socket.on('usernameSet', (msg) => {
//           console.log(msg);
//           setConnected(true);
//         });

//         socket.on('privateMessage', (data) => {
//           setMessages((prev) => [...prev, data]);
//         });

//         socket.on('disconnect', () => {
//           console.log('Disconnected from server');
//           setConnected(false);
//         });
//       }

//       // Alert.alert("hello")
//     };

//     joinChat();

//     // Cleanup on unmount
//     return () => {
//       socket.off('privateMessage');
//       socket.off('usernameSet');
//       // 👇 Don't disconnect here, so when user comes back, socket is still connected
//     };
//   }, []);


  
// const sendPrivateMessage = () => {

//     // setMessages((pre)=>[...pre,message])
   
//       socket.emit('sendMessage', item.adduser, 'private mess');
//        // Clear the input field after sending the message
  
 
    
//   };

//   return (
//     // <View style={{ padding: 20 }}>
//     //   <Text>👤 Username: {username}</Text>
//     //   {/* <Text>👤  {JSON.stringify(item)}</Text> */}
//     //   <Text>Socket.IO Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</Text>
//     //   {messages.map((msg, index) => (
//     //     <Text key={index}>{msg.from}: {msg.message}</Text>
//     //   ))}


//     //   <Button onPress={()=>sendPrivateMessage()} title='private megg'></Button>

//     //   {/* <Text>👤  {JSON.stringify(item.adduser)}</Text> */}
//     // </View>
// <>
// {/* //   <Text>👤  {JSON.stringify(item.adduser)}</Text> */}

// <Text>Socket.IO Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</Text>
// <ChatScreen sendr={'sahil'} />
// </>

//   );
// };

// export default roomc;

import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import from global socket.js
import socket from '../component/socket';
import ChatScreen from '../component/chatscreen';
const roomc = ({route}) => {

  // const { item } = route.params;
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const joinChat = async () => {
      const storedUsername = await AsyncStorage.getItem('username');
      if (storedUsername) {
        setUsername(storedUsername);

        // Connect and setup listeners
        if (!socket.connected) {
          socket.connect();
        }

        socket.emit('setUsername', storedUsername);

        socket.on('usernameSet', (msg) => {
          console.log(msg);
          setConnected(true);
        });

        socket.on('privateMessage', (data) => {
          setMessages((prev) => [...prev, data]);

          console.warn('mess',data)
        });

        socket.on('disconnect', () => {
          console.log('Disconnected from server');
          setConnected(false);
        });
      }
    };

    joinChat();

    // Cleanup on unmount
    return () => {
      socket.off('privateMessage');
      socket.off('usernameSet');
      // 👇 Don't disconnect here, so when user comes back, socket is still connected
    };
  }, []);


  
// const sendPrivateMessage = () => {

//     // setMessages((pre)=>[...pre,message])
   
//       socket.emit('sendMessage', item.adduser, 'private mess');
//        // Clear the input field after sending the message
  
 
    
//   };

  return (
    // <View style={{ padding: 20 }}>
    //   <Text>👤 Username: {username}</Text>
    //   {/* <Text>👤  {JSON.stringify(item)}</Text> */}
    //   <Text>Socket.IO Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</Text>
    //   {messages.map((msg, index) => (
    //     <Text key={index}>{msg.from}: {msg.message}</Text>
    //   ))}


    //   <Button onPress={()=>sendPrivateMessage()} title='private megg'></Button>

    //   {/* <Text>👤  {JSON.stringify(item.adduser)}</Text> */}
    // </View>
<>
{/* //   <Text>👤  {JSON.stringify(item.adduser)}</Text> */}

<Text>Socket.IO Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</Text>
<ChatScreen sendr={'duggu'} />
</>

  );
};

export default roomc;