


// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { View, Text, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
// // import React, { useEffect, useState } from 'react';
// // import { useNavigation } from '@react-navigation/native';
// // import Icon from 'react-native-vector-icons/AntDesign';
// // import socket from '../component/socket';
// // import Chatlistbeta from '../sub-componet/chatlist';  // Yehi main list component hai

// // const ChatList = () => {
// //   const [chatlist, setChatlist] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   const navigation = useNavigation();

// //   // Function to load chats from AsyncStorage
// //   const loadChats = async () => {
// //     try {
// //       const storedChats = await AsyncStorage.getItem('chatList'); // ✅ Correct key
// //       if (storedChats) {
// //         setChatlist(JSON.parse(storedChats));
// //       }
// //     } catch (error) {
// //       console.error('Failed to load chats:', error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Handle incoming messages from socket
// //   const handleMessage = async (data) => {
// //     setChatlist((prev) => {
// //       const exists = prev.find(item => item.from === data.from);
// //       let updated;
// //       if (exists) {
// //         updated = prev.map(item =>
// //           item.from === data.from ? { ...item, message: data.message } : item
// //         );
// //       } else {
// //         updated = [...prev, data];
// //       }

// //       AsyncStorage.setItem('chatList', JSON.stringify(updated)); // ✅ Save with correct key
// //       return updated;
// //     });
// //   };

// //   // Set username on socket connect
// //   const setUsernameOnSocket = async () => {
// //     try {
// //       let username = await AsyncStorage.getItem('username');
// //       if (username) {
// //         socket.emit('setUsername', username);
// //       }
// //     } catch (error) {
// //       console.error('Failed to set username on socket:', error);
// //     }
// //   };

// //   useEffect(() => {
// //     loadChats();
// //     setUsernameOnSocket();

// //     socket.on('privateMessage', handleMessage);

// //     return () => {
// //       socket.off('privateMessage', handleMessage);
// //     };
// //   }, []);

// //   return (
// //     <View style={{ flex: 1, padding: 16 }}>
      
// //       {/* Add User Button */}
// //       <TouchableOpacity
// //         style={styles.button}
// //         onPress={() => navigation.navigate("serach")} // Search screen navigation
// //       >
// //         <Text style={styles.buttonText}>Add User</Text>
// //         <Icon name="adduser" size={30} color="white" />
// //       </TouchableOpacity>

// //       {/* Chat List */}
// //       {loading ? (
// //         <ActivityIndicator size="large" color="#0000ff" />
// //       ) : (
// //         <Chatlistbeta />
// //       )}
// //     </View>
// //   );
// // };

// // export default ChatList;

// // // Styles
// // const styles = StyleSheet.create({
// //   button: {
// //     display: 'flex',
// //     width: 180,
// //     marginLeft: 'auto',
// //     marginRight: 'auto',
// //     justifyContent: 'space-between',
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: 'green',
// //     paddingVertical: 12,
// //     paddingHorizontal: 15,
// //     borderRadius: 8,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 8,
// //     elevation: 4,
// //     marginBottom: 16,
// //   },
// //   buttonText: {
// //     color: 'white',
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //   },
// // });










// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
//   FlatList,
//   Image,
// } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import socket from '../component/socket';

// const ChatList = () => {
//   const [chatlist, setChatlist] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigation = useNavigation();

//   // Load chat list from local storage
//   const loadChats = async () => {
//     try {
//       const storedChats = await AsyncStorage.getItem('chatList');
//       if (storedChats) {
//         setChatlist(JSON.parse(storedChats));
//       }
//     } catch (error) {
//       console.error('Failed to load chats:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Socket listener for new private messages
//   const handleMessage = async (data) => {
//     setChatlist((prev) => {
//       const exists = prev.find(item => item.from === data.from);
//       let updated;

//       if (exists) {
//         updated = prev.map(item =>
//           item.from === data.from ? { ...item, message: data.message } : item
//         );
//       } else {
//         updated = [...prev, data];
//       }

//       AsyncStorage.setItem('chatList', JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const setUsernameOnSocket = async () => {
//     try {
//       let username = await AsyncStorage.getItem('username');
//       if (username) {
//         socket.emit('setUsername', username);
//       }
//     } catch (error) {
//       console.error('Failed to set username on socket:', error);
//     }
//   };

//   useEffect(() => {
//     loadChats();
//     setUsernameOnSocket();

//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, []);

//   const formatTime = (timestamp) => {
//     const date = new Date(timestamp);
//     const now = new Date();
//     const diff = now - date;
//     const oneDay = 24 * 60 * 60 * 1000;

//     if (diff > 7 * oneDay) {
//       return date.toLocaleDateString();
//     } else if (diff > oneDay) {
//       return date.toLocaleDateString('en-US', { weekday: 'short' });
//     } else {
//       const hours = date.getHours();
//       const minutes = date.getMinutes();
//       const ampm = hours >= 12 ? 'PM' : 'AM';
//       const h = hours % 12 || 12;
//       const m = minutes < 10 ? '0' + minutes : minutes;
//       return `${h}:${m} ${ampm}`;
//     }
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.chatItem}
//       onPress={() => navigation.navigate('chatroom', {
//         userphone: item.from,
//         resiverphone: item.to,
//         username: item.from,
//       })}
//       activeOpacity={0.8}
//     >
//       <Image
//         source={{
//           uri: `https://ui-avatars.com/api/?background=075E54&color=fff&name=${encodeURIComponent(item.from)}`,
//         }}
//         style={styles.avatar}
//       />
//       <View style={styles.chatInfo}>
//         <View style={styles.chatHeader}>
//           <Text style={styles.name} numberOfLines={1}>{item.from}</Text>
//           {item.timestamp && <Text style={styles.time}>{formatTime(item.timestamp)}</Text>}
//         </View>
//         <Text style={styles.lastMessage} numberOfLines={1}>
//           {item.message}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Add User Button */}
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => navigation.navigate("serach")}
//       >
//         <Text style={styles.buttonText}>Add User</Text>
//         <Icon name="adduser" size={24} color="white" />
//       </TouchableOpacity>

//       {/* Chat List */}
//       {loading ? (
//         <ActivityIndicator size="large" color="#075E54" style={{ marginTop: 40 }} />
//       ) : (
//         <FlatList
//           data={chatlist}
//           keyExtractor={(item, index) => index.toString()}
//           renderItem={renderItem}
//           contentContainerStyle={{ paddingBottom: 16 }}
//           ListEmptyComponent={
//             <Text style={styles.emptyListText}>No conversations yet</Text>
//           }
//         />
//       )}
//     </View>
//   );
// };

// export default ChatList;

// // Styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f9fafd',
//     padding: 16,
//   },
//   button: {
//     flexDirection: 'row',
//     alignSelf: 'center',
//     backgroundColor: '#28a745',
//     paddingVertical: 10,
//     paddingHorizontal: 18,
//     borderRadius: 10,
//     alignItems: 'center',
//     gap: 10,
//     marginBottom: 16,
//     elevation: 4,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   chatItem: {
//     flexDirection: 'row',
//     padding: 12,
//     marginVertical: 6,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: '#ddd',
//     marginRight: 12,
//     borderWidth: 1.5,
//     borderColor: '#075E54',
//   },
//   chatInfo: {
//     flex: 1,
//   },
//   chatHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 6,
//   },
//   name: {
//     fontSize: 17,
//     fontWeight: '600',
//     color: '#222',
//     maxWidth: '70%',
//   },
//   time: {
//     fontSize: 12,
//     color: '#888',
//   },
//   lastMessage: {
//     fontSize: 15,
//     color: '#444',
//   },
//   emptyListText: {
//     textAlign: 'center',
//     marginTop: 50,
//     fontSize: 16,
//     color: '#999',
//   },
// });







// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';

// const ChatList = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigation = useNavigation();

//   const [usernmae, setusernmae] = useState()

//   // ✅ Fetch all users from API
//   const fetchUsers = async () => {

//     let username=await AsyncStorage.getItem("username")

//     let lower= username.toLocaleLowerCase()

//     // Alert.alert(lower)
//     setusernmae(lower)
//     // Alert.alert(username)
//     try {
//       const res = await axios.post('http://10.119.234.92:4000/alluser', {
//         username: lower
//       });
//       setUsers(res.data.datatt.addusername);
//       console.log(res.data.datatt.addusername)
//     } catch (e) {
//       console.error('Failed to fetch users', e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ✅ Save chat to DB and navigate
//   const onUserPress = async (otherUsername) => {
//    navigation.navigate("chatroom",{item:otherUsername.adduser})

//   // Alert.alert(JSON.stringify(otherUsername.adduser))
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.chatItem}
//       onPress={() => onUserPress(item)}
//       activeOpacity={0.8}
//     >
//       <Image
//         source={{
//           uri: item.avatar ||
//             `https://ui-avatars.com/api/?name=${item.username}&background=075E54&color=fff`,
//         }}
//         style={styles.avatar}
//       />
//       <View style={styles.chatInfo}>
//         <Text style={styles.name}>{item.adduser}</Text>
//       </View>
//       <Icon name="right" size={20} color="#888" />
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color="#075E54" />
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {/* ✅ Add User Button */}
//       <TouchableOpacity
//         style={styles.addUserBtn}
//         onPress={() => navigation.navigate('serach')}
//       >
//         <Text style={styles.addUserText}>Add User</Text>
//         <Text>{usernmae}</Text>
//         <Icon name="adduser" size={22} color="white" />
//       </TouchableOpacity>

//       <FlatList
//         data={users}
//         keyExtractor={(item, index) => index.toString()}
//         renderItem={renderItem}
//         ListEmptyComponent={
//           <Text style={styles.emptyText}>No users found</Text>
//         }
//         contentContainerStyle={{ paddingBottom: 16 }}
//       />
//     </View>
//   );
// };

// export default ChatList;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
//   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   chatItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     padding: 12,
//     marginVertical: 6,
//     marginHorizontal: 16,
//     borderRadius: 10,
//     elevation: 2,
//   },
//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: '#ddd',
//     marginRight: 12,
//     borderWidth: 1.2,
//     borderColor: '#075E54',
//   },
//   chatInfo: { flex: 1 },
//   name: { fontSize: 16, fontWeight: '600', color: '#333' },
//   emptyText: {
//     textAlign: 'center',
//     marginTop: 40,
//     fontSize: 16,
//     color: '#888',
//   },
//   // ✅ Add User Button Styles
//   addUserBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'center',
//     backgroundColor: '#28a745',
//     paddingVertical: 10,
//     paddingHorizontal: 18,
//     borderRadius: 10,
//     marginBottom: 16,
//     elevation: 3,
//     gap: 10,
//   },
//   addUserText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });













