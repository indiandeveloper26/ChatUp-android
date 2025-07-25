



// // // ChatRoom.js
// // import React, { useState, useEffect, useRef } from 'react';
// // import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import socket from '../component/socket'; // Tumhara socket import

// // const ChatRoom = ({ route, navigation }) => {
// //   const { item, messagee } = route.params; // Dusre bande ka naam aur message
// //   const [message, setMessage] = useState('');
// //   const [messages, setMessages] = useState([]);
// //   const [username, setUsername] = useState('');
// //   const flatListRef = useRef();

// //   useEffect(() => {
// //     const getUsernameAndMessages = async () => {
// //       const storedUsername = await AsyncStorage.getItem('username');
// //       setUsername(storedUsername);

// //       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
// //       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

// //       if (messagee) {
// //         parsedMessages.push({
// //           from: item, // Jo user se aya
// //           to: storedUsername, // Apna username
// //           message: messagee,
// //           timestamp: new Date().toISOString(),
// //         });

// //         await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
// //       }

// //       setMessages(parsedMessages);
// //     };

// //     getUsernameAndMessages();

// //     navigation.setOptions({
// //       title: item,
// //     });
// //   }, [item, messagee, navigation]);

// //   useEffect(() => {
// //     if (!username) return;

// //     const handleMessage = (data) => {
// //       console.log('Received private message:', data);

// //       if (data.username === item || data.from === item) {
// //         const messageWithTimestamp = {
// //           ...data,
// //           timestamp: data.timestamp || new Date().toISOString(),
// //         };

// //         setMessages((prev) => {
// //           const updatedMessages = [...prev, messageWithTimestamp];
// //           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
// //           return updatedMessages;
// //         });
// //       }
// //     };

// //     socket.on('privateMessage', handleMessage);

   
// //    socket.on('privateMessage',(data)=>{
// //     console.log(data)
// //    })

// //     return () => {
// //       socket.off('privateMessage', handleMessage);
// //     };
// //   }, [username, item]);

// //   const sendMessage = () => {
// //     if (message.trim() !== '') {
// //       const msg = {
// //         from: username,
// //         to: item,
// //         message,
// //         timestamp: new Date().toISOString(),
// //       };

// //       socket.emit('sendMessage', item, message);

// //       setMessages((prev) => {
// //         const updatedMessages = [...prev, msg];
// //         AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
// //         return updatedMessages;
// //       });

// //       setMessage('');
// //     }
// //   };

// //   const renderItem = ({ item }) => {
// //     const isMe = item.from === username;
// //     return (
// //       <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
// //         <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
// //           {!isMe && <Text style={styles.messageText}>{item.from}</Text>}
// //           <Text style={styles.messageText}>{item.message}</Text>
// //           <Text style={styles.timestamp}>
// //             {item.timestamp
// //               ? new Date(item.timestamp).toLocaleTimeString([], {
// //                   hour: '2-digit',
// //                   minute: '2-digit',
// //                 })
// //               : ''}
// //           </Text>
// //         </View>
// //       </View>
// //     );
// //   };

// //   return (
// //     <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
// //       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
// //         <View style={styles.container}>
// //           <FlatList
// //             ref={flatListRef}
// //             data={messages}
// //             renderItem={renderItem}
// //             keyExtractor={(_, index) => index.toString()}
// //             onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
// //             onLayout={() => flatListRef.current.scrollToEnd({ animated: true })}
// //             style={{ flex: 1 }}
// //           />
// //           <View style={styles.inputContainer}>
// //             <TextInput
// //               value={message}
// //               onChangeText={setMessage}
// //               placeholder="Type a message"
// //               style={styles.input}
// //               placeholderTextColor="#999"
// //             />
// //             <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
// //               <Text style={{ color: '#fff' }}>Send</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </TouchableWithoutFeedback>
// //     </KeyboardAvoidingView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#eaeaea',
// //   },
// //   messageContainer: {
// //     flexDirection: 'row',
// //     paddingHorizontal: 10,
// //     marginVertical: 4,
// //   },
// //   leftAlign: {
// //     justifyContent: 'flex-start',
// //   },
// //   rightAlign: {
// //     justifyContent: 'flex-end',
// //   },
// //   messageBubble: {
// //     maxWidth: '75%',
// //     padding: 10,
// //     borderRadius: 10,
// //   },
// //   leftBubble: {
// //     backgroundColor: '#fff',
// //     borderTopLeftRadius: 0,
// //   },
// //   rightBubble: {
// //     backgroundColor: '#dcf8c6',
// //     borderTopRightRadius: 0,
// //   },
// //   messageText: {
// //     fontSize: 16,
// //   },
// //   timestamp: {
// //     fontSize: 10,
// //     color: '#555',
// //     textAlign: 'right',
// //     marginTop: 4,
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     padding: 10,
// //     backgroundColor: '#fff',
// //     borderTopColor: '#ccc',
// //     borderTopWidth: 1,
// //     alignItems: 'center',
// //   },
// //   input: {
// //     flex: 1,
// //     backgroundColor: '#f2f2f2',
// //     borderRadius: 20,
// //     paddingHorizontal: 15,
// //     paddingVertical: 8,
// //     fontSize: 16,
// //     marginBottom: 55,
// //   },
// //   sendButton: {
// //     marginLeft: 10,
// //     backgroundColor: '#007aff',
// //     paddingVertical: 10,
// //     paddingHorizontal: 15,
// //     borderRadius: 20,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// // });

// // export default ChatRoom;


























// // // import React, { useState, useEffect, useRef } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   FlatList,
// // //   StyleSheet,
// // //   KeyboardAvoidingView,
// // //   Platform,
// // //   Keyboard,
// // //   TouchableWithoutFeedback,
// // // } from 'react-native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import socket from '../component/socket';
// // // import Ionicons from 'react-native-vector-icons/Ionicons'; // WhatsApp jaisa send icon ke liye

// // // const ChatRoom = ({ route, navigation }) => {
// // //   const { item, messagee } = route.params;
// // //   const [message, setMessage] = useState('');
// // //   const [messages, setMessages] = useState([]);
// // //   const [username, setUsername] = useState('');
// // //   const flatListRef = useRef();

// // //   useEffect(() => {
// // //     const getUsernameAndMessages = async () => {
// // //       const storedUsername = await AsyncStorage.getItem('username');
// // //       setUsername(storedUsername);

// // //       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
// // //       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

// // //       if (messagee) {
// // //         parsedMessages.push({
// // //           from: item,
// // //           to: storedUsername,
// // //           message: messagee,
// // //           timestamp: new Date().toISOString(),
// // //         });
// // //         await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
// // //       }

// // //       setMessages(parsedMessages);
// // //     };

// // //     getUsernameAndMessages();

// // //     navigation.setOptions({
// // //       title: item,
// // //     });
// // //   }, [item, messagee, navigation]);

// // //   useEffect(() => {
// // //     if (!username) return;

// // //     const handleMessage = (data) => {
// // //       if (data.username === item || data.from === item) {
// // //         const messageWithTimestamp = {
// // //           ...data,
// // //           timestamp: data.timestamp || new Date().toISOString(),
// // //         };

// // //         setMessages((prev) => {
// // //           const updatedMessages = [...prev, messageWithTimestamp];
// // //           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
// // //           return updatedMessages;
// // //         });
// // //       }
// // //     };

// // //     socket.on('privateMessage', handleMessage);

// // //     return () => {
// // //       socket.off('privateMessage', handleMessage);
// // //     };
// // //   }, [username, item]);

// // //   const sendMessage = () => {
// // //     if (message.trim() === '') return;

// // //     const msg = {
// // //       from: username,
// // //       to: item,
// // //       message,
// // //       timestamp: new Date().toISOString(),
// // //     };

// // //     socket.emit('sendMessage', item, message);

// // //     setMessages((prev) => {
// // //       const updatedMessages = [...prev, msg];
// // //       AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
// // //       return updatedMessages;
// // //     });

// // //     setMessage('');
// // //   };

// // //   const renderItem = ({ item }) => {
// // //     const isMe = item.from === username;
// // //     return (
// // //       <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
// // //         <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
// // //           {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
// // //           <Text style={styles.messageText}>{item.message}</Text>
// // //           <Text style={styles.timestamp}>
// // //             {item.timestamp
// // //               ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
// // //               : ''}
// // //           </Text>
// // //         </View>
// // //       </View>
// // //     );
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView
// // //       style={styles.container}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// // //       keyboardVerticalOffset={90}
// // //     >
// // //       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
// // //         <View style={styles.inner}>
// // //           <FlatList
// // //             ref={flatListRef}
// // //             data={messages}
// // //             renderItem={renderItem}
// // //             keyExtractor={(_, index) => index.toString()}
// // //             onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
// // //             onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
// // //             style={{ flex: 1 }}
// // //             contentContainerStyle={{ paddingVertical: 10 }}
// // //           />
// // //           <View style={styles.inputContainer}>
// // //             <TextInput
// // //               value={message}
// // //               onChangeText={setMessage}
// // //               placeholder="Type a message"
// // //               style={styles.input}
// // //               placeholderTextColor="#999"
// // //               multiline={true}
// // //               returnKeyType="send"
// // //               onSubmitEditing={sendMessage}
// // //             />
// // //             <TouchableOpacity onPress={sendMessage} style={styles.sendButton} activeOpacity={0.7}>
// // //               <Ionicons name="send" size={24} color={message.trim() ? '#007AFF' : '#999'} />
// // //             </TouchableOpacity>
// // //           </View>
// // //         </View>
// // //       </TouchableWithoutFeedback>
// // //     </KeyboardAvoidingView>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     backgroundColor: '#ECE5DD', // WhatsApp background color
// // //   },
// // //   inner: {
// // //     flex: 1,
// // //     paddingHorizontal: 12,
// // //   },
// // //   messageContainer: {
// // //     flexDirection: 'row',
// // //     marginVertical: 4,
// // //   },
// // //   leftAlign: {
// // //     justifyContent: 'flex-start',
// // //   },
// // //   rightAlign: {
// // //     justifyContent: 'flex-end',
// // //   },
// // //   messageBubble: {
// // //     maxWidth: '80%',
// // //     paddingVertical: 8,
// // //     paddingHorizontal: 14,
// // //     borderRadius: 20,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.1,
// // //     shadowRadius: 4,
// // //     shadowOffset: { width: 0, height: 2 },
// // //     elevation: 2,
// // //   },
// // //   leftBubble: {
// // //     backgroundColor: '#FFFFFF',
// // //     borderTopLeftRadius: 0,
// // //   },
// // //   rightBubble: {
// // //     backgroundColor: '#DCF8C6', // WhatsApp green
// // //     borderTopRightRadius: 0,
// // //   },
// // //   senderName: {
// // //     fontWeight: '700',
// // //     fontSize: 13,
// // //     marginBottom: 4,
// // //     color: '#075E54',
// // //   },
// // //   messageText: {
// // //     fontSize: 16,
// // //     color: '#202c33',
// // //   },
// // //   timestamp: {
// // //     fontSize: 10,
// // //     color: '#999',
// // //     textAlign: 'right',
// // //     marginTop: 5,
// // //   },
// // //   inputContainer: {
// // //     flexDirection: 'row',
// // //     paddingHorizontal: 10,
// // //     paddingVertical: 6,
// // //     backgroundColor: '#FFFFFF',
// // //     borderTopColor: '#ddd',
// // //     borderTopWidth: 1,
// // //     alignItems: 'flex-end',
// // //   },
// // //   input: {
// // //     flex: 1,
// // //     backgroundColor: '#FFFFFF',
// // //     borderRadius: 20,
// // //     paddingHorizontal: 16,
// // //     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
// // //     fontSize: 16,
// // //     maxHeight: 100,
// // //     color: '#000',
// // //   },
// // //   sendButton: {
// // //     marginLeft: 8,
// // //     padding: 10,
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //   },
// // // });

// // // export default ChatRoom;


























// // // ChatRoom.js
// // import React, { useState, useEffect, useRef } from 'react';
// // import {
// //   View,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   FlatList,
// //   StyleSheet,
// //   KeyboardAvoidingView,
// //   Platform,
// //   Keyboard,
// //   TouchableWithoutFeedback,
// // } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import socket from '../component/socket';
// // import Ionicons from 'react-native-vector-icons/Ionicons';

// // const ChatRoom = ({ route, navigation }) => {
// //   const { item, messagee } = route.params; // recipient username and optional initial message
// //   const [message, setMessage] = useState('');
// //   const [messages, setMessages] = useState([]);
// //   const [username, setUsername] = useState('');
// //   const flatListRef = useRef();

// //   useEffect(() => {
// //     const loadData = async () => {
// //       const storedUsername = await AsyncStorage.getItem('username');
// //       setUsername(storedUsername);

// //       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
// //       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

// //       if (messagee) {
// //         parsedMessages.push({
// //           from: item,
// //           to: storedUsername,
// //           message: messagee,
// //           timestamp: new Date().toISOString(),
// //         });
// //         await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
// //       }

// //       setMessages(parsedMessages);
// //     };

// //     loadData();

// //     navigation.setOptions({ title: item });
// //   }, [item, messagee, navigation]);

// //   useEffect(() => {
// //     if (!username) return;

// //     const handleMessage = (data) => {
// //       // data: { username/from, message, timestamp }
// //       // Only add message if it's from this chat user
// //       if (data.username === item || data.from === item) {
// //         const msgWithTimestamp = {
// //           ...data,
// //           timestamp: data.timestamp || new Date().toISOString(),
// //         };
// //         setMessages((prev) => {
// //           const updated = [...prev, msgWithTimestamp];
// //           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
// //           return updated;
// //         });
// //       }
// //     };

// //     socket.on('privateMessage', handleMessage);

// //     return () => socket.off('privateMessage', handleMessage);
// //   }, [username, item]);

// //   // const sendMessage = () => {
// //   //   if (message.trim() === '') return;

// //   //   const msg = {
// //   //     from: username,
// //   //     to: item,
// //   //     message: message.trim(),
// //   //     timestamp: new Date().toISOString(),
// //   //   };

// //   //   socket.emit('sendMessage', item, msg.message);

// //   //   setMessages((prev) => {
// //   //     const updated = [...prev, msg];
// //   //     AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
// //   //     return updated;
// //   //   });

// //   //   setMessage('');
// //   // };







// // const sendMessage = () => {
// //   if (message.trim() === '') return;

// //   const msg = {
// //     from: username,
// //     to: item,
// //     message: message.trim(),
// //     timestamp: new Date().toISOString(),
// //   };

// //   socket.emit('sendMessage', msg); // 👈 send complete message object

// //   setMessages((prev) => {
// //     const updated = [...prev, msg];
// //     AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
// //     return updated;
// //   });

// //   setMessage('');
// // };












// //   const renderItem = ({ item }) => {
// //     const isMe = item.from === username;
// //     return (
// //       <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
// //         <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
// //           {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
// //           <Text style={styles.messageText}>{item.message}</Text>
// //           <Text style={styles.timestamp}>
// //             {item.timestamp
// //               ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
// //               : ''}
// //           </Text>
// //         </View>
// //       </View>
// //     );
// //   };

// //   return (
// //     <KeyboardAvoidingView
// //       style={styles.container}
// //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       keyboardVerticalOffset={90}
// //     >
// //       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
// //         <View style={styles.inner}>
// //           <FlatList
// //             ref={flatListRef}
// //             data={messages}
// //             renderItem={renderItem}
// //             keyExtractor={(_, index) => index.toString()}
// //             onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
// //             onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
// //             style={{ flex: 1 }}
// //             contentContainerStyle={{ paddingVertical: 10 }}
// //           />
// //           <View style={styles.inputContainer}>
// //             <TextInput
// //               value={message}
// //               onChangeText={setMessage}
// //               placeholder="Type a message"
// //               style={styles.input}
// //               placeholderTextColor="#999"
// //               multiline={true}
// //               returnKeyType="send"
// //               onSubmitEditing={sendMessage}
// //             />
// //             <TouchableOpacity onPress={sendMessage} style={styles.sendButton} activeOpacity={0.7}>
// //               <Ionicons name="send" size={24} color={message.trim() ? '#007AFF' : '#999'} />
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </TouchableWithoutFeedback>
// //     </KeyboardAvoidingView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#ECE5DD',
// //   },
// //   inner: {
// //     flex: 1,
// //     paddingHorizontal: 12,
// //   },
// //   messageContainer: {
// //     flexDirection: 'row',
// //     marginVertical: 4,
// //   },
// //   leftAlign: {
// //     justifyContent: 'flex-start',
// //   },
// //   rightAlign: {
// //     justifyContent: 'flex-end',
// //   },
// //   messageBubble: {
// //     maxWidth: '80%',
// //     paddingVertical: 8,
// //     paddingHorizontal: 14,
// //     borderRadius: 20,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.1,
// //     shadowRadius: 4,
// //     shadowOffset: { width: 0, height: 2 },
// //     elevation: 2,
// //   },
// //   leftBubble: {
// //     backgroundColor: '#FFFFFF',
// //     borderTopLeftRadius: 0,
// //   },
// //   rightBubble: {
// //     backgroundColor: '#DCF8C6',
// //     borderTopRightRadius: 0,
// //   },
// //   senderName: {
// //     fontWeight: '700',
// //     fontSize: 13,
// //     marginBottom: 4,
// //     color: '#075E54',
// //   },
// //   messageText: {
// //     fontSize: 16,
// //     color: '#202c33',
// //   },
// //   timestamp: {
// //     fontSize: 10,
// //     color: '#999',
// //     textAlign: 'right',
// //     marginTop: 5,
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     paddingHorizontal: 10,
// //     paddingVertical: 6,
// //     backgroundColor: '#FFFFFF',
// //     borderTopColor: '#ddd',
// //     borderTopWidth: 1,
// //     alignItems: 'flex-end',
// //   },
// //   input: {
// //     flex: 1,
// //     backgroundColor: '#FFFFFF',
// //     borderRadius: 20,
// //     paddingHorizontal: 16,
// //     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
// //     fontSize: 16,
// //     maxHeight: 100,
// //     color: '#000',
// //   },
// //   sendButton: {
// //     marginLeft: 8,
// //     padding: 10,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// // });

// // export default ChatRoom;























// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
//   Alert,
//   Image,
// } from 'react-native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import socket from '../component/socket';

// const Chatroom = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [username, setUsername] = useState('');
//   const navigation = useNavigation();

//   // ✅ Load username, emit to socket, then fetch users
//   useEffect(() => {
//     const init = async () => {
//       try {
//         const storedUsername = await AsyncStorage.getItem('username');
//         if (!storedUsername) {
//           Alert.alert('Error', 'Username not found in storage');
//           return;
//         }

//         const lowerUsername = storedUsername.toLowerCase();
//         setUsername(lowerUsername);

//         socket.emit('setUsername', lowerUsername);

//         await fetchUsers(lowerUsername);
//       } catch (err) {
//         console.error('Error loading username or fetching users:', err);
//       }
//     };

//     init();
//   }, []);

//   // ✅ Listen for incoming messages
//   useEffect(() => {
//     if (!username) return;

//     const handleIncomingMessage = (data) => {
//       const { from, message } = data;

//       setUsers((prevUsers) =>
//         prevUsers.map((user) =>
//           user.adduser === from
//             ? { ...user, lastMessage: message }
//             : user
//         )
//       );
//     };

//     socket.on('privateMessage', handleIncomingMessage);

//     return () => {
//       socket.off('privateMessage', handleIncomingMessage);
//     };
//   }, [username]);

//   // ✅ Fetch user's chat list
//   const fetchUsers = async (uname) => {
//     try {
//       const res = await axios.post('http://10.119.234.92:4000/alluser', {
//         username: uname,
//       });

//       const usersList = res.data.datatt.addusername || [];

//       // Optional: Initialize with empty lastMessage
//       const usersWithMessage = usersList.map((u) => ({
//         ...u,
//         lastMessage: '',
//       }));

//       setUsers(usersWithMessage);
//     } catch (e) {
//       console.error('Failed to fetch users', e);
//       Alert.alert('Error', 'Failed to fetch users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     await AsyncStorage.removeItem('tokenn');
//     navigation.navigate('loging');
//   };

//   const onUserPress = (otherUser) => {
//     navigation.navigate('chatroom', { item: otherUser.adduser });
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.chatItem}
//       onPress={() => onUserPress(item)}
//       activeOpacity={0.8}
//     >
//       {item.avatar ? (
//         <Image
//           source={{ uri: item.avatar }}
//           style={styles.avatar}
//         />
//       ) : (
//         <View style={styles.avatarPlaceholder}>
//           <Text style={styles.avatarLetter}>
//             {item.adduser?.charAt(0)?.toUpperCase()}
//           </Text>
//         </View>
//       )}

//       <View style={styles.chatInfo}>
//         <Text style={styles.name}>{item.adduser}</Text>
//         {item.lastMessage !== '' && (
//           <Text style={styles.lastMessage} numberOfLines={1}>
//             {item.lastMessage}
//           </Text>
//         )}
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
//       <TouchableOpacity
//         style={styles.addUserBtn}
//         onPress={() => navigation.navigate('serach')}
//       >
//         <Text style={styles.addUserText}>Add User</Text>
//         <Text style={{ color: 'white' }}>{username}</Text>
//         <TouchableOpacity onPress={logout}>
//           <Text style={{ color: 'white', marginLeft: 10 }}>Logout</Text>
//         </TouchableOpacity>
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

// export default Chatroom;







// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f9fafd',
//     paddingTop: 12,
//   },
//   loader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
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
//   avatarPlaceholder: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: '#075E54',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   avatarLetter: {
//     color: 'white',
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   chatInfo: {
//     flex: 1,
//   },
//   name: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//   },
//   lastMessage: {
//     fontSize: 13,
//     color: '#666',
//     marginTop: 2,
//   },
//   emptyText: {
//     textAlign: 'center',
//     marginTop: 40,
//     fontSize: 16,
//     color: '#888',
//   },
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
