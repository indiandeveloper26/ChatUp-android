

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { View, Text, Button, Alert, TouchableOpacity, ActivityIndicator, BackHandler, StyleSheet } from 'react-native';
// import React, { useEffect, useState } from 'react';

// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import axios from 'axios';
// import Chatlistcom from '../sub-componet/chatlist';
// import Chatroo from '../sub-componet/chatlist';
// import Chatlistbeta from '../sub-componet/chatlist';
// import socket from '../component/socket';
// import Banner from '../component/banenr';
// // import Icon from 'react-native-vector-icons/FontAwesome';
// const ChatList = () => {





//   const [chatlist, setchatlist] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [delefress, setdelefress] = useState()
//   const navigation = useNavigation();

//   useEffect(() => {
//     const loadChats = async () => {
//       const storedChats = await AsyncStorage.getItem('chat_messages');
//       if (storedChats) {
//         setchatlist(JSON.parse(storedChats));
//       }
//     };
//     loadChats();


//     const handleMessage=async(data)=>{
//       setchatlist((prev) => {
//         const exists = prev.find(item => item.from === data.from);
//         let updated;
//         if (exists) {
//           updated = prev.map(item =>
//             item.from === data.from ? { ...item, message: data.message } : item
//           );
//         } else {
//           updated = [...prev, data];
//         }

//         AsyncStorage.setItem('chat_messages', JSON.stringify(updated));
//         return updated;
//       });
//     }

//     // socket.on('privateMessage', async (data) => {
//     //   console.log('datachat',data)
//     //   setchatlist((prev) => {
//     //     const exists = prev.find(item => item.from === data.from);
//     //     let updated;
//     //     if (exists) {
//     //       updated = prev.map(item =>
//     //         item.from === data.from ? { ...item, message: data.message } : item
//     //       );
//     //     } else {
//     //       updated = [...prev, data];
//     //     }

//     //     AsyncStorage.setItem('chat_messages', JSON.stringify(updated));
//     //     return updated;
//     //   });
//     // });


//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage');
//   }, []);

//   // useEffect(() => {
//   //   const fetchUsers = async () => {
//   //     const username = await AsyncStorage.getItem('username');
//   //     const alluser = (await axios.post(
//   //       "https://chat-server-v-3.onrender.com/saveuser/alluser",
//   //       { username: username }
//   //     )).data;

//   //     console.log('usernadta', alluser.datatt.addusername);
//   //     setchatlist(alluser.datatt.addusername);
//   //     setLoading(false); // loading complete
//   //   };

//   //   fetchUsers();
//   // }, [delefress]);

// //   const deleteChat = async (username) => {
// // console.log('usernameid',username)
// //        let delte=await axios.post("http://192.168.31.144:4000/delate",{id:username})
      
// //     // Alert.alert('Deleted', `${username} chat removed.`);
// //     setdelefress(+1)
// //   };

  
// //   const handleSetUsername = () => {
  
   
    
// //   };

//   let usernaem=async()=>{
//     let username= await AsyncStorage.getItem("username")
//     Alert.alert(username)
//     socket.emit("setUsername",username);
// // Alert.alert("hello")



   
//   }

//   useEffect(() => {
 
//     usernaem()
//   }, [])
  

//   return (
//     <View style={{ padding: 16 }}>

//       {/* <Banner/> */}

//       {/* <Button title='Find User' onPress={() => navigation.navigate("serach")} />

//       <Text style={{ fontSize: 20, fontWeight: 'bold', marginVertical: 10 }}>Chat List</Text>

//       {loading ? (
//         <ActivityIndicator size="large" color="#0000ff" />
//       ) : (
//         chatlist.map((item, index) => (
//           <View key={index} style={{ padding: 10, borderBottomWidth: 1, borderColor: '#ccc' }}>
//             <Text style={{ fontWeight: 'bold' }}>{item.adduser}</Text>

//             <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//               <TouchableOpacity onPress={() => navigation.navigate("chatroom", { item })}>
//                 <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                   <Text style={{ marginRight: 20 }}>{item.message}</Text>
//                   <Text style={{ color: 'green', marginRight: 20 }}>online</Text>
//                 </View>
//               </TouchableOpacity>

//               <TouchableOpacity onPress={() => deleteChat(item._id)}>
//                 <Icon name="delete" size={30} color="#900" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         ))
//       )} */}

//       {/* <Button title='serach' onPress={()=>navigation.navigate("serach")}></Button> */}

//       <TouchableOpacity
//       style={styles.button}
//       onPress={() => navigation.navigate("serach")}
//     >
//       <Text style={styles.buttonText}>Add User</Text>
//       <Icon name="adduser" size={30} color="white" />
//     </TouchableOpacity>

// <Chatlistbeta/>
//     </View>
//   );
// };

// export default ChatList;


// const styles = StyleSheet.create({
//   button: {
//     display: 'flex',
//     width: 180,
//     marginLeft: 'auto',
//     marginRight: 'auto',
//     justifyContent: 'space-between',
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'green',
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderRadius: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });


import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';
import socket from '../component/socket';
import Chatlistbeta from '../sub-componet/chatlist';  // Yehi main list component hai

const ChatList = () => {
  const [chatlist, setChatlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  // Function to load chats from AsyncStorage
  const loadChats = async () => {
    try {
      const storedChats = await AsyncStorage.getItem('chatList'); // ✅ Correct key
      if (storedChats) {
        setChatlist(JSON.parse(storedChats));
      }
    } catch (error) {
      console.error('Failed to load chats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle incoming messages from socket
  const handleMessage = async (data) => {
    setChatlist((prev) => {
      const exists = prev.find(item => item.from === data.from);
      let updated;
      if (exists) {
        updated = prev.map(item =>
          item.from === data.from ? { ...item, message: data.message } : item
        );
      } else {
        updated = [...prev, data];
      }

      AsyncStorage.setItem('chatList', JSON.stringify(updated)); // ✅ Save with correct key
      return updated;
    });
  };

  // Set username on socket connect
  const setUsernameOnSocket = async () => {
    try {
      let username = await AsyncStorage.getItem('username');
      if (username) {
        socket.emit('setUsername', username);
      }
    } catch (error) {
      console.error('Failed to set username on socket:', error);
    }
  };

  useEffect(() => {
    loadChats();
    setUsernameOnSocket();

    socket.on('privateMessage', handleMessage);

    return () => {
      socket.off('privateMessage', handleMessage);
    };
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      
      {/* Add User Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("serach")} // Search screen navigation
      >
        <Text style={styles.buttonText}>Add User</Text>
        <Icon name="adduser" size={30} color="white" />
      </TouchableOpacity>

      {/* Chat List */}
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Chatlistbeta />
      )}
    </View>
  );
};

export default ChatList;

// Styles
const styles = StyleSheet.create({
  button: {
    display: 'flex',
    width: 180,
    marginLeft: 'auto',
    marginRight: 'auto',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'green',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
