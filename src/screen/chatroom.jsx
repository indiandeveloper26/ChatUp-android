import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, ScrollView } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import io from 'socket.io-client';
import axios from 'axios';

// Connect to the Socket.IO server
const socket = io('http://localhost:4000');  // Replace with your server's IP address if needed

const room = ({route}) => {

  const { item } = route.params;


Alert.alert(JSON.stringify(item))

console.warn('usrnmae','useraddd')

  // Alert.alert(item)

  const [localgetnema, setusernam] = useState(null);



//   let userget= async()=>{
  
 
//  try {
//   const api=await axios.post('http://192.168.31.144:4000/saveuser/adduser',{adduser:item,username:localusernam})
//   console.warn(api)
//   Alert.alert('pass')
//  } catch (error) {
//   console.warn('error',error)
//   Alert.alert('error')
//  }
 



 
 
//    }


useEffect(() => {

  // userget()

}, [])







// all statat here

const [socket, setSocket] = useState(null);
const [username, setUsername] = useState('');
const [recipientUsername, setRecipientUsername] = useState('');
const [socketId, setSocketId] = useState(null);
const [usernames, setusername] = useState('');
const [localusername, setlocalusername] = useState('');
const [chatmess,setMessagess ] = useState('');
// all statat here

const [usrma, setusrma] = useState()
let userlocal=async()=>{
 
    const getusrname= await AsyncStorage.getItem('username')
    
    setusrma(getusrname)
   
  }
  useEffect(() => {
    userlocal()
  
   
  }, [])
  




useEffect(() => {
  const socketInstance = io('http://192.168.31.144:4000'); // Connect to the server
  setSocket(socketInstance);

  // Listen for username set confirmation

    

      socketInstance.on('privateMessage', (data) => {
    setMessagess((prevMessages) => [...prevMessages, `${data.from}: ${data.message}`]);

    console.log('private',data)
  });


  socketInstance.on('usernameSet', (data) => {

    console.log('private',data)
  });
  // Listen for private messages from other users


  // Listen for errors (e.g., user not found)
  socketInstance.on('error', (msg) => {
    console.error(msg);
  });

  // Get the socket.id once connected
  socketInstance.on('connect', () => {
    setSocketId(socketInstance.id);
  });

  return () => {
    socketInstance.disconnect();
  };
}, []);

// socket.on("hello",(data)=>{
//   console.log(data)
// })


const setUser = () => {
  if (socket) {

try {
      socket.emit('setUsername',usrma );

} catch (error) {

console.warn(error)

}      // Alert.alert('setuser')

  }



};
useEffect(() => {

  
setUser()
}, [])





const sendPrivateMessage = () => {

  setMessages((pre)=>[...pre,message])
 
    socket.emit('sendMessage', 'kahna', message);
     // Clear the input field after sending the message

     setMessage('')
  
};



// Alert.alert('usr ',item)
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);


  return (

   
    

<>



<Button title='setuser' onPress={()=>setUser()}></Button>
</>


 
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  message: {
    fontSize: 18,
    marginVertical: 5,
  },
});

export default room;
