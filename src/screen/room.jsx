










// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item, messagee } = route.params; // recipient username
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const flatListRef = useRef();

//   useEffect(() => {
//     const loadData = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);

//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//       const now = new Date();
//       parsedMessages = parsedMessages.filter((msg) => {
//         const msgDate = new Date(msg.timestamp);
//         return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//       });

//       if (messagee) {
//         const newMessage = {
//           from: item,
//           to: storedUsername,
//           message: messagee,
//           timestamp: new Date().toISOString(),
//         };
//         parsedMessages.push(newMessage);
//         await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
//       }

//       setMessages(parsedMessages);
//     };

//     loadData();
//     navigation.setOptions({ title: item });
//   }, [item, messagee, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (data.from === item || data.to === item) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     socket.on('privateMessage', handleMessage);

//     return () => socket.off('privateMessage', handleMessage);
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg); // ✅ send whole object

//     setMessages((prev) => {
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//       return updated;
//     });

//     setMessage('');
//   };

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
//         <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
//           {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
//             onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />
//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={setMessage}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity onPress={sendMessage} style={styles.sendButton} activeOpacity={0.7}>
//               <Ionicons name="send" size={24} color={message.trim() ? '#007AFF' : '#999'} />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ECE5DD',
//   },
//   inner: {
//     flex: 1,
//     paddingHorizontal: 12,
//   },
//   messageContainer: {
//     flexDirection: 'row',
//     marginVertical: 4,
//   },
//   leftAlign: {
//     justifyContent: 'flex-start',
//   },
//   rightAlign: {
//     justifyContent: 'flex-end',
//   },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   leftBubble: {
//     backgroundColor: '#FFFFFF',
//     borderTopLeftRadius: 0,
//   },
//   rightBubble: {
//     backgroundColor: '#DCF8C6',
//     borderTopRightRadius: 0,
//   },
//   senderName: {
//     fontWeight: '700',
//     fontSize: 13,
//     marginBottom: 4,
//     color: '#075E54',
//   },
//   messageText: {
//     fontSize: 16,
//     color: '#202c33',
//   },
//   timestamp: {
//     fontSize: 10,
//     color: '#999',
//     textAlign: 'right',
//     marginTop: 5,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
//     fontSize: 16,
//     maxHeight: 100,
//     color: '#000',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;



























// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
//   Alert,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket'; // ✅ global socket connection
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item, messagee ,lastMessage} = route.params; // recipient username
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const flatListRef = useRef();

//   useEffect(() => {

//     Alert.alert("last",JSON.stringify(lastMessage))
//     const loadData = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);

//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//       const now = new Date();
//       parsedMessages = parsedMessages.filter((msg) => {
//         const msgDate = new Date(msg.timestamp);
//         return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//       });

//       if (messagee) {
//         const newMessage = {
//           from: item,
//           to: storedUsername,
//           message: messagee,
//           timestamp: new Date().toISOString(),
//         };
//         parsedMessages.push(newMessage);
//         await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
//       }

//       setMessages(parsedMessages);
//     };

//     loadData();
//     navigation.setOptions({ title: item });
//   }, [item, messagee, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (
//         (data.from === item && data.to === username) ||
//         (data.from === username && data.to === item)
//       ) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     socket.on('privateMessage', handleMessage);

//     return () => socket.off('privateMessage', handleMessage);
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg); // ✅ sirf bhejo — local me push mat karo

//     setMessage(''); // ✅ bas input clear karo
//   };

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMe ? styles.rightAlign : styles.leftAlign,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isMe ? styles.rightBubble : styles.leftBubble,
//           ]}
//         >
//           {!isMe && (
//             <Text style={styles.senderName}>{item.from}</Text>
//           )}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], {
//                   hour: '2-digit',
//                   minute: '2-digit',
//                 })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             onLayout={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />

//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={setMessage}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity
//               onPress={sendMessage}
//               style={styles.sendButton}
//               activeOpacity={0.7}
//             >
//               <Ionicons
//                 name="send"
//                 size={24}
//                 color={message.trim() ? '#007AFF' : '#999'}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ECE5DD',
//   },
//   inner: {
//     flex: 1,
//     paddingHorizontal: 12,
//   },
//   messageContainer: {
//     flexDirection: 'row',
//     marginVertical: 4,
//   },
//   leftAlign: {
//     justifyContent: 'flex-start',
//   },
//   rightAlign: {
//     justifyContent: 'flex-end',
//   },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   leftBubble: {
//     backgroundColor: '#FFFFFF',
//     borderTopLeftRadius: 0,
//   },
//   rightBubble: {
//     backgroundColor: '#DCF8C6',
//     borderTopRightRadius: 0,
//   },
//   senderName: {
//     fontWeight: '700',
//     fontSize: 13,
//     marginBottom: 4,
//     color: '#075E54',
//   },
//   messageText: {
//     fontSize: 16,
//     color: '#202c33',
//   },
//   timestamp: {
//     fontSize: 10,
//     color: '#999',
//     textAlign: 'right',
//     marginTop: 5,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
//     fontSize: 16,
//     maxHeight: 100,
//     color: '#000',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;




















// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item, messagee, lastMessage } = route.params; // 🟢 yaha se aayega
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const flatListRef = useRef();

//   useEffect(() => {
//     const loadData = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);

//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//       // Purane 7 din ke andar wale message filter karo
//       const now = new Date();
//       parsedMessages = parsedMessages.filter((msg) => {
//         const msgDate = new Date(msg.timestamp);
//         return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//       });

//       // 🟢 Agar `messagee` mila ho to push karo
//       if (messagee) {
//         const newMessage = {
//           from: item,
//           to: storedUsername,
//           message: messagee,
//           timestamp: new Date().toISOString(),
//         };
//         parsedMessages.push(newMessage);
//       }

//       // 🟢 Agar `lastMessage` mila ho to push karo
//       if (lastMessage) {
//         const newLast = {
//           from: item,
//           to: storedUsername,
//           message: lastMessage,
//           timestamp: new Date().toISOString(),
//         };
//         parsedMessages.push(newLast);
//       }

//       // Local store update karo
//       await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));

//       setMessages(parsedMessages);
//     };

//     loadData();
//     navigation.setOptions({ title: item });
//   }, [item, messagee, lastMessage, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (
//         (data.from === item && data.to === username) ||
//         (data.from === username && data.to === item)
//       ) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg);

//     setMessages((prev) => {
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//       return updated;
//     });

//     setMessage('');
//   };

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMe ? styles.rightAlign : styles.leftAlign,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isMe ? styles.rightBubble : styles.leftBubble,
//           ]}
//         >
//           {!isMe && (
//             <Text style={styles.senderName}>{item.from}</Text>
//           )}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], {
//                   hour: '2-digit',
//                   minute: '2-digit',
//                 })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             onLayout={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />

//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={setMessage}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity
//               onPress={sendMessage}
//               style={styles.sendButton}
//               activeOpacity={0.7}
//             >
//               <Ionicons
//                 name="send"
//                 size={24}
//                 color={message.trim() ? '#007AFF' : '#999'}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#ECE5DD' },
//   inner: { flex: 1, paddingHorizontal: 12 },
//   messageContainer: { flexDirection: 'row', marginVertical: 4 },
//   leftAlign: { justifyContent: 'flex-start' },
//   rightAlign: { justifyContent: 'flex-end' },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   leftBubble: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 0 },
//   rightBubble: { backgroundColor: '#DCF8C6', borderTopRightRadius: 0 },
//   senderName: {
//     fontWeight: '700',
//     fontSize: 13,
//     marginBottom: 4,
//     color: '#075E54',
//   },
//   messageText: { fontSize: 16, color: '#202c33' },
//   timestamp: { fontSize: 10, color: '#999', textAlign: 'right', marginTop: 5 },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
//     fontSize: 16,
//     maxHeight: 100,
//     color: '#000',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;





































// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item,lastMessage } = route.params;
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const flatListRef = useRef();

//   // useEffect(() => {
//   //   const loadData = async () => {
//   //     const storedUsername = await AsyncStorage.getItem('username');
//   //     setUsername(storedUsername);

//   //     const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//   //     let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//   //     // Only last 7 days
//   //     const now = new Date();
//   //     parsedMessages = parsedMessages.filter((msg) => {
//   //       const msgDate = new Date(msg.timestamp);
//   //       return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//   //     });

//   //     setMessages(parsedMessages);
//   //   };

//   //   loadData();
//   //   navigation.setOptions({ title: item });
//   // }, [item, navigation]);
// useEffect(() => {
//   const loadData = async () => {
//     const storedUsername = await AsyncStorage.getItem('username');
//     setUsername(storedUsername);

//     const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//     let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//     // Only last 7 days
//     const now = new Date();
//     parsedMessages = parsedMessages.filter((msg) => {
//       const msgDate = new Date(msg.timestamp);
//       return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//     });

//     // ✅ Agar lastMessage hai to push karo agar list me nahi hai
//     if (lastMessage) {
//       const alreadyExists = parsedMessages.some(
//         (msg) => msg.message === lastMessage && msg.from === item
//       );
//       if (!alreadyExists) {
//         parsedMessages.push({
//           from: item,
//           to: storedUsername,
//           message: lastMessage,
//           timestamp: new Date().toISOString(),
//         });
//       }
//     }

//     await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));

//     setMessages(parsedMessages);
//   };

//   loadData();
//   navigation.setOptions({ title: item });
// }, [item, lastMessage, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (
//         (data.from === item && data.to === username) ||
//         (data.from === username && data.to === item)
//       ) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg);

//     // ✅ DO NOT push locally! Wait for server event only
//     setMessage('');
//   };

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMe ? styles.rightAlign : styles.leftAlign,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isMe ? styles.rightBubble : styles.leftBubble,
//           ]}
//         >
//           {!isMe && (
//             <Text style={styles.senderName}>{item.from}</Text>
//           )}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], {
//                   hour: '2-digit',
//                   minute: '2-digit',
//                 })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             onLayout={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />

//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={setMessage}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity
//               onPress={sendMessage}
//               style={styles.sendButton}
//               activeOpacity={0.7}
//             >
//               <Ionicons
//                 name="send"
//                 size={24}
//                 color={message.trim() ? '#007AFF' : '#999'}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#ECE5DD' },
//   inner: { flex: 1, paddingHorizontal: 12 },
//   messageContainer: { flexDirection: 'row', marginVertical: 4 },
//   leftAlign: { justifyContent: 'flex-start' },
//   rightAlign: { justifyContent: 'flex-end' },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   leftBubble: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 0 },
//   rightBubble: { backgroundColor: '#DCF8C6', borderTopRightRadius: 0 },
//   senderName: {
//     fontWeight: '700',
//     fontSize: 13,
//     marginBottom: 4,
//     color: '#075E54',
//   },
//   messageText: { fontSize: 16, color: '#202c33' },
//   timestamp: { fontSize: 10, color: '#999', textAlign: 'right', marginTop: 5 },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
//     fontSize: 16,
//     maxHeight: 100,
//     color: '#000',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;























// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item, lastMessage } = route.params;
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const [typing, setTyping] = useState(false); // ✅ local typing
//   const [isTyping, setIsTyping] = useState(false); // ✅ other user typing
//   const flatListRef = useRef();

//   useEffect(() => {
//     const loadData = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);

//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//       const now = new Date();
//       parsedMessages = parsedMessages.filter((msg) => {
//         const msgDate = new Date(msg.timestamp);
//         return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//       });

//       if (lastMessage) {
//         const alreadyExists = parsedMessages.some(
//           (msg) => msg.message === lastMessage && msg.from === item
//         );
//         if (!alreadyExists) {
//           parsedMessages.push({
//             from: item,
//             to: storedUsername,
//             message: lastMessage,
//             timestamp: new Date().toISOString(),
//           });
//         }
//       }

//       await AsyncStorage.setItem(
//         `messages_${item}`,
//         JSON.stringify(parsedMessages)
//       );

//       setMessages(parsedMessages);
//     };

//     loadData();
//     navigation.setOptions({ title: item });
//   }, [item, lastMessage, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (
//         (data.from === item && data.to === username) ||
//         (data.from === username && data.to === item)
//       ) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     const handleTyping = (data) => {
//       if (data.from === item) {
//         setIsTyping(true);

//         // ✅ Hide after 2 sec
//         clearTimeout(typingTimeout);
//         typingTimeout = setTimeout(() => {
//           setIsTyping(false);
//         }, 2000);
//       }
//     };

//     let typingTimeout;

//     socket.on('privateMessage', handleMessage);
//     socket.on('typing', handleTyping);

//     return () => {
//       socket.off('privateMessage', handleMessage);
//       socket.off('typing', handleTyping);
//       clearTimeout(typingTimeout);
//     };
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg);
//     setMessage('');
//     setTyping(false);
//   };

//   const handleTyping = (text) => {
//     setMessage(text);

//     if (!typing) {
//       setTyping(true);
//       socket.emit('typing', { from: username, to: item });
//     }

//     // ✅ Optional: Stop after some idle
//     if (typingTimeout) clearTimeout(typingTimeout);
//     typingTimeout = setTimeout(() => {
//       setTyping(false);
//     }, 1500);
//   };

//   let typingTimeout;


//   useEffect(() => {
//   if (isTyping) {
// navigation.setOptions({
//       title: `  typing...`,
//       headerTitleStyle: { color: 'green' },
//     });  } else {
// navigation.setOptions({
//       title: `${item} `,
//       headerTitleStyle: { color: 'black' },
//     });  }
// }, [isTyping]);


//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMe ? styles.rightAlign : styles.leftAlign,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isMe ? styles.rightBubble : styles.leftBubble,
//           ]}
//         >
//           {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], {
//                   hour: '2-digit',
//                   minute: '2-digit',
//                 })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             onLayout={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />

//           {/* {isTyping && (
//             <Text style={styles.typingText}>{`${item} is typing...`}</Text>
//           )} */}

//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={handleTyping}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity
//               onPress={sendMessage}
//               style={styles.sendButton}
//               activeOpacity={0.7}
//             >
//               <Ionicons
//                 name="send"
//                 size={24}
//                 color={message.trim() ? '#007AFF' : '#999'}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#ECE5DD' },
//   inner: { flex: 1, paddingHorizontal: 12 },
//   messageContainer: { flexDirection: 'row', marginVertical: 4 },
//   leftAlign: { justifyContent: 'flex-start' },
//   rightAlign: { justifyContent: 'flex-end' },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   leftBubble: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 0 },
//   rightBubble: { backgroundColor: '#DCF8C6', borderTopRightRadius: 0 },
//   senderName: {
//     fontWeight: '700',
//     fontSize: 13,
//     marginBottom: 4,
//     color: '#075E54',
//   },
//   messageText: { fontSize: 16, color: '#202c33' },
//   timestamp: { fontSize: 10, color: '#999', textAlign: 'right', marginTop: 5 },
//   typingText: {
//     fontStyle: 'italic',
//     color: 'green',
//     marginBottom: 5,
//     marginLeft: 10,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     paddingVertical: Platform.OS === 'ios' ? 10 : 6,
//     fontSize: 16,
//     maxHeight: 100,
//     color: '#000',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;




































// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const ChatRoom = ({ route, navigation }) => {
//   const { item, lastMessage } = route.params;
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const [typing, setTyping] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);
//   const flatListRef = useRef();
//   let typingTimeout;

//   useEffect(() => {
//     const loadData = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);

//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

//       const now = new Date();
//       parsedMessages = parsedMessages.filter((msg) => {
//         const msgDate = new Date(msg.timestamp);
//         return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
//       });

//       if (lastMessage) {
//         const alreadyExists = parsedMessages.some(
//           (msg) => msg.message === lastMessage && msg.from === item
//         );
//         if (!alreadyExists) {
//           parsedMessages.push({
//             from: item,
//             to: storedUsername,
//             message: lastMessage,
//             timestamp: new Date().toISOString(),
//           });
//         }
//       }

//       await AsyncStorage.setItem(
//         `messages_${item}`,
//         JSON.stringify(parsedMessages)
//       );

//       setMessages(parsedMessages);
//     };

//     loadData();
//     navigation.setOptions({ title: item });
//   }, [item, lastMessage, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       if (
//         (data.from === item && data.to === username) ||
//         (data.from === username && data.to === item)
//       ) {
//         setMessages((prev) => {
//           const updated = [...prev, data];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
//           return updated;
//         });
//       }
//     };

//     const handleTyping = (data) => {
//       if (data.from === item) {
//         setIsTyping(true);

//         clearTimeout(typingTimeout);
//         typingTimeout = setTimeout(() => {
//           setIsTyping(false);
//         }, 2000);
//       }
//     };

//     socket.on('privateMessage', handleMessage);
//     socket.on('typing', handleTyping);

//     return () => {
//       socket.off('privateMessage', handleMessage);
//       socket.off('typing', handleTyping);
//       clearTimeout(typingTimeout);
//     };
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() === '') return;

//     const msg = {
//       from: username,
//       to: item,
//       message: message.trim(),
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', msg);
//     setMessage('');
//     setTyping(false);
//   };

//   const handleTyping = (text) => {
//     setMessage(text);

//     if (!typing) {
//       setTyping(true);
//       socket.emit('typing', { from: username, to: item });
//     }

//     if (typingTimeout) clearTimeout(typingTimeout);
//     typingTimeout = setTimeout(() => {
//       setTyping(false);
//     }, 1500);
//   };

//   useEffect(() => {
//     if (isTyping) {
//       navigation.setOptions({
//         title: '  typing...',
//         headerTitleStyle: { color: 'green' },
//       });
//     } else {
//       navigation.setOptions({
//         title: `${item}`,
//         headerTitleStyle: { color: 'black' },
//       });
//     }
//   }, [isTyping]);

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMe ? styles.rightAlign : styles.leftAlign,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isMe ? styles.rightBubble : styles.leftBubble,
//           ]}
//         >
//           {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
//           <Text style={styles.messageText}>{item.message}</Text>
//           <Text style={styles.timestamp}>
//             {item.timestamp
//               ? new Date(item.timestamp).toLocaleTimeString([], {
//                   hour: '2-digit',
//                   minute: '2-digit',
//                 })
//               : ''}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={90}
//     >
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             onLayout={() =>
//               flatListRef.current?.scrollToEnd({ animated: true })
//             }
//             style={{ flex: 1 }}
//             contentContainerStyle={{ paddingVertical: 10 }}
//           />

//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={handleTyping}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//               multiline={true}
//               returnKeyType="send"
//               onSubmitEditing={sendMessage}
//             />
//             <TouchableOpacity
//               onPress={sendMessage}
//               style={styles.sendButton}
//               activeOpacity={0.7}
//             >
//               <Ionicons 
//                 name="send"
//                 size={20}
//                 color="#FFF"
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#E5DDD5',
//   },
//   inner: {
//     flex: 1,
//     paddingHorizontal: 10,
//   },
//   messageContainer: {
//     flexDirection: 'row',
//     marginVertical: 6,
//     paddingHorizontal: 4,
//   },
//   leftAlign: {
//     justifyContent: 'flex-start',
//   },
//   rightAlign: {
//     justifyContent: 'flex-end',
//   },
//   messageBubble: {
//     maxWidth: '80%',
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//     borderRadius: 18,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     shadowOffset: { width: 0, height: 1 },
//     elevation: 2,
//   },
//   leftBubble: {
//     backgroundColor: '#FFF',
//     borderTopLeftRadius: 0,
//   },
//   rightBubble: {
//     backgroundColor: '#DCF8C6',
//     borderTopRightRadius: 0,
//   },
//   senderName: {
//     fontWeight: 'bold',
//     fontSize: 13,
//     marginBottom: 3,
//     color: '#075E54',
//   },
//   messageText: {
//     fontSize: 16,
//     color: '#202c33',
//   },
//   timestamp: {
//     fontSize: 10,
//     color: '#999',
//     textAlign: 'right',
//     marginTop: 5,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     backgroundColor: '#FFFFFF',
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     alignItems: 'flex-end',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#F0F0F0',
//     borderRadius: 25,
//     paddingHorizontal: 20,
//     paddingVertical: Platform.OS === 'ios' ? 12 : 8,
//     fontSize: 16,
//     maxHeight: 120,
//     color: '#000',
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   sendButton: {
//     marginLeft: 8,
//     padding: 12,
//     backgroundColor: 'green',
//     borderRadius: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;












import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from '../component/socket';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ChatRoom = ({ route, navigation }) => {
  const { item, lastMessage } = route.params;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState('');
  const [typing, setTyping] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef();
  let typingTimeout;

  // Load old messages
  useEffect(() => {
    const loadData = async () => {
      const storedUsername = await AsyncStorage.getItem('username');
      setUsername(storedUsername);

      const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
      let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

      const now = new Date();
      parsedMessages = parsedMessages.filter((msg) => {
        const msgDate = new Date(msg.timestamp);
        return (now - msgDate) / (1000 * 60 * 60 * 24) <= 7;
      });

      if (lastMessage) {
        const alreadyExists = parsedMessages.some(
          (msg) => msg.message === lastMessage && msg.from === item
        );
        if (!alreadyExists) {
          parsedMessages.push({
            from: item,
            to: storedUsername,
            message: lastMessage,
            timestamp: new Date().toISOString(),
          });
        }
      }

      await AsyncStorage.setItem(
        `messages_${item}`,
        JSON.stringify(parsedMessages)
      );

      setMessages(parsedMessages);
    };

    loadData();
    navigation.setOptions({ title: item });
  }, [item, lastMessage, navigation]);

  // Listen for incoming messages + typing
  useEffect(() => {
    if (!username) return;

    const handleMessage = (data) => {
      if (
        (data.from === item && data.to === username) ||
        (data.from === username && data.to === item)
      ) {
        setMessages((prev) => {
          const exists = prev.some(
            (msg) =>
              msg.from === data.from &&
              msg.to === data.to &&
              msg.message === data.message &&
              msg.timestamp === data.timestamp
          );
          if (exists) return prev;

          const updated = [...prev, data];
          AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updated));
          return updated;
        });
      }
    };

    const handleTyping = (data) => {
      if (data.from === item) {
        setIsTyping(true);
        clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    };

    socket.on('privateMessage', handleMessage);
    socket.on('typing', handleTyping);

    return () => {
      socket.off('privateMessage', handleMessage);
      socket.off('typing', handleTyping);
      clearTimeout(typingTimeout);
    };
  }, [username, item]);

  // Auto scroll when keyboard opens
  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => {
      flatListRef.current?.scrollToEnd({ animated: true });
    });
    return () => showSub.remove();
  }, []);

  // Change title on typing
  useEffect(() => {
    if (isTyping) {
      navigation.setOptions({
        title: 'typing...',
        headerTitleStyle: { color: 'green' },
      });
    } else {
      navigation.setOptions({
        title: `${item}`,
        headerTitleStyle: { color: 'black' },
      });
    }
  }, [isTyping]);

  // Send message — FIXED ✅ only emit, no direct push!
  const sendMessage = () => {
    if (message.trim() === '') return;

    const msg = {
      from: username,
      to: item,
      message: message.trim(),
      timestamp: new Date().toISOString(),
    };

    socket.emit('sendMessage', msg);

    setMessage('');
    setTyping(false);
  };

  const handleTyping = (text) => {
    setMessage(text);

    if (!typing) {
      setTyping(true);
      socket.emit('typing', { from: username, to: item });
    }

    if (typingTimeout) clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      setTyping(false);
    }, 1500);
  };

  const renderItem = ({ item }) => {
    const isMe = item.from === username;
    return (
      <View
        style={[
          styles.messageContainer,
          isMe ? styles.rightAlign : styles.leftAlign,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isMe ? styles.rightBubble : styles.leftBubble,
          ]}
        >
          {!isMe && <Text style={styles.senderName}>{item.from}</Text>}
          <Text style={styles.messageText}>{item.message}</Text>
          <Text style={styles.timestamp}>
            {item.timestamp
              ? new Date(item.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : ''}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
            onLayout={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: 'flex-end',
              paddingVertical: 10,
            }}
          />

          <View style={styles.inputContainer}>
            <TextInput
              value={message}
              onChangeText={handleTyping}
              placeholder="Type a message"
              style={styles.input}
              placeholderTextColor="#999"
              multiline={true}
              returnKeyType="send"
              onSubmitEditing={sendMessage}
            />
            <TouchableOpacity
              onPress={sendMessage}
              style={styles.sendButton}
              activeOpacity={0.7}
            >
              <Ionicons name="send" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E5DDD5' },
  inner: { flex: 1 },
  messageContainer: {
    flexDirection: 'row',
    marginVertical: 6,
    paddingHorizontal: 8,
  },
  leftAlign: { justifyContent: 'flex-start' },
  rightAlign: { justifyContent: 'flex-end' },
  messageBubble: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  leftBubble: { backgroundColor: '#FFF', borderTopLeftRadius: 0 },
  rightBubble: { backgroundColor: '#DCF8C6', borderTopRightRadius: 0 },
  senderName: {
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 3,
    color: '#075E54',
  },
  messageText: { fontSize: 16, color: '#202c33' },
  timestamp: {
    fontSize: 10,
    color: '#999',
    textAlign: 'right',
    marginTop: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopColor: '#ddd',
    borderTopWidth: 1,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 16,
    maxHeight: 120,
    color: '#000',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sendButton: {
    marginLeft: 8,
    padding: 12,
    backgroundColor: '#007AFF',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatRoom;


























// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';

// const room = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const navigation = useNavigation();

//   const validate = () => {
//     const newErrors = {};
//     if (!username.trim()) newErrors.username = 'Username is required';
//     if (!password) {
//       newErrors.password = 'Password is required';
//     } else if (password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleLogin = async () => {
//     if (!validate()) return;

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         'http://192.168.34.92:4000/saveuser/login',
//         { username, password }
//       );

//       console.log('API Response:', data);

//       if (data?.token) {
//         await AsyncStorage.setItem('tokenn', data.token);
//         await AsyncStorage.setItem('username', data.user.username);

//         Alert.alert('Login Success', `Welcome ${data.user.username}`);
//         navigation.navigate('chatlist', { usernamem: data.user.username });
//       } else {
//         Alert.alert('Login Failed', 'Invalid credentials');
//       }
//     } catch (err) {
//       console.log('Login Error:', err);
//       Alert.alert('Error', 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Login</Text>

//       <TextInput
//         style={[styles.input, errors.username && styles.errorInput]}
//         placeholder="Username"
//         value={username}
//         onChangeText={(text) => {
//           setUsername(text);
//           if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
//         }}
//       />
//       {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

//       <View style={[styles.passwordContainer, errors.password && styles.errorInput]}>
//         <TextInput
//           style={styles.passwordInput}
//           placeholder="Password"
//           secureTextEntry={!showPassword}
//           value={password}
//           onChangeText={(text) => {
//             setPassword(text);
//             if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
//           }}
//         />
//         <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//           <Icon name={showPassword ? 'eye-off' : 'eye'} size={24} color="gray" />
//         </TouchableOpacity>
//       </View>
//       {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

//       <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
//         {loading ? (
//           <ActivityIndicator color="#FFF" />
//         ) : (
//           <Text style={styles.buttonText}>Log In</Text>
//         )}
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('singup')}>
//         <Text style={{ marginTop: 16, color: '#007bff' }}>Create Account</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default room;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 24,
//     alignSelf: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 8,
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginBottom: 8,
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//   },
//   errorText: {
//     color: 'red',
//     marginBottom: 8,
//     fontSize: 12,
//     marginLeft: 4,
//   },
//   errorInput: {
//     borderColor: 'red',
//   },
//   button: {
//     backgroundColor: '#007bff',
//     padding: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 12,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//   },
// });












