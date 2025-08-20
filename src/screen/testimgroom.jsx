// // // // // // // // // // // import React, { useState, useEffect, useContext } from 'react';
// // // // // // // // // // // import {
// // // // // // // // // // //   View,
// // // // // // // // // // //   Text,
// // // // // // // // // // //   TextInput,
// // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // //   FlatList,
// // // // // // // // // // //   KeyboardAvoidingView,
// // // // // // // // // // //   Platform,
// // // // // // // // // // //   StyleSheet,
// // // // // // // // // // //   Alert,
// // // // // // // // // // //   Button,
// // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser,username } = route.params;
// // // // // // // // // // //   const [message, setMessage] = useState('');
// // // // // // // // // // //   const { socket, messagess, myUsername ,setMessages} = useContext(ChatContext);
// // // // // // // // // // // // Alert.alert(JSON.stringify(otherUser))
// // // // // // // // // // //   const relevantMessages = messagess.filter(
// // // // // // // // // // //     msg =>
// // // // // // // // // // //       (msg.from === myUsername && msg.to === otherUser) ||
// // // // // // // // // // //       (msg.from === otherUser && msg.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //  const sendMessage = () => {
// // // // // // // // // // //   console.warn('send message click');

// // // // // // // // // // //   // Alert.alert("ji")

// // // // // // // // // // //   if (!message.trim()) return;

// // // // // // // // // // //   const newMessage = {
// // // // // // // // // // //     from: myUsername,
// // // // // // // // // // //     to: otherUser,
// // // // // // // // // // //     message: message.trim(),
// // // // // // // // // // //     timestamp: new Date().toISOString(),
// // // // // // // // // // //   };

// // // // // // // // // // //   socket.emit('sendMessage', newMessage);

// // // // // // // // // // //   // ✅ सही तरीका: सिर्फ नया message जोड़ो
// // // // // // // // // // //   setMessages(prev => [...prev, newMessage]);



  
// // // // // // // // // // // };

// // // // // // // // // // // // Send
// // // // // // // // // // // // const sendMessage = () => {
// // // // // // // // // // // //   if (!message.trim()) return;

// // // // // // // // // // // //   const newMessage = {
// // // // // // // // // // // //     from: myUsername,
// // // // // // // // // // // //     to: otherUser,
// // // // // // // // // // // //     message: message.trim(),
// // // // // // // // // // // //     timestamp: new Date().toISOString(),
// // // // // // // // // // // //   };

// // // // // // // // // // // //   socket.emit('sendMessage', newMessage);
// // // // // // // // // // // //   setMessage('');
// // // // // // // // // // // // };

// // // // // // // // // // // // Receive






// // // // // // // // // // //   return (
// // // // // // // // // // //     <KeyboardAvoidingView
// // // // // // // // // // //       style={styles.container}
// // // // // // // // // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // // // // // // // // // //     >
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         data={relevantMessages}
// // // // // // // // // // //         keyExtractor={(_, i) => i.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.messageBubble,
// // // // // // // // // // //                 isMe ? styles.myBubble : styles.theirBubble,
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.messageText}>{item.message}</Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 12 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={message}
// // // // // // // // // // //           onChangeText={setMessage}
// // // // // // // // // // //           placeholder="Type a message"
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={()=>sendMessage()} style={styles.sendButton}>
// // // // // // // // // // //           <Text style={styles.sendText}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>

    
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </KeyboardAvoidingView>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#E5DDD5' },
// // // // // // // // // // //   messageBubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     borderRadius: 16,
// // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // //   },
// // // // // // // // // // //   myBubble: {
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     backgroundColor: '#DCF8C6',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirBubble: {
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     backgroundColor: '#FFF',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //     borderWidth: 1,
// // // // // // // // // // //     borderColor: '#DDD',
// // // // // // // // // // //   },
// // // // // // // // // // //   messageText: { fontSize: 16, color: '#333' },
// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     padding: 8,
// // // // // // // // // // //     backgroundColor: '#FFF',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#DDD',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     borderWidth: 1,
// // // // // // // // // // //     borderColor: '#DDD',
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // //     backgroundColor: '#FFF',
// // // // // // // // // // //   },
// // // // // // // // // // //   sendButton: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     borderRadius: 50,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendText: {
// // // // // // // // // // //     color: '#FFF',
// // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // //   },
// // // // // // // // // // // });




















// // // // // // // // // // // import React, { useContext, useState } from 'react';
// // // // // // // // // // // import { View, TextInput, Button, FlatList, Text } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';


// // // // // // // // // // // export default function ChatRoom({ route }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, sendMessage, myUsername } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');

// // // // // // // // // // //   const filtered = messages.filter(m =>
// // // // // // // // // // //     (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //     (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // // //           <Text>{item.from}: {item.message}</Text>
// // // // // // // // // // //         )}
// // // // // // // // // // //       />
// // // // // // // // // // //       <TextInput value={input} onChangeText={setInput} placeholder="Type..." />
// // // // // // // // // // //       <Button title="Send" onPress={() => {
// // // // // // // // // // //         if (input.trim()) {
// // // // // // // // // // //           sendMessage(otherUser, input.trim());
// // // // // // // // // // //           setInput('');
// // // // // // // // // // //         }
// // // // // // // // // // //       }} />
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }




















// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
// // // // // // // // // // // import {
// // // // // // // // // // //   View,
// // // // // // // // // // //   TextInput,
// // // // // // // // // // //   Button,
// // // // // // // // // // //   FlatList,
// // // // // // // // // // //   Text,
// // // // // // // // // // //   StyleSheet,
// // // // // // // // // // //   KeyboardAvoidingView,
// // // // // // // // // // //   Platform,
// // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route,navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, sendMessage, myUsername } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );


// // // // // // // // // // //    useLayoutEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: otherUser, // yaha jo bhi title dena hai
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [navigation, otherUser]);

// // // // // // // // // // //   // Auto scroll to bottom
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (flatListRef.current) {
// // // // // // // // // // //       flatListRef.current.scrollToEnd({ animated: true });
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <KeyboardAvoidingView
// // // // // // // // // // //       style={styles.container}
// // // // // // // // // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // // // // // // // // // //       keyboardVerticalOffset={90}
// // // // // // // // // // //     >
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.messageBubble,
// // // // // // // // // // //                 isMe ? styles.myMessage : styles.theirMessage,
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.messageText}>{item.message}</Text>
// // // // // // // // // // //               <Text style={styles.messageFrom}>
// // // // // // // // // // //                 {isMe ? 'You' : item.from}
// // // // // // // // // // //               </Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 12 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={setInput}
// // // // // // // // // // //           placeholder="Type a message..."
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
// // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </KeyboardAvoidingView>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // //   messageBubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // //     marginVertical: 4,
// // // // // // // // // // //   },
// // // // // // // // // // //   myMessage: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     // color:"white",
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirMessage: {
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   messageText: { color: '#000' },
// // // // // // // // // // //   messageFrom: {
// // // // // // // // // // //     fontSize: 10,
// // // // // // // // // // //     color: 'white',
// // // // // // // // // // //     marginTop: 4,
// // // // // // // // // // //     textAlign: 'right',
// // // // // // // // // // //   },
// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     paddingHorizontal: 8,
// // // // // // // // // // //     paddingVertical: 6,
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#ddd',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     height: 40,
// // // // // // // // // // //     paddingHorizontal: 12,
// // // // // // // // // // //     backgroundColor: '#f9f9f9',
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendButton: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 8,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //   },
// // // // // // // // // // // });















// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
// // // // // // // // // // // import {
// // // // // // // // // // //   View,
// // // // // // // // // // //   TextInput,
// // // // // // // // // // //   FlatList,
// // // // // // // // // // //   Text,
// // // // // // // // // // //   StyleSheet,
// // // // // // // // // // //   KeyboardAvoidingView,
// // // // // // // // // // //   Platform,
// // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, sendMessage, myUsername } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const [isTyping, setIsTyping] = useState(false);

// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: otherUser,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [navigation, otherUser]);

// // // // // // // // // // //   // Auto scroll
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (flatListRef.current) {
// // // // // // // // // // //       flatListRef.current.scrollToEnd({ animated: true });
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   // Typing debounce (local)
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (input.length > 0) {
// // // // // // // // // // //       setIsTyping(true);

// // // // // // // // // // //       const timeout = setTimeout(() => {
// // // // // // // // // // //         setIsTyping(false);
// // // // // // // // // // //       }, 2000); // user stops typing after 2 sec idle

// // // // // // // // // // //       return () => clearTimeout(timeout);
// // // // // // // // // // //     } else {
// // // // // // // // // // //       setIsTyping(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [input]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //       setIsTyping(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <KeyboardAvoidingView
// // // // // // // // // // //       style={styles.container}
// // // // // // // // // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // // // // // // // // // //       keyboardVerticalOffset={90}
// // // // // // // // // // //     >
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.messageBubble,
// // // // // // // // // // //                 isMe ? styles.myMessage : styles.theirMessage,
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.messageText}>{item.message}</Text>
// // // // // // // // // // //               <Text style={styles.messageFrom}>{isMe ? 'You' : item.from}</Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 12 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       {isTyping && (
// // // // // // // // // // //         <View style={styles.typingContainer}>
// // // // // // // // // // //           <Text style={styles.typingText}>{`${myUsername} is typing...`}</Text>
// // // // // // // // // // //         </View>
// // // // // // // // // // //       )}

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={setInput}
// // // // // // // // // // //           placeholder="Type a message..."
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
// // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </KeyboardAvoidingView>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // //   messageBubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // //     marginVertical: 4,
// // // // // // // // // // //   },
// // // // // // // // // // //   myMessage: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirMessage: {
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   messageText: { color: '#000' },
// // // // // // // // // // //   messageFrom: {
// // // // // // // // // // //     fontSize: 10,
// // // // // // // // // // //     color: 'white',
// // // // // // // // // // //     marginTop: 4,
// // // // // // // // // // //     textAlign: 'right',
// // // // // // // // // // //   },
// // // // // // // // // // //   typingContainer: {
// // // // // // // // // // //     paddingHorizontal: 20,
// // // // // // // // // // //     paddingVertical: 5,
// // // // // // // // // // //   },
// // // // // // // // // // //   typingText: {
// // // // // // // // // // //     fontStyle: 'italic',
// // // // // // // // // // //     color: '#666',
// // // // // // // // // // //   },
// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     paddingHorizontal: 8,
// // // // // // // // // // //     paddingVertical: 6,
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#ddd',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     height: 40,
// // // // // // // // // // //     paddingHorizontal: 12,
// // // // // // // // // // //     backgroundColor: '#f9f9f9',
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendButton: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 8,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //   },
// // // // // // // // // // // });













// // // // // // // // // // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // import socket from '../component/socket.jsx';


// // // // // // // // // // // export const ChatContext = createContext();

// // // // // // // // // // // export const ChatProvider = ({ children }) => {
// // // // // // // // // // //   const [messages, setMessages] = useState([]);
// // // // // // // // // // //   const [chatList, setChatList] = useState([]);
// // // // // // // // // // //   const [myUsername, setMyUsername] = useState('');
// // // // // // // // // // //   const [chatlistUpdated, setChatlistUpdated] = useState(false);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const init = async () => {
// // // // // // // // // // //       if (!socket.connected) socket.connect();

// // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // //       if (savedName) {
// // // // // // // // // // //         setMyUsername(savedName);
// // // // // // // // // // //         socket.emit('setUsername', savedName);

// // // // // // // // // // //         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // //         if (savedList) setChatList(JSON.parse(savedList));

// // // // // // // // // // //         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
// // // // // // // // // // //         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// // // // // // // // // // //       }
// // // // // // // // // // //     };
// // // // // // // // // // //     init();
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const handleMessage = useCallback(async (msg) => {
// // // // // // // // // // //     const { from, to, message } = msg;

// // // // // // // // // // //     // ✅ Safeguard: ignore अगर मैं खुद हूँ या अगर मेरे लिए नहीं है
// // // // // // // // // // //     if (from === myUsername) return;
// // // // // // // // // // //     if (to !== myUsername) return;

// // // // // // // // // // //     const otherUser = from;

// // // // // // // // // // //     // ✅ Messages update
// // // // // // // // // // //     setMessages(prev => {
// // // // // // // // // // //       const updated = [...prev, msg];
// // // // // // // // // // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // // // // // // // //       return updated;
// // // // // // // // // // //     });

// // // // // // // // // // //     // ✅ ChatList update (सिर्फ receiver side)
// // // // // // // // // // //     setChatList(prev => {
// // // // // // // // // // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // // // // // // // // // //       let updated;
// // // // // // // // // // //       if (index !== -1) {
// // // // // // // // // // //         updated = [...prev];
// // // // // // // // // // //         updated[index] = {
// // // // // // // // // // //           ...updated[index],
// // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // //           unreadCount: (updated[index].unreadCount || 0) + 1,
// // // // // // // // // // //         };
// // // // // // // // // // //         const [moved] = updated.splice(index, 1);
// // // // // // // // // // //         updated.unshift(moved);
// // // // // // // // // // //       } else {
// // // // // // // // // // //         updated = [
// // // // // // // // // // //           { adduser: otherUser, lastMessage: message, unreadCount: 1 },
// // // // // // // // // // //           ...prev,
// // // // // // // // // // //         ];
// // // // // // // // // // //       }
// // // // // // // // // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // // // // // // // // //       return updated;
// // // // // // // // // // //     });

// // // // // // // // // // //     setChatlistUpdated(true);
// // // // // // // // // // //   }, [myUsername]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (!myUsername) return;
// // // // // // // // // // //     socket.on('privateMessage', handleMessage);
// // // // // // // // // // //     return () => socket.off('privateMessage', handleMessage);
// // // // // // // // // // //   }, [myUsername, handleMessage]);

// // // // // // // // // // //   const sendMessage = async (to, text) => {
// // // // // // // // // // //     const newMsg = {
// // // // // // // // // // //       from: myUsername,
// // // // // // // // // // //       to,
// // // // // // // // // // //       message: text,
// // // // // // // // // // //       timestamp: new Date().toISOString(),
// // // // // // // // // // //     };

// // // // // // // // // // //     // ✅ सिर्फ local messages में डालो — ChatList update मत करो
// // // // // // // // // // //     setMessages(prev => {
// // // // // // // // // // //       const updated = [...prev, newMsg];
// // // // // // // // // // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // // // // // // // //       return updated;
// // // // // // // // // // //     });

// // // // // // // // // // //     // ✅ Emit करो
// // // // // // // // // // //     socket.emit('sendMessage', newMsg);
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <ChatContext.Provider value={{
// // // // // // // // // // //       socket,
// // // // // // // // // // //       myUsername,
// // // // // // // // // // //       messages,
// // // // // // // // // // //       chatList,
// // // // // // // // // // //       sendMessage,
// // // // // // // // // // //       chatlistUpdated,
// // // // // // // // // // //       setChatlistUpdated
// // // // // // // // // // //     }}>
// // // // // // // // // // //       {children}
// // // // // // // // // // //     </ChatContext.Provider>
// // // // // // // // // // //   );
// // // // // // // // // // // };












// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
// // // // // // // // // // // import {
// // // // // // // // // // //   View,
// // // // // // // // // // //   TextInput,
// // // // // // // // // // //   FlatList,
// // // // // // // // // // //   Text,
// // // // // // // // // // //   StyleSheet,
// // // // // // // // // // //   KeyboardAvoidingView,
// // // // // // // // // // //   Platform,
// // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, sendMessage, myUsername } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   // ✅ सिर्फ दोनों के बीच के messages
// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: otherUser,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [navigation, otherUser]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (flatListRef.current) {
// // // // // // // // // // //       flatListRef.current.scrollToEnd({ animated: true });
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <KeyboardAvoidingView
// // // // // // // // // // //       style={styles.container}
// // // // // // // // // // //       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// // // // // // // // // // //       keyboardVerticalOffset={90}
// // // // // // // // // // //     >
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.messageBubble,
// // // // // // // // // // //                 isMe ? styles.myMessage : styles.theirMessage,
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.messageText}>{item.message}</Text>
// // // // // // // // // // //               <Text style={styles.messageFrom}>
// // // // // // // // // // //                 {isMe ? 'You' : item.from}
// // // // // // // // // // //               </Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 12 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={setInput}
// // // // // // // // // // //           placeholder="Type a message..."
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           multiline
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
// // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </KeyboardAvoidingView>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // //   messageBubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // //     marginVertical: 4,
// // // // // // // // // // //   },
// // // // // // // // // // //   myMessage: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirMessage: {
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   messageText: { color: '#000' },
// // // // // // // // // // //   messageFrom: {
// // // // // // // // // // //     fontSize: 10,
// // // // // // // // // // //     color: '#666',
// // // // // // // // // // //     marginTop: 4,
// // // // // // // // // // //     textAlign: 'right',
// // // // // // // // // // //   },
// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     paddingHorizontal: 8,
// // // // // // // // // // //     paddingVertical: 6,
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#ddd',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     minHeight: 40,
// // // // // // // // // // //     maxHeight: 100,
// // // // // // // // // // //     paddingHorizontal: 12,
// // // // // // // // // // //     backgroundColor: '#f9f9f9',
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendButton: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 8,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //   },
// // // // // // // // // // // });










// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input);
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={{ flex: 1, padding: 20 }}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // // //           <View
// // // // // // // // // // //             style={{
// // // // // // // // // // //               alignSelf: item.from === myUsername ? 'flex-end' : 'flex-start',
// // // // // // // // // // //               backgroundColor: item.from === myUsername ? '#075E54' : '#eee',
// // // // // // // // // // //               padding: 10,
// // // // // // // // // // //               marginVertical: 4,
// // // // // // // // // // //               borderRadius: 10,
// // // // // // // // // // //             }}
// // // // // // // // // // //           >
// // // // // // // // // // //             <Text style={{ color: '#000' }}>{item.message}</Text>
// // // // // // // // // // //           </View>
// // // // // // // // // // //         )}
// // // // // // // // // // //       />

// // // // // // // // // // //       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           style={{ flex: 1, borderWidth: 1, padding: 10, borderRadius: 20 }}
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={setInput}
// // // // // // // // // // //           placeholder="Type message"
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={{ marginLeft: 10, padding: 10, backgroundColor: '#075E54', borderRadius: 20 }}>
// // // // // // // // // // //           <Text style={{ color: '#fff' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }













// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: otherUser,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [navigation, otherUser]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.bubble,
// // // // // // // // // // //                 isMe ? styles.myBubble : styles.theirBubble
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.bubbleText}>{item.message}</Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 16 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={setInput}
// // // // // // // // // // //           placeholder="Type message..."
// // // // // // // // // // //           placeholderTextColor="#999"
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#ECE5DD' },

// // // // // // // // // // //   bubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     marginVertical: 4,
// // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // //   },
// // // // // // // // // // //   myBubble: {
// // // // // // // // // // //     backgroundColor: '#DCF8C6',
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirBubble: {
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   bubbleText: { fontSize: 16, color: '#333' },

// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     padding: 8,
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#ddd',
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     height: 40,
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     backgroundColor: '#f0f0f0',
// // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendBtn: {
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //   },
// // // // // // // // // // // });





// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     (m) =>
// // // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: otherUser,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [navigation, otherUser]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleTyping = (text) => {
// // // // // // // // // // //     setInput(text);
// // // // // // // // // // //     if (text.trim().length > 0) {
// // // // // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // //         renderItem={({ item }) => {
// // // // // // // // // // //           const isMe = item.from === myUsername;
// // // // // // // // // // //           return (
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.bubble,
// // // // // // // // // // //                 isMe ? styles.myBubble : styles.theirBubble
// // // // // // // // // // //               ]}
// // // // // // // // // // //             >
// // // // // // // // // // //               <Text style={styles.bubbleText}>{item.message}</Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           );
// // // // // // // // // // //         }}
// // // // // // // // // // //         contentContainerStyle={{ padding: 16 }}
// // // // // // // // // // //       />

// // // // // // // // // // //       {typingUser === otherUser && (
// // // // // // // // // // //         <View style={styles.typingContainer}>
// // // // // // // // // // //           <Text style={styles.typingText}>{typingUser} is typing...</Text>
// // // // // // // // // // //         </View>
// // // // // // // // // // //       )}

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={handleTyping}
// // // // // // // // // // //           placeholder="Type message..."
// // // // // // // // // // //           placeholderTextColor="#999"
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, backgroundColor: '#ECE5DD' },

// // // // // // // // // // //   bubble: {
// // // // // // // // // // //     maxWidth: '75%',
// // // // // // // // // // //     padding: 10,
// // // // // // // // // // //     marginVertical: 4,
// // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // //   },
// // // // // // // // // // //   myBubble: {
// // // // // // // // // // //     backgroundColor: '#DCF8C6',
// // // // // // // // // // //     alignSelf: 'flex-end',
// // // // // // // // // // //     borderTopRightRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   theirBubble: {
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignSelf: 'flex-start',
// // // // // // // // // // //     borderTopLeftRadius: 0,
// // // // // // // // // // //   },
// // // // // // // // // // //   bubbleText: { fontSize: 16, color: '#333' },

// // // // // // // // // // //   typingContainer: {
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     marginBottom: 4,
// // // // // // // // // // //   },
// // // // // // // // // // //   typingText: {
// // // // // // // // // // //     color: '#666',
// // // // // // // // // // //     fontStyle: 'italic',
// // // // // // // // // // //   },

// // // // // // // // // // //   inputContainer: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     padding: 8,
// // // // // // // // // // //     borderTopWidth: 1,
// // // // // // // // // // //     borderColor: '#ddd',
// // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //   },
// // // // // // // // // // //   input: {
// // // // // // // // // // //     flex: 1,
// // // // // // // // // // //     height: 40,
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     backgroundColor: '#f0f0f0',
// // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // //   },
// // // // // // // // // // //   sendBtn: {
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //   },
// // // // // // // // // // // });






















// // // // // // // // // // // // ChatRoom.js
// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     m => (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //          (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}`,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [otherUser, onlineUsers]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleTyping = (text) => {
// // // // // // // // // // //     setInput(text);
// // // // // // // // // // //     if (text.trim().length > 0) {
// // // // // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item, index) => index.toString()}
// // // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // // //           <View style={[styles.bubble, item.from === myUsername ? styles.myBubble : styles.theirBubble]}>
// // // // // // // // // // //             <Text>{item.message}</Text>
// // // // // // // // // // //           </View>
// // // // // // // // // // //         )}
// // // // // // // // // // //       />

// // // // // // // // // // //       {typingUser === otherUser && (
// // // // // // // // // // //         <Text style={styles.typingText}>{otherUser} is typing...</Text>
// // // // // // // // // // //       )}

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={handleTyping}
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           placeholder="Type..."
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // // //           <Text style={{ color: '#fff' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, padding: 10 },
// // // // // // // // // // //   bubble: { padding: 8, marginVertical: 4, borderRadius: 8 },
// // // // // // // // // // //   myBubble: { backgroundColor: '#DCF8C6', alignSelf: 'flex-end' },
// // // // // // // // // // //   theirBubble: { backgroundColor: '#fff', alignSelf: 'flex-start' },
// // // // // // // // // // //   typingText: { margin: 4, fontStyle: 'italic', color: 'green' },
// // // // // // // // // // //   inputContainer: { flexDirection: 'row', alignItems: 'center' },
// // // // // // // // // // //   input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 20 },
// // // // // // // // // // //   sendBtn: { marginLeft: 8, backgroundColor: '#075E54', padding: 10, borderRadius: 20 },
// // // // // // // // // // // });

















// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     m => (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //          (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     navigation.setOptions({
// // // // // // // // // // //       title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}`,
// // // // // // // // // // //     });
// // // // // // // // // // //   }, [otherUser, onlineUsers]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   // ✅ Emit seen when open
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen);
// // // // // // // // // // //     if (unseen.length) {
// // // // // // // // // // //       const ids = unseen.map(m => m.id);
// // // // // // // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleTyping = (text) => {
// // // // // // // // // // //     setInput(text);
// // // // // // // // // // //     if (text.trim().length > 0) {
// // // // // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={(item) => item.id}
// // // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // // //           <View style={[styles.bubble, item.from === myUsername ? styles.myBubble : styles.theirBubble]}>
// // // // // // // // // // //             <Text>{item.message}</Text>
// // // // // // // // // // //             {item.from === myUsername && (
// // // // // // // // // // //               <Text style={{ fontSize: 10, color: 'grey' }}>
// // // // // // // // // // //                 {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // // // // // // //               </Text>
// // // // // // // // // // //             )}
// // // // // // // // // // //           </View>
// // // // // // // // // // //         )}
// // // // // // // // // // //       />

// // // // // // // // // // //       {typingUser === otherUser && (
// // // // // // // // // // //         <Text style={styles.typingText}>{otherUser} is typing...</Text>
// // // // // // // // // // //       )}

// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={handleTyping}
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           placeholder="Type..."
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // // //           <Text style={{ color: '#fff' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, padding: 10 },
// // // // // // // // // // //   bubble: { padding: 8, marginVertical: 4, borderRadius: 8 },
// // // // // // // // // // //   myBubble: { backgroundColor: '#DCF8C6', alignSelf: 'flex-end' },
// // // // // // // // // // //   theirBubble: { backgroundColor: '#fff', alignSelf: 'flex-start' },
// // // // // // // // // // //   typingText: { margin: 4, fontStyle: 'italic', color: 'green' },
// // // // // // // // // // //   inputContainer: { flexDirection: 'row', alignItems: 'center' },
// // // // // // // // // // //   input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 20 },
// // // // // // // // // // //   sendBtn: { marginLeft: 8, backgroundColor: '#075E54', padding: 10, borderRadius: 20 },
// // // // // // // // // // // });

















// // // // // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // // // // import { View, FlatList, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // // //     m => (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // // //          (m.from === otherUser && m.to === myUsername)
// // // // // // // // // // //   );

// // // // // // // // // // // useEffect(() => {
// // // // // // // // // // //   const isTyping = typingUser === otherUser;
// // // // // // // // // // //   navigation.setOptions({
// // // // // // // // // // //     title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}${isTyping ? ' ✍️ typing...' : ''}`,
// // // // // // // // // // //   });
// // // // // // // // // // // }, [otherUser, onlineUsers, typingUser]);


// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen);
// // // // // // // // // // //     if (unseen.length) {
// // // // // // // // // // //       const ids = unseen.map(m => m.id);
// // // // // // // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [filtered]);

// // // // // // // // // // //   const handleSend = () => {
// // // // // // // // // // //     if (input.trim()) {
// // // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // // //       setInput('');
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleTyping = (text) => {
// // // // // // // // // // //     setInput(text);
// // // // // // // // // // //     if (text.trim()) {
// // // // // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         ref={flatListRef}
// // // // // // // // // // //         data={filtered}
// // // // // // // // // // //         keyExtractor={item => item.id}
// // // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // // //           <View style={[styles.bubble, item.from === myUsername ? styles.myBubble : styles.theirBubble]}>
// // // // // // // // // // //             <Text>{item.message}</Text>
// // // // // // // // // // //             {item.from === myUsername && (
// // // // // // // // // // //               <Text style={{ fontSize: 10, color: 'grey' }}>
// // // // // // // // // // //                 {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // // // // // // //               </Text>
// // // // // // // // // // //             )}
// // // // // // // // // // //           </View>
// // // // // // // // // // //         )}
// // // // // // // // // // //       />
// // // // // // // // // // //       {typingUser === otherUser && (
// // // // // // // // // // //         <Text style={styles.typingText}>{otherUser} is typing...</Text>
// // // // // // // // // // //       )}
// // // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // // //         <TextInput
// // // // // // // // // // //           value={input}
// // // // // // // // // // //           onChangeText={handleTyping}
// // // // // // // // // // //           style={styles.input}
// // // // // // // // // // //           placeholder="Type..."
// // // // // // // // // // //         />
// // // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // // //           <Text style={{ color: '#fff' }}>Send</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // }

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1, padding: 10 },
// // // // // // // // // // //   bubble: { padding: 8, marginVertical: 4, borderRadius: 8 },
// // // // // // // // // // //   myBubble: { backgroundColor: '#DCF8C6', alignSelf: 'flex-end' },
// // // // // // // // // // //   theirBubble: { backgroundColor: '#fff', alignSelf: 'flex-start' },
// // // // // // // // // // //   typingText: { margin: 4, fontStyle: 'italic', color: 'green' },
// // // // // // // // // // //   inputContainer: { flexDirection: 'row', alignItems: 'center' },
// // // // // // // // // // //   input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 20 },
// // // // // // // // // // //   sendBtn: { marginLeft: 8, backgroundColor: '#075E54', padding: 10, borderRadius: 20 },
// // // // // // // // // // // });

















// // // // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // // // import {
// // // // // // // // // //   View,
// // // // // // // // // //   FlatList,
// // // // // // // // // //   Text,
// // // // // // // // // //   TextInput,
// // // // // // // // // //   TouchableOpacity,
// // // // // // // // // //   StyleSheet,
// // // // // // // // // //   useColorScheme,
// // // // // // // // // // } from 'react-native';
// // // // // // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // // // //   const { otherUser } = route.params;
// // // // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // // // // //   const [input, setInput] = useState('');
// // // // // // // // // //   const flatListRef = useRef();

// // // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // // //   const filtered = messages.filter(
// // // // // // // // // //     m =>
// // // // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // // // //   );


// // // // // // // // // // useEffect(() => {
// // // // // // // // // //   const unsubscribe = navigation.addListener('beforeRemove', (e) => {
// // // // // // // // // //     // Pehle event default roko
// // // // // // // // // //     e.preventDefault();

// // // // // // // // // //     // Params update karo
// // // // // // // // // //     navigation.setParams({ updated: true });

// // // // // // // // // //     // Phir default back action manually dispatch karo
// // // // // // // // // //     navigation.dispatch(e.data.action);
// // // // // // // // // //   });

// // // // // // // // // //   return unsubscribe;
// // // // // // // // // // }, [navigation]);







// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const isTyping = typingUser === otherUser;
// // // // // // // // // //     navigation.setOptions({
// // // // // // // // // //       title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}${isTyping ? ' ✍️ typing...' : ''}`,
// // // // // // // // // //     });
// // // // // // // // // //   }, [otherUser, onlineUsers, typingUser]);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // // // //   }, [filtered]);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen);
// // // // // // // // // //     if (unseen.length) {
// // // // // // // // // //       const ids = unseen.map(m => m.id);
// // // // // // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // // // // // //     }
// // // // // // // // // //   }, [filtered]);

// // // // // // // // // //   const handleSend = () => {
// // // // // // // // // //     if (input.trim()) {
// // // // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // // // //       setInput('');
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const handleTyping = (text) => {
// // // // // // // // // //     setInput(text);
// // // // // // // // // //     if (text.trim()) {
// // // // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   return (
// // // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f9f9f9' }]}>
// // // // // // // // // //       <FlatList
// // // // // // // // // //         ref={flatListRef}
// // // // // // // // // //         data={filtered}
// // // // // // // // // //         keyExtractor={item => item.id}
// // // // // // // // // //         renderItem={({ item }) => (
// // // // // // // // // //           <View
// // // // // // // // // //             style={[
// // // // // // // // // //               styles.bubble,
// // // // // // // // // //               item.from === myUsername ? styles.myBubble : styles.theirBubble,
// // // // // // // // // //               {
// // // // // // // // // //                 backgroundColor:
// // // // // // // // // //                   item.from === myUsername
// // // // // // // // // //                     ? '#DCF8C6'
// // // // // // // // // //                     : isDark
// // // // // // // // // //                     ? '#1f1f1f'
// // // // // // // // // //                     : '#fff',
// // // // // // // // // //               },
// // // // // // // // // //             ]}
// // // // // // // // // //           >
// // // // // // // // // //             <Text style={{ color: isDark && item.from !== myUsername ? '#fff' : '#000' }}>
// // // // // // // // // //               {item.message}
// // // // // // // // // //             </Text>
// // // // // // // // // //             {item.from === myUsername && (
// // // // // // // // // //               <Text style={{ fontSize: 10, color: isDark ? '#aaa' : 'grey' }}>
// // // // // // // // // //                 {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // // // // // //               </Text>
// // // // // // // // // //             )}
// // // // // // // // // //           </View>
// // // // // // // // // //         )}
// // // // // // // // // //       />

// // // // // // // // // //       {typingUser === otherUser && (
// // // // // // // // // //         <Text style={[styles.typingText, { color: isDark ? '#0f0' : 'green' }]}>
// // // // // // // // // //           {otherUser} is typing...
// // // // // // // // // //         </Text>
// // // // // // // // // //       )}

// // // // // // // // // //       <View style={styles.inputContainer}>
// // // // // // // // // //         <TextInput
// // // // // // // // // //           value={input}
// // // // // // // // // //           onChangeText={handleTyping}
// // // // // // // // // //           style={[
// // // // // // // // // //             styles.input,
// // // // // // // // // //             {
// // // // // // // // // //               backgroundColor: isDark ? '#1e1e1e' : '#fff',
// // // // // // // // // //               color: isDark ? '#fff' : '#000',
// // // // // // // // // //               borderColor: isDark ? '#333' : '#ddd',
// // // // // // // // // //             },
// // // // // // // // // //           ]}
// // // // // // // // // //           placeholder="Type..."
// // // // // // // // // //           placeholderTextColor={isDark ? '#888' : '#999'}
// // // // // // // // // //         />
// // // // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // // // //           <Text style={{ color: '#fff' }}>Send</Text>
// // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // //       </View>
// // // // // // // // // //     </View>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // //   container: { flex: 1, padding: 10 },
// // // // // // // // // //   bubble: { padding: 8, marginVertical: 4, borderRadius: 8 },
// // // // // // // // // //   myBubble: { alignSelf: 'flex-end' },
// // // // // // // // // //   theirBubble: { alignSelf: 'flex-start' },
// // // // // // // // // //   typingText: { margin: 4, fontStyle: 'italic' },
// // // // // // // // // //   inputContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
// // // // // // // // // //   input: {
// // // // // // // // // //     flex: 1,
// // // // // // // // // //     borderWidth: 1,
// // // // // // // // // //     padding: 8,
// // // // // // // // // //     borderRadius: 20,
// // // // // // // // // //   },
// // // // // // // // // //   sendBtn: {
// // // // // // // // // //     marginLeft: 8,
// // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // //     padding: 10,
// // // // // // // // // //     borderRadius: 20,
// // // // // // // // // //   },
// // // // // // // // // // });





















// // // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // // import {
// // // // // // // //   View,
// // // // // // // //   FlatList,
// // // // // // // //   Text,
// // // // // // // //   TextInput,
// // // // // // // //   TouchableOpacity,
// // // // // // // //   StyleSheet,
// // // // // // // //   useColorScheme,
// // // // // // // // } from 'react-native';
// // // // // // // // import LinearGradient from 'react-native-linear-gradient';
// // // // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // // //   const { otherUser } = route.params;
// // // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // // //   const [input, setInput] = useState('');
// // // // // // // //   const flatListRef = useRef();

// // // // // // // //   const scheme = useColorScheme();
// // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // //   const filtered = messages.filter(
// // // // // // // //     m =>
// // // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // // //   );

// // // // // // // //   useEffect(() => {
// // // // // // // //     const unsubscribe = navigation.addListener('beforeRemove', (e) => {
// // // // // // // //       e.preventDefault();
// // // // // // // //       navigation.setParams({ updated: true });
// // // // // // // //       navigation.dispatch(e.data.action);
// // // // // // // //     });
// // // // // // // //     return unsubscribe;
// // // // // // // //   }, [navigation]);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const isTyping = typingUser === otherUser;
// // // // // // // //     navigation.setOptions({
// // // // // // // //       title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}${isTyping ? ' ✍️ typing...' : ''}`,
// // // // // // // //     });
// // // // // // // //   }, [otherUser, onlineUsers, typingUser]);

// // // // // // // //   useEffect(() => {
// // // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // // //   }, [filtered]);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen);
// // // // // // // //     if (unseen.length) {
// // // // // // // //       const ids = unseen.map(m => m.id);
// // // // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // // // //     }
// // // // // // // //   }, [filtered]);

// // // // // // // //   const handleSend = () => {
// // // // // // // //     if (input.trim()) {
// // // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // // //       setInput('');
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleTyping = (text) => {
// // // // // // // //     setInput(text);
// // // // // // // //     if (text.trim()) {
// // // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#0d0d0d' : '#f0f4f7' }]}>
// // // // // // // //       <FlatList
// // // // // // // //         ref={flatListRef}
// // // // // // // //         data={filtered}
// // // // // // // //         keyExtractor={item => item.id}
// // // // // // // //         renderItem={({ item }) => {
// // // // // // // //           const isMine = item.from === myUsername;
// // // // // // // //           return (
// // // // // // // //             <View
// // // // // // // //               style={[
// // // // // // // //                 styles.bubbleWrapper,
// // // // // // // //                 isMine ? styles.alignRight : styles.alignLeft,
// // // // // // // //               ]}
// // // // // // // //             >
// // // // // // // //               <LinearGradient
// // // // // // // //                 colors={
// // // // // // // //                   isMine
// // // // // // // //                     ? ['#4facfe', '#00f2fe']
// // // // // // // //                     : isDark
// // // // // // // //                     ? ['#333', '#222']
// // // // // // // //                     : ['#ffffff', '#f1f1f1']
// // // // // // // //                 }
// // // // // // // //                 style={[
// // // // // // // //                   styles.bubble,
// // // // // // // //                   isMine ? styles.myBubble : styles.theirBubble,
// // // // // // // //                 ]}
// // // // // // // //               >
// // // // // // // //                 <Text style={{ color: isMine ? '#fff' : isDark ? '#fff' : '#333' }}>
// // // // // // // //                   {item.message}
// // // // // // // //                 </Text>
// // // // // // // //                 {isMine && (
// // // // // // // //                   <Text style={styles.seenText}>
// // // // // // // //                     {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // // // //                   </Text>
// // // // // // // //                 )}
// // // // // // // //               </LinearGradient>
// // // // // // // //             </View>
// // // // // // // //           );
// // // // // // // //         }}
// // // // // // // //       />

 

// // // // // // // //       <View style={[styles.inputContainer, { backgroundColor: isDark ? '#1a1a1a' : '#fff' }]}>
// // // // // // // //         <TextInput
// // // // // // // //           value={input}
// // // // // // // //           onChangeText={handleTyping}
// // // // // // // //           style={[
// // // // // // // //             styles.input,
// // // // // // // //             { color: isDark ? '#fff' : '#000' },
// // // // // // // //           ]}
// // // // // // // //           placeholder="Type something..."
// // // // // // // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // // // // // // //         />
// // // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // // // // //         </TouchableOpacity>
// // // // // // // //       </View>
// // // // // // // //     </View>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // const styles = StyleSheet.create({
// // // // // // // //   container: { flex: 1, padding: 12 },
// // // // // // // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // // // // // // //   alignRight: { justifyContent: 'flex-end' },
// // // // // // // //   alignLeft: { justifyContent: 'flex-start' },
// // // // // // // //   bubble: {
// // // // // // // //     maxWidth: '75%',
// // // // // // // //     borderRadius: 18,
// // // // // // // //     paddingVertical: 8,
// // // // // // // //     paddingHorizontal: 14,
// // // // // // // //     elevation: 2,
// // // // // // // //   },
// // // // // // // //   myBubble: {
// // // // // // // //     borderBottomRightRadius: 0,
// // // // // // // //   },
// // // // // // // //   theirBubble: {
// // // // // // // //     borderBottomLeftRadius: 0,
// // // // // // // //   },
// // // // // // // //   seenText: {
// // // // // // // //     fontSize: 10,
// // // // // // // //     marginTop: 4,
// // // // // // // //     color: '#e0e0e0',
// // // // // // // //   },
// // // // // // // //   typingText: { margin: 4, fontStyle: 'italic' },
// // // // // // // //   inputContainer: {
// // // // // // // //     flexDirection: 'row',
// // // // // // // //     alignItems: 'center',
// // // // // // // //     borderRadius: 30,
// // // // // // // //     paddingHorizontal: 14,
// // // // // // // //     paddingVertical: 8,
// // // // // // // //     elevation: 5,
// // // // // // // //     marginTop: 8,
// // // // // // // //   },
// // // // // // // //   input: {
// // // // // // // //     flex: 1,
// // // // // // // //     fontSize: 16,
// // // // // // // //     paddingVertical: 8,
// // // // // // // //   },
// // // // // // // //   sendBtn: {
// // // // // // // //     marginLeft: 10,
// // // // // // // //     backgroundColor: '#4facfe',
// // // // // // // //     paddingVertical: 10,
// // // // // // // //     paddingHorizontal: 20,
// // // // // // // //     borderRadius: 30,
// // // // // // // //   },
// // // // // // // // });




















// // // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // // import {
// // // // // // //   View,
// // // // // // //   FlatList,
// // // // // // //   Text,
// // // // // // //   TextInput,
// // // // // // //   TouchableOpacity,
// // // // // // //   StyleSheet,
// // // // // // //   useColorScheme,
// // // // // // // } from 'react-native';
// // // // // // // import LinearGradient from 'react-native-linear-gradient';
// // // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // // //   const { otherUser } = route.params;
// // // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // // //   const [input, setInput] = useState('');
// // // // // // //   const [dots, setDots] = useState('');
// // // // // // //   const flatListRef = useRef();

// // // // // // //   const scheme = useColorScheme();
// // // // // // //   const isDark = scheme === 'dark';

// // // // // // //   // Filtered msgs
// // // // // // //   let filtered = messages.filter(
// // // // // // //     m =>
// // // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // // //   );

// // // // // // //   // ✅ अगर typing हो तो typing bubble को add कर दो last में
// // // // // // //   if (typingUser === otherUser) {
// // // // // // //     filtered = [
// // // // // // //       ...filtered,
// // // // // // //       { id: 'typing', from: otherUser, message: `typing${dots}` },
// // // // // // //     ];
// // // // // // //   }

// // // // // // //   // Dots animation
// // // // // // //   useEffect(() => {
// // // // // // //     if (typingUser === otherUser) {
// // // // // // //       const interval = setInterval(() => {
// // // // // // //         setDots(prev => (prev.length < 3 ? prev + '.' : ''));
// // // // // // //       }, 500);
// // // // // // //       return () => clearInterval(interval);
// // // // // // //     } else {
// // // // // // //       setDots('');
// // // // // // //     }
// // // // // // //   }, [typingUser]);

// // // // // // //   useEffect(() => {
// // // // // // //     const unsubscribe = navigation.addListener('beforeRemove', (e) => {
// // // // // // //       e.preventDefault();
// // // // // // //       navigation.setParams({ updated: true });
// // // // // // //       navigation.dispatch(e.data.action);
// // // // // // //     });
// // // // // // //     return unsubscribe;
// // // // // // //   }, [navigation]);

// // // // // // //   useEffect(() => {
// // // // // // //     const isTyping = typingUser === otherUser;
// // // // // // //     navigation.setOptions({
// // // // // // //       title: `${otherUser} ${onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}${isTyping ? ' ✍️ typing...' : ''}`,
// // // // // // //     });
// // // // // // //   }, [otherUser, onlineUsers, typingUser]);

// // // // // // //   useEffect(() => {
// // // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // // //   }, [filtered]);

// // // // // // //   useEffect(() => {
// // // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen && m.id !== 'typing');
// // // // // // //     if (unseen.length) {
// // // // // // //       const ids = unseen.map(m => m.id);
// // // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // // //     }
// // // // // // //   }, [filtered]);

// // // // // // //   const handleSend = () => {
// // // // // // //     if (input.trim()) {
// // // // // // //       sendMessage(otherUser, input.trim());
// // // // // // //       setInput('');
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleTyping = (text) => {
// // // // // // //     setInput(text);
// // // // // // //     if (text.trim()) {
// // // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#0d0d0d' : '#f0f4f7' }]}>
// // // // // // //       <FlatList
// // // // // // //         ref={flatListRef}
// // // // // // //         data={filtered}
// // // // // // //         keyExtractor={item => item.id}
// // // // // // //         renderItem={({ item }) => {
// // // // // // //           const isMine = item.from === myUsername;
// // // // // // //           const isTypingBubble = item.id === 'typing';
// // // // // // //           return (
// // // // // // //             <View
// // // // // // //               style={[
// // // // // // //                 styles.bubbleWrapper,
// // // // // // //                 isMine ? styles.alignRight : styles.alignLeft,
// // // // // // //               ]}
// // // // // // //             >
// // // // // // //               <LinearGradient
// // // // // // //                 colors={
// // // // // // //                   isMine
// // // // // // //                     ? ['#4facfe', '#00f2fe']
// // // // // // //                     : isDark
// // // // // // //                     ? ['#333', '#222']
// // // // // // //                     : ['#ffffff', '#f1f1f1']
// // // // // // //                 }
// // // // // // //                 style={[
// // // // // // //                   styles.bubble,
// // // // // // //                   isMine ? styles.myBubble : styles.theirBubble,
// // // // // // //                 ]}
// // // // // // //               >
// // // // // // //                 <Text style={{ color: isMine ? '#fff' : isDark ? '#fff' : '#333' }}>
// // // // // // //                   {item.message}
// // // // // // //                 </Text>
// // // // // // //                 {isMine && !isTypingBubble && (
// // // // // // //                   <Text style={styles.seenText}>
// // // // // // //                     {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // // //                   </Text>
// // // // // // //                 )}
// // // // // // //               </LinearGradient>
// // // // // // //             </View>
// // // // // // //           );
// // // // // // //         }}
// // // // // // //       />

// // // // // // //       <View style={[styles.inputContainer, { backgroundColor: isDark ? '#1a1a1a' : '#fff' }]}>
// // // // // // //         <TextInput
// // // // // // //           value={input}
// // // // // // //           onChangeText={handleTyping}
// // // // // // //           style={[
// // // // // // //             styles.input,
// // // // // // //             { color: isDark ? '#fff' : '#000' },
// // // // // // //           ]}
// // // // // // //           placeholder="Type something..."
// // // // // // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // // // // // //         />
// // // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // // // //         </TouchableOpacity>
// // // // // // //       </View>
// // // // // // //     </View>
// // // // // // //   );
// // // // // // // }

// // // // // // // const styles = StyleSheet.create({
// // // // // // //   container: { flex: 1, padding: 12 },
// // // // // // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // // // // // //   alignRight: { justifyContent: 'flex-end' },
// // // // // // //   alignLeft: { justifyContent: 'flex-start' },
// // // // // // //   bubble: {
// // // // // // //     maxWidth: '75%',
// // // // // // //     borderRadius: 18,
// // // // // // //     paddingVertical: 8,
// // // // // // //     paddingHorizontal: 14,
// // // // // // //     elevation: 2,
// // // // // // //   },
// // // // // // //   myBubble: {
// // // // // // //     borderBottomRightRadius: 0,
// // // // // // //   },
// // // // // // //   theirBubble: {
// // // // // // //     borderBottomLeftRadius: 0,
// // // // // // //   },
// // // // // // //   seenText: {
// // // // // // //     fontSize: 10,
// // // // // // //     marginTop: 4,
// // // // // // //     color: '#e0e0e0',
// // // // // // //   },
// // // // // // //   inputContainer: {
// // // // // // //     flexDirection: 'row',
// // // // // // //     alignItems: 'center',
// // // // // // //     borderRadius: 30,
// // // // // // //     paddingHorizontal: 14,
// // // // // // //     paddingVertical: 8,
// // // // // // //     elevation: 5,
// // // // // // //     marginTop: 8,
// // // // // // //   },
// // // // // // //   input: {
// // // // // // //     flex: 1,
// // // // // // //     fontSize: 16,
// // // // // // //     paddingVertical: 8,
// // // // // // //   },
// // // // // // //   sendBtn: {
// // // // // // //     marginLeft: 10,
// // // // // // //     backgroundColor: '#4facfe',
// // // // // // //     paddingVertical: 10,
// // // // // // //     paddingHorizontal: 20,
// // // // // // //     borderRadius: 30,
// // // // // // //   },
// // // // // // // });






























// // // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // // import {
// // // // // //   View,
// // // // // //   FlatList,
// // // // // //   Text,
// // // // // //   TextInput,
// // // // // //   TouchableOpacity,
// // // // // //   StyleSheet,
// // // // // //   useColorScheme,
// // // // // //   Animated,
// // // // // //   Alert,
// // // // // // } from 'react-native';
// // // // // // import LinearGradient from 'react-native-linear-gradient';
// // // // // // import { ChatContext } from '../component/contexapi';
// // // // // // import api from '../component/basaxiosapi';

// // // // // // export default function ChatRoom({ route, navigation }) {
// // // // // //   const { otherUser } = route.params;
// // // // // //   const { messages, myUsername, sendMessage, socket, typingUser, onlineUsers } = useContext(ChatContext);

// // // // // //   const [input, setInput] = useState('');
// // // // // //   const flatListRef = useRef();

// // // // // //   const scheme = useColorScheme();
// // // // // //   const isDark = scheme === 'dark';

// // // // // //   // Filtered msgs
// // // // // //   let filtered = messages.filter(
// // // // // //     m =>
// // // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // // //       (m.from === otherUser && m.to === myUsername)
// // // // // //   );

// // // // // //   if (typingUser === otherUser) {
// // // // // //     filtered = [
// // // // // //       ...filtered,
// // // // // //       { id: 'typing', from: otherUser, message: '' },
// // // // // //     ];
// // // // // //   }



// // // // // //   useEffect(() => {
 

// // // // // // let parter= async()=>{
   
// // // // // // try {
// // // // // //    let dsatauser= await (await api.post('/getuser',{username:otherUser})).data

// // // // // //   Alert.alert(JSON.stringify(dsatauser))
// // // // // // } catch (error) {
// // // // // //     Alert.alert(JSON.stringify(error))

// // // // // // }

// // // // // // }
// // // // // // parter()
// // // // // //   }, [])
  

// // // // // //   useEffect(() => {
// // // // // //     const unsubscribe = navigation.addListener('beforeRemove', (e) => {
// // // // // //       e.preventDefault();
// // // // // //       navigation.setParams({ updated: true });
// // // // // //       navigation.dispatch(e.data.action);
// // // // // //     });
// // // // // //     return unsubscribe;
// // // // // //   }, [navigation]);



// // // // // // useEffect(() => {
// // // // // //   const isTyping = typingUser === otherUser;

// // // // // //   navigation.setOptions({
// // // // // //     headerTitle: () => (
// // // // // //       <TouchableOpacity onPress={() => navigation.navigate('partner',{partner:otherUser})}>
// // // // // //         <Text style={{ fontSize: 18,color:"white" }}>
// // // // // //           {otherUser} {onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}
// // // // // //         </Text>
// // // // // //       </TouchableOpacity>
// // // // // //     ),
// // // // // //   });
// // // // // // }, [otherUser, onlineUsers, typingUser]);



// // // // // //   useEffect(() => {
// // // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // // //   }, [filtered]);

// // // // // //   useEffect(() => {
// // // // // //     const unseen = filtered.filter(m => m.from === otherUser && !m.seen && m.id !== 'typing');
// // // // // //     if (unseen.length) {
// // // // // //       const ids = unseen.map(m => m.id);
// // // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // // //     }
// // // // // //   }, [filtered]);

// // // // // //   const handleSend = () => {
// // // // // //     if (input.trim()) {
// // // // // //       sendMessage(otherUser, input.trim());
// // // // // //       setInput('');
// // // // // //     }
// // // // // //   };

// // // // // //   const handleTyping = (text) => {
// // // // // //     setInput(text);
// // // // // //     if (text.trim()) {
// // // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#0d0d0d' : '#f0f4f7' }]}>
// // // // // //       <FlatList
// // // // // //         ref={flatListRef}
// // // // // //         data={filtered}
// // // // // //         keyExtractor={item => item.id}
// // // // // //         renderItem={({ item }) => {
// // // // // //           const isMine = item.from === myUsername;
// // // // // //           const isTypingBubble = item.id === 'typing';

// // // // // //           return (
// // // // // //             <View
// // // // // //               style={[
// // // // // //                 styles.bubbleWrapper,
// // // // // //                 isMine ? styles.alignRight : styles.alignLeft,
// // // // // //               ]}
// // // // // //             >
// // // // // //     <LinearGradient
// // // // // //   colors={
// // // // // //     isMine
// // // // // //       ? ['#4caf50', '#4caf50'] // Solid green for sender
// // // // // //       : isDark
// // // // // //       ? ['#333', '#222']
// // // // // //       : ['#ffffff', '#f1f1f1']
// // // // // //   }
// // // // // //   style={[
// // // // // //     styles.bubble,
// // // // // //     isMine ? styles.myBubble : styles.theirBubble,
// // // // // //   ]}
// // // // // // >
// // // // // //                 {isTypingBubble ? (
// // // // // //                   <TypingDots isDark={isDark} />
// // // // // //                 ) : (
// // // // // //                   <>
// // // // // //                     <Text style={{ color: isMine ? '#fff' : isDark ? '#fff' : '#333' }}>
// // // // // //                       {item.message}
// // // // // //                     </Text>
// // // // // //                     {isMine && (
// // // // // //                       <Text style={styles.seenText}>
// // // // // //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // // //                       </Text>
// // // // // //                     )}
// // // // // //                   </>
// // // // // //                 )}
// // // // // //               </LinearGradient>
// // // // // //             </View>
// // // // // //           );
// // // // // //         }}
// // // // // //       />

// // // // // //       <View style={[styles.inputContainer, { backgroundColor: isDark ? '#1a1a1a' : '#fff' }]}>
// // // // // //         <TextInput
// // // // // //           value={input}
// // // // // //           onChangeText={handleTyping}
// // // // // //           style={[
// // // // // //             styles.input,
// // // // // //             { color: isDark ? '#fff' : '#000' },
// // // // // //           ]}
// // // // // //           placeholder="Type something..."
// // // // // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // // // // //         />
// // // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // // //         </TouchableOpacity>
// // // // // //       </View>
// // // // // //     </View>
// // // // // //   );
// // // // // // }

// // // // // // // ✅ ✅ ✅ Typing Dots Component
// // // // // // function TypingDots({ isDark }) {
// // // // // //   const dot1 = useRef(new Animated.Value(0)).current;
// // // // // //   const dot2 = useRef(new Animated.Value(0)).current;
// // // // // //   const dot3 = useRef(new Animated.Value(0)).current;

// // // // // //   useEffect(() => {
// // // // // //     const animate = (dot, delay) => {
// // // // // //       Animated.loop(
// // // // // //         Animated.sequence([
// // // // // //           Animated.timing(dot, { toValue: -4, duration: 300, useNativeDriver: true, delay }),
// // // // // //           Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
// // // // // //         ])
// // // // // //       ).start();
// // // // // //     };
// // // // // //     animate(dot1, 0);
// // // // // //     animate(dot2, 150);
// // // // // //     animate(dot3, 300);
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// // // // // //       {[dot1, dot2, dot3].map((dot, index) => (
// // // // // //         <Animated.View
// // // // // //           key={index}
// // // // // //           style={{
// // // // // //             width: 6,
// // // // // //             height: 6,
// // // // // //             borderRadius: 3,
// // // // // //             marginHorizontal: 2,
// // // // // //             backgroundColor: isDark ? '#fff' : '#333',
// // // // // //             transform: [{ translateY: dot }],
// // // // // //           }}
// // // // // //         />
// // // // // //       ))}
// // // // // //     </View>
// // // // // //   );
// // // // // // }

// // // // // // const styles = StyleSheet.create({
// // // // // //   container: { flex: 1, padding: 12 },
// // // // // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // // // // //   alignRight: { justifyContent: 'flex-end' },
// // // // // //   alignLeft: { justifyContent: 'flex-start' },
// // // // // //   bubble: {
// // // // // //     maxWidth: '75%',
// // // // // //     borderRadius: 18,
// // // // // //     paddingVertical: 8,
// // // // // //     paddingHorizontal: 14,
// // // // // //     elevation: 2,
// // // // // //   },
// // // // // //   myBubble: {
// // // // // //     borderBottomRightRadius: 0,
// // // // // //   },
// // // // // //   theirBubble: {
// // // // // //     borderBottomLeftRadius: 0,
// // // // // //   },
// // // // // //   seenText: {
// // // // // //     fontSize: 10,
// // // // // //     marginTop: 4,
// // // // // //     color: '#e0e0e0',
// // // // // //   },
// // // // // //   inputContainer: {
// // // // // //     flexDirection: 'row',
// // // // // //     alignItems: 'center',
// // // // // //     borderRadius: 30,
// // // // // //     paddingHorizontal: 14,
// // // // // //     paddingVertical: 8,
// // // // // //     elevation: 5,
// // // // // //     marginTop: 8,
// // // // // //   },
// // // // // //   input: {
// // // // // //     flex: 1,
// // // // // //     fontSize: 16,
// // // // // //     paddingVertical: 8,
// // // // // //   },
// // // // // //   sendBtn: {
// // // // // //     marginLeft: 10,
// // // // // //     backgroundColor: 'green',
// // // // // //     paddingVertical: 10,
// // // // // //     paddingHorizontal: 20,
// // // // // //     borderRadius: 30,
// // // // // //   },
// // // // // // });

















// // // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   FlatList,
// // // // //   Text,
// // // // //   TextInput,
// // // // //   TouchableOpacity,
// // // // //   StyleSheet,
// // // // //   useColorScheme,
// // // // //   Animated,
// // // // //   Modal,
// // // // // } from 'react-native';
// // // // // import LinearGradient from 'react-native-linear-gradient';
// // // // // import { ChatContext } from '../component/contexapi';
// // // // // import api from '../component/basaxiosapi';

// // // // // export default function ChatRoom({ route, navigation }) {
// // // // //   const { otherUser } = route.params;
// // // // //   const {
// // // // //     messages,
// // // // //     myUsername,
// // // // //     sendMessage,
// // // // //     socket,
// // // // //     typingUser,
// // // // //     onlineUsers,
// // // // //   } = useContext(ChatContext);

// // // // //   const [input, setInput] = useState('');
// // // // //   const [showModal, setShowModal] = useState(false);
// // // // //   const flatListRef = useRef();

// // // // //   const scheme = useColorScheme();
// // // // //   const isDark = scheme === 'dark';

// // // // //   // Filtered msgs
// // // // //   let filtered = messages.filter(
// // // // //     m =>
// // // // //       (m.from === myUsername && m.to === otherUser) ||
// // // // //       (m.from === otherUser && m.to === myUsername)
// // // // //   );

// // // // //   if (typingUser === otherUser) {
// // // // //     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
// // // // //   }

// // // // //   // ✅ Partner Premium Check
// // // // // useEffect(() => {
// // // // //   const checkPartnerPremium = async () => {
// // // // //     try {
// // // // //       const dta = await (await api.post('/getuser', { username: otherUser })).data;

// // // // //       const premium = dta.userdasta.
// // // // // isPremium
// // // // // ; // agar hai toh
// // // // //       const premiumExpiry = dta.userdasta.premiumExpiry;

// // // // //       console.log('Partner premium info:', premium, premiumExpiry);

// // // // //       let isPartnerPremium = false;

// // // // //       if (premium === true) {
// // // // //         isPartnerPremium = true;
// // // // //       } else if (premiumExpiry) {
// // // // //         const expiry = new Date(premiumExpiry);
// // // // //         const today = new Date();
// // // // //         if (expiry > today) {
// // // // //           isPartnerPremium = true;
// // // // //         }
// // // // //       }

// // // // //       if (!isPartnerPremium) {
// // // // //         setShowModal(true);
// // // // //       }

// // // // //     } catch (error) {
// // // // //       console.log('Check Partner Premium Error:', error);
// // // // //     }
// // // // //   };

// // // // //   checkPartnerPremium();
// // // // // }, [otherUser]);


// // // // //   useEffect(() => {
// // // // //     const unsubscribe = navigation.addListener('beforeRemove', e => {
// // // // //       e.preventDefault();
// // // // //       navigation.setParams({ updated: true });
// // // // //       navigation.dispatch(e.data.action);
// // // // //     });
// // // // //     return unsubscribe;
// // // // //   }, [navigation]);

// // // // //   useEffect(() => {
// // // // //     navigation.setOptions({
// // // // //       headerTitle: () => (
// // // // //         <TouchableOpacity
// // // // //           onPress={() =>
// // // // //             navigation.navigate('partner', { partner: otherUser })
// // // // //           }
// // // // //         >
// // // // //           <Text style={{ fontSize: 18, color: 'white' }}>
// // // // //             {otherUser} {onlineUsers.includes(otherUser) ? '🟢' : '⚫️'}
// // // // //           </Text>
// // // // //         </TouchableOpacity>
// // // // //       ),
// // // // //     });
// // // // //   }, [otherUser, onlineUsers, typingUser]);

// // // // //   useEffect(() => {
// // // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // // //   }, [filtered]);

// // // // //   useEffect(() => {
// // // // //     const unseen = filtered.filter(
// // // // //       m => m.from === otherUser && !m.seen && m.id !== 'typing'
// // // // //     );
// // // // //     if (unseen.length) {
// // // // //       const ids = unseen.map(m => m.id);
// // // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // // //     }
// // // // //   }, [filtered]);

// // // // //   const handleSend = () => {
// // // // //     if (input.trim()) {
// // // // //       sendMessage(otherUser, input.trim());
// // // // //       setInput('');
// // // // //     }
// // // // //   };

// // // // //   const handleTyping = text => {
// // // // //     setInput(text);
// // // // //     if (text.trim()) {
// // // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // // //     }
// // // // //   };

// // // // //   // ✅ Modal actions
// // // // //   const handlePay = () => {
// // // // //     setShowModal(false);
// // // // //     navigation.navigate('partner', { partner: otherUser,username:myUsername });
// // // // //   };

// // // // //   const handleClose = () => {
// // // // //     setShowModal(false);
// // // // //   };

// // // // //   return (
// // // // //     <View
// // // // //       style={[
// // // // //         styles.container,
// // // // //         { backgroundColor: isDark ? '#0d0d0d' : '#f0f4f7' },
// // // // //       ]}
// // // // //     >
// // // // //       <FlatList
// // // // //         ref={flatListRef}
// // // // //         data={filtered}
// // // // //         keyExtractor={item => item.id}
// // // // //         renderItem={({ item }) => {
// // // // //           const isMine = item.from === myUsername;
// // // // //           const isTypingBubble = item.id === 'typing';

// // // // //           return (
// // // // //             <View
// // // // //               style={[
// // // // //                 styles.bubbleWrapper,
// // // // //                 isMine ? styles.alignRight : styles.alignLeft,
// // // // //               ]}
// // // // //             >
// // // // //               <LinearGradient
// // // // //                 colors={
// // // // //                   isMine
// // // // //                     ? ['#4caf50', '#4caf50']
// // // // //                     : isDark
// // // // //                     ? ['#333', '#222']
// // // // //                     : ['#ffffff', '#f1f1f1']
// // // // //                 }
// // // // //                 style={[
// // // // //                   styles.bubble,
// // // // //                   isMine ? styles.myBubble : styles.theirBubble,
// // // // //                 ]}
// // // // //               >
// // // // //                 {isTypingBubble ? (
// // // // //                   <TypingDots isDark={isDark} />
// // // // //                 ) : (
// // // // //                   <>
// // // // //                     <Text
// // // // //                       style={{
// // // // //                         color: isMine ? '#fff' : isDark ? '#fff' : '#333',
// // // // //                       }}
// // // // //                     >
// // // // //                       {item.message}
// // // // //                     </Text>
// // // // //                     {isMine && (
// // // // //                       <Text style={styles.seenText}>
// // // // //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // // //                       </Text>
// // // // //                     )}
// // // // //                   </>
// // // // //                 )}
// // // // //               </LinearGradient>
// // // // //             </View>
// // // // //           );
// // // // //         }}
// // // // //       />

// // // // //       <View
// // // // //         style={[
// // // // //           styles.inputContainer,
// // // // //           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
// // // // //         ]}
// // // // //       >
// // // // //         <TextInput
// // // // //           value={input}
// // // // //           onChangeText={handleTyping}
// // // // //           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
// // // // //           placeholder="Type something..."
// // // // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // // // //         />
// // // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // // //         </TouchableOpacity>
// // // // //       </View>

// // // // //       {/* ✅ Premium Block Modal */}
// // // // //       <Modal transparent animationType="fade" visible={showModal}>
// // // // //         <View style={styles.modalOverlay}>
// // // // //           <View style={styles.modalContent}>
// // // // //             <Text style={styles.modalTitle}>🚫 Partner Not Premium</Text>
// // // // //             <Text style={styles.modalMessage}>
// // // // //               This partner does not have premium. Pay to unblock chat or continue with ads.
// // // // //             </Text>

// // // // //             <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
// // // // //               <Text style={styles.payBtnText}>Pay Now Only 9</Text>
// // // // //             </TouchableOpacity>

// // // // //             <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
// // // // //               <Text style={styles.closeBtnText}>Close</Text>
// // // // //             </TouchableOpacity>
// // // // //           </View>
// // // // //         </View>
// // // // //       </Modal>
// // // // //     </View>
// // // // //   );
// // // // // }

// // // // // // ✅ ✅ ✅ Typing Dots Component
// // // // // function TypingDots({ isDark }) {
// // // // //   const dot1 = useRef(new Animated.Value(0)).current;
// // // // //   const dot2 = useRef(new Animated.Value(0)).current;
// // // // //   const dot3 = useRef(new Animated.Value(0)).current;

// // // // //   useEffect(() => {
// // // // //     const animate = (dot, delay) => {
// // // // //       Animated.loop(
// // // // //         Animated.sequence([
// // // // //           Animated.timing(dot, {
// // // // //             toValue: -4,
// // // // //             duration: 300,
// // // // //             useNativeDriver: true,
// // // // //             delay,
// // // // //           }),
// // // // //           Animated.timing(dot, {
// // // // //             toValue: 0,
// // // // //             duration: 300,
// // // // //             useNativeDriver: true,
// // // // //           }),
// // // // //         ])
// // // // //       ).start();
// // // // //     };
// // // // //     animate(dot1, 0);
// // // // //     animate(dot2, 150);
// // // // //     animate(dot3, 300);
// // // // //   }, []);

// // // // //   return (
// // // // //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// // // // //       {[dot1, dot2, dot3].map((dot, index) => (
// // // // //         <Animated.View
// // // // //           key={index}
// // // // //           style={{
// // // // //             width: 6,
// // // // //             height: 6,
// // // // //             borderRadius: 3,
// // // // //             marginHorizontal: 2,
// // // // //             backgroundColor: isDark ? '#fff' : '#333',
// // // // //             transform: [{ translateY: dot }],
// // // // //           }}
// // // // //         />
// // // // //       ))}
// // // // //     </View>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   container: { flex: 1, padding: 12 },
// // // // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // // // //   alignRight: { justifyContent: 'flex-end' },
// // // // //   alignLeft: { justifyContent: 'flex-start' },
// // // // //   bubble: {
// // // // //     maxWidth: '75%',
// // // // //     borderRadius: 18,
// // // // //     paddingVertical: 8,
// // // // //     paddingHorizontal: 14,
// // // // //     elevation: 2,
// // // // //   },
// // // // //   myBubble: {
// // // // //     borderBottomRightRadius: 0,
// // // // //   },
// // // // //   theirBubble: {
// // // // //     borderBottomLeftRadius: 0,
// // // // //   },
// // // // //   seenText: {
// // // // //     fontSize: 10,
// // // // //     marginTop: 4,
// // // // //     color: '#e0e0e0',
// // // // //   },
// // // // //   inputContainer: {
// // // // //     flexDirection: 'row',
// // // // //     alignItems: 'center',
// // // // //     borderRadius: 30,
// // // // //     paddingHorizontal: 14,
// // // // //     paddingVertical: 8,
// // // // //     elevation: 5,
// // // // //     marginTop: 8,
// // // // //   },
// // // // //   input: {
// // // // //     flex: 1,
// // // // //     fontSize: 16,
// // // // //     paddingVertical: 8,
// // // // //   },
// // // // //   sendBtn: {
// // // // //     marginLeft: 10,
// // // // //     backgroundColor: 'green',
// // // // //     paddingVertical: 10,
// // // // //     paddingHorizontal: 20,
// // // // //     borderRadius: 30,
// // // // //   },
// // // // //   modalOverlay: {
// // // // //     flex: 1,
// // // // //     backgroundColor: 'rgba(0,0,0,0.7)',
// // // // //     justifyContent: 'center',
// // // // //     alignItems: 'center',
// // // // //   },
// // // // //   modalContent: {
// // // // //     backgroundColor: '#fff',
// // // // //     padding: 24,
// // // // //     borderRadius: 20,
// // // // //     alignItems: 'center',
// // // // //     width: '80%',
// // // // //   },
// // // // //   modalTitle: {
// // // // //     fontSize: 18,
// // // // //     fontWeight: 'bold',
// // // // //     marginBottom: 12,
// // // // //     color: '#FF6F61',
// // // // //   },
// // // // //   modalMessage: {
// // // // //     fontSize: 14,
// // // // //     color: '#555',
// // // // //     textAlign: 'center',
// // // // //     marginBottom: 24,
// // // // //   },
// // // // //   payBtn: {
// // // // //     backgroundColor: '#FF6F61',
// // // // //     paddingHorizontal: 30,
// // // // //     paddingVertical: 12,
// // // // //     borderRadius: 30,
// // // // //     marginBottom: 12,
// // // // //   },
// // // // //   payBtnText: {
// // // // //     color: '#fff',
// // // // //     fontWeight: '700',
// // // // //     fontSize: 15,
// // // // //   },
// // // // //   closeBtn: {
// // // // //     backgroundColor: '#ddd',
// // // // //     paddingHorizontal: 30,
// // // // //     paddingVertical: 12,
// // // // //     borderRadius: 30,
// // // // //   },
// // // // //   closeBtnText: {
// // // // //     color: '#333',
// // // // //     fontWeight: '700',
// // // // //     fontSize: 15,
// // // // //   },
// // // // // });





































// // // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // // import {
// // // //   View,
// // // //   FlatList,
// // // //   Text,
// // // //   TextInput,
// // // //   TouchableOpacity,
// // // //   StyleSheet,
// // // //   useColorScheme,
// // // //   Animated,
// // // //   Modal,
// // // //   KeyboardAvoidingView,
// // // //   Platform,
// // // // } from 'react-native';
// // // // import LinearGradient from 'react-native-linear-gradient';
// // // // import { ChatContext } from '../component/contexapi';
// // // // import api from '../component/basaxiosapi';

// // // // export default function ChatRoom({ route, navigation }) {
// // // //   const { otherUser } = route.params;
// // // //   const {
// // // //     messages,
// // // //     myUsername,
// // // //     sendMessage,
// // // //     socket,
// // // //     typingUser,
// // // //     onlineUsers,
// // // //   } = useContext(ChatContext);

// // // //   const [input, setInput] = useState('');
// // // //   const [showModal, setShowModal] = useState(false);
// // // //   const flatListRef = useRef();

// // // //   const scheme = useColorScheme();
// // // //   const isDark = scheme === 'dark';

// // // //   let filtered = messages.filter(
// // // //     m =>
// // // //       (m.from === myUsername && m.to === otherUser) ||
// // // //       (m.from === otherUser && m.to === myUsername)
// // // //   );

// // // //   if (typingUser === otherUser) {
// // // //     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
// // // //   }

// // // //   useEffect(() => {
// // // //     const checkPartnerPremium = async () => {
// // // //       try {
// // // //         const dta = await (await api.post('/getuser', { username: otherUser })).data;
// // // //         const premium = dta.userdasta.isPremium;
// // // //         const premiumExpiry = dta.userdasta.premiumExpiry;

// // // //         let isPartnerPremium = false;

// // // //         if (premium === true) {
// // // //           isPartnerPremium = true;
// // // //         } else if (premiumExpiry) {
// // // //           const expiry = new Date(premiumExpiry);
// // // //           const today = new Date();
// // // //           if (expiry > today) isPartnerPremium = true;
// // // //         }

// // // //         if (!isPartnerPremium) {
// // // //           setShowModal(true);
// // // //         }
// // // //       } catch (error) {
// // // //         console.log('Check Partner Premium Error:', error);
// // // //       }
// // // //     };

// // // //     checkPartnerPremium();
// // // //   }, [otherUser]);

// // // //   useEffect(() => {
// // // //     flatListRef.current?.scrollToEnd({ animated: true });
// // // //   }, [filtered]);

// // // //   useEffect(() => {
// // // //     const unseen = filtered.filter(
// // // //       m => m.from === otherUser && !m.seen && m.id !== 'typing'
// // // //     );
// // // //     if (unseen.length) {
// // // //       const ids = unseen.map(m => m.id);
// // // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // // //     }
// // // //   }, [filtered]);

// // // //   const handleSend = () => {
// // // //     if (input.trim()) {
// // // //       sendMessage(otherUser, input.trim());
// // // //       setInput('');
// // // //     }
// // // //   };

// // // //   const handleTyping = text => {
// // // //     setInput(text);
// // // //     if (text.trim()) {
// // // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // // //     }
// // // //   };

// // // //   const handlePay = () => {
// // // //     setShowModal(false);
// // // //     navigation.navigate('partner', { partner: otherUser, username: myUsername });
// // // //   };

// // // //   const handleClose = () => {
// // // //     setShowModal(false);
// // // //   };

// // // //   return (
// // // //     <KeyboardAvoidingView
// // // //       style={styles.container}
// // // //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// // // //       keyboardVerticalOffset={80}
// // // //     >
// // // //       <FlatList
// // // //         ref={flatListRef}
// // // //         data={filtered}
// // // //         keyExtractor={item => item.id}
// // // //         renderItem={({ item }) => {
// // // //           const isMine = item.from === myUsername;
// // // //           const isTypingBubble = item.id === 'typing';

// // // //           return (
// // // //             <View
// // // //               style={[
// // // //                 styles.bubbleWrapper,
// // // //                 isMine ? styles.alignRight : styles.alignLeft,
// // // //               ]}
// // // //             >
// // // //               <LinearGradient
// // // //                 colors={
// // // //                   isMine
// // // //                     ? ['#4caf50', '#4caf50']
// // // //                     : isDark
// // // //                     ? ['#333', '#222']
// // // //                     : ['#ffffff', '#f1f1f1']
// // // //                 }
// // // //                 style={[
// // // //                   styles.bubble,
// // // //                   isMine ? styles.myBubble : styles.theirBubble,
// // // //                 ]}
// // // //               >
// // // //                 {isTypingBubble ? (
// // // //                   <TypingDots isDark={isDark} />
// // // //                 ) : (
// // // //                   <>
// // // //                     <Text
// // // //                       style={{
// // // //                         color: isMine ? '#fff' : isDark ? '#fff' : '#333',
// // // //                       }}
// // // //                     >
// // // //                       {item.message}
// // // //                     </Text>
// // // //                     {isMine && (
// // // //                       <Text style={styles.seenText}>
// // // //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // // //                       </Text>
// // // //                     )}
// // // //                   </>
// // // //                 )}
// // // //               </LinearGradient>
// // // //             </View>
// // // //           );
// // // //         }}
// // // //         contentContainerStyle={{ paddingBottom: 70 }}
// // // //       />

// // // //       <View
// // // //         style={[
// // // //           styles.inputContainer,
// // // //           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
// // // //         ]}
// // // //       >
// // // //         <TextInput
// // // //           value={input}
// // // //           onChangeText={handleTyping}
// // // //           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
// // // //           placeholder="Type something..."
// // // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // // //           multiline
// // // //         />
// // // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // // //         </TouchableOpacity>
// // // //       </View>

// // // //       {/* ✅ Modal */}
// // // //       <Modal transparent animationType="fade" visible={showModal}>
// // // //         <View style={styles.modalOverlay}>
// // // //           <View style={styles.modalContent}>
// // // //             <Text style={styles.modalTitle}>🚫 Partner Not Premium</Text>
// // // //             <Text style={styles.modalMessage}>
// // // //               This partner does not have premium. Pay to unblock chat or continue with ads.
// // // //             </Text>

// // // //             <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
// // // //               <Text style={styles.payBtnText}>Pay Now Only 9</Text>
// // // //             </TouchableOpacity>

// // // //             <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
// // // //               <Text style={styles.closeBtnText}>Close</Text>
// // // //             </TouchableOpacity>
// // // //           </View>
// // // //         </View>
// // // //       </Modal>
// // // //     </KeyboardAvoidingView>
// // // //   );
// // // // }

// // // // function TypingDots({ isDark }) {
// // // //   const dot1 = useRef(new Animated.Value(0)).current;
// // // //   const dot2 = useRef(new Animated.Value(0)).current;
// // // //   const dot3 = useRef(new Animated.Value(0)).current;

// // // //   useEffect(() => {
// // // //     const animate = (dot, delay) => {
// // // //       Animated.loop(
// // // //         Animated.sequence([
// // // //           Animated.timing(dot, {
// // // //             toValue: -4,
// // // //             duration: 300,
// // // //             useNativeDriver: true,
// // // //             delay,
// // // //           }),
// // // //           Animated.timing(dot, {
// // // //             toValue: 0,
// // // //             duration: 300,
// // // //             useNativeDriver: true,
// // // //           }),
// // // //         ])
// // // //       ).start();
// // // //     };
// // // //     animate(dot1, 0);
// // // //     animate(dot2, 150);
// // // //     animate(dot3, 300);
// // // //   }, []);

// // // //   return (
// // // //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// // // //       {[dot1, dot2, dot3].map((dot, index) => (
// // // //         <Animated.View
// // // //           key={index}
// // // //           style={{
// // // //             width: 6,
// // // //             height: 6,
// // // //             borderRadius: 3,
// // // //             marginHorizontal: 2,
// // // //             backgroundColor: isDark ? '#fff' : '#333',
// // // //             transform: [{ translateY: dot }],
// // // //           }}
// // // //         />
// // // //       ))}
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1, backgroundColor: '#0d0d0d' },
// // // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // // //   alignRight: { justifyContent: 'flex-end' },
// // // //   alignLeft: { justifyContent: 'flex-start' },
// // // //   bubble: {
// // // //     maxWidth: '75%',
// // // //     borderRadius: 18,
// // // //     paddingVertical: 8,
// // // //     paddingHorizontal: 14,
// // // //   },
// // // //   myBubble: {
// // // //     borderBottomRightRadius: 0,
// // // //   },
// // // //   theirBubble: {
// // // //     borderBottomLeftRadius: 0,
// // // //   },
// // // //   seenText: {
// // // //     fontSize: 10,
// // // //     marginTop: 4,
// // // //     color: '#e0e0e0',
// // // //   },
// // // //   inputContainer: {
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     borderRadius: 30,
// // // //     paddingHorizontal: 14,
// // // //     paddingVertical: 8,
// // // //     elevation: 5,
// // // //     margin: 8,
// // // //   },
// // // //   input: {
// // // //     flex: 1,
// // // //     fontSize: 16,
// // // //     paddingVertical: 8,
// // // //     maxHeight: 100,
// // // //   },
// // // //   sendBtn: {
// // // //     marginLeft: 10,
// // // //     backgroundColor: 'green',
// // // //     paddingVertical: 10,
// // // //     paddingHorizontal: 20,
// // // //     borderRadius: 30,
// // // //   },
// // // //   modalOverlay: {
// // // //     flex: 1,
// // // //     backgroundColor: 'rgba(0,0,0,0.7)',
// // // //     justifyContent: 'center',
// // // //     alignItems: 'center',
// // // //   },
// // // //   modalContent: {
// // // //     backgroundColor: '#fff',
// // // //     padding: 24,
// // // //     borderRadius: 20,
// // // //     alignItems: 'center',
// // // //     width: '80%',
// // // //   },
// // // //   modalTitle: {
// // // //     fontSize: 18,
// // // //     fontWeight: 'bold',
// // // //     marginBottom: 12,
// // // //     color: '#FF6F61',
// // // //   },
// // // //   modalMessage: {
// // // //     fontSize: 14,
// // // //     color: '#555',
// // // //     textAlign: 'center',
// // // //     marginBottom: 24,
// // // //   },
// // // //   payBtn: {
// // // //     backgroundColor: '#FF6F61',
// // // //     paddingHorizontal: 30,
// // // //     paddingVertical: 12,
// // // //     borderRadius: 30,
// // // //     marginBottom: 12,
// // // //   },
// // // //   payBtnText: {
// // // //     color: '#fff',
// // // //     fontWeight: '700',
// // // //     fontSize: 15,
// // // //   },
// // // //   closeBtn: {
// // // //     backgroundColor: '#ddd',
// // // //     paddingHorizontal: 30,
// // // //     paddingVertical: 12,
// // // //     borderRadius: 30,
// // // //   },
// // // //   closeBtnText: {
// // // //     color: '#333',
// // // //     fontWeight: '700',
// // // //     fontSize: 15,
// // // //   },
// // // // });




// // // import React, { useContext, useState, useRef, useEffect } from 'react';
// // // import {
// // //   View,
// // //   FlatList,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   useColorScheme,
// // //   Animated,
// // //   Modal,
// // //   KeyboardAvoidingView,
// // //   Platform,
// // // } from 'react-native';
// // // import LinearGradient from 'react-native-linear-gradient';
// // // import EmojiSelector from 'react-native-emoji-selector';
// // // import { ChatContext } from '../component/contexapi';
// // // import api from '../component/basaxiosapi';

// // // export default function ChatRoom({ route, navigation }) {
// // //   const { otherUser } = route.params;
// // //   const {
// // //     messages,
// // //     myUsername,
// // //     sendMessage,
// // //     socket,
// // //     typingUser,
// // //     onlineUsers,
// // //   } = useContext(ChatContext);

// // //   const [input, setInput] = useState('');
// // //   const [showModal, setShowModal] = useState(false);
// // //   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
// // //   const flatListRef = useRef();

// // //   const scheme = useColorScheme();
// // //   const isDark = scheme === 'dark';

// // //   let filtered = messages.filter(
// // //     m =>
// // //       (m.from === myUsername && m.to === otherUser) ||
// // //       (m.from === otherUser && m.to === myUsername)
// // //   );

// // //   if (typingUser === otherUser) {
// // //     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
// // //   }

// // //   useEffect(() => {
// // //     const checkPartnerPremium = async () => {
// // //       try {
// // //         const dta = await (await api.post('/getuser', { username: otherUser })).data;
// // //         const premium = dta.userdasta.isPremium;
// // //         const premiumExpiry = dta.userdasta.premiumExpiry;

// // //         let isPartnerPremium = false;

// // //         if (premium === true) {
// // //           isPartnerPremium = true;
// // //         } else if (premiumExpiry) {
// // //           const expiry = new Date(premiumExpiry);
// // //           const today = new Date();
// // //           if (expiry > today) isPartnerPremium = true;
// // //         }

// // //         if (!isPartnerPremium) {
// // //           setShowModal(true);
// // //         }
// // //       } catch (error) {
// // //         console.log('Check Partner Premium Error:', error);
// // //       }
// // //     };

// // //     checkPartnerPremium();
// // //   }, [otherUser]);

// // //   useEffect(() => {
// // //     flatListRef.current?.scrollToEnd({ animated: true });
// // //   }, [filtered]);

// // //   useEffect(() => {
// // //     const unseen = filtered.filter(
// // //       m => m.from === otherUser && !m.seen && m.id !== 'typing'
// // //     );
// // //     if (unseen.length) {
// // //       const ids = unseen.map(m => m.id);
// // //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// // //     }
// // //   }, [filtered]);

// // //   const handleSend = () => {
// // //     if (input.trim()) {
// // //       sendMessage(otherUser, input.trim());
// // //       setInput('');
// // //     }
// // //   };

// // //   const handleTyping = text => {
// // //     setInput(text);
// // //     if (text.trim()) {
// // //       socket.emit('typing', { from: myUsername, to: otherUser });
// // //     }
// // //   };

// // //   const handlePay = () => {
// // //     setShowModal(false);
// // //     navigation.navigate('partner', { partner: otherUser, username: myUsername });
// // //   };

// // //   const handleClose = () => {
// // //     setShowModal(false);
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView
// // //       style={styles.container}
// // //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// // //       keyboardVerticalOffset={80}
// // //     >
// // //       <FlatList
// // //         ref={flatListRef}
// // //         data={filtered}
// // //         keyExtractor={item => item.id}
// // //         renderItem={({ item }) => {
// // //           const isMine = item.from === myUsername;
// // //           const isTypingBubble = item.id === 'typing';

// // //           return (
// // //             <View
// // //               style={[
// // //                 styles.bubbleWrapper,
// // //                 isMine ? styles.alignRight : styles.alignLeft,
// // //               ]}
// // //             >
// // //               <LinearGradient
// // //                 colors={
// // //                   isMine
// // //                     ? ['#4caf50', '#4caf50']
// // //                     : isDark
// // //                     ? ['#333', '#222']
// // //                     : ['#ffffff', '#f1f1f1']
// // //                 }
// // //                 style={[
// // //                   styles.bubble,
// // //                   isMine ? styles.myBubble : styles.theirBubble,
// // //                 ]}
// // //               >
// // //                 {isTypingBubble ? (
// // //                   <TypingDots isDark={isDark} />
// // //                 ) : (
// // //                   <>
// // //                     <Text
// // //                       style={{
// // //                         color: isMine ? '#fff' : isDark ? '#fff' : '#333',
// // //                       }}
// // //                     >
// // //                       {item.message}
// // //                     </Text>
// // //                     {isMine && (
// // //                       <Text style={styles.seenText}>
// // //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// // //                       </Text>
// // //                     )}
// // //                   </>
// // //                 )}
// // //               </LinearGradient>
// // //             </View>
// // //           );
// // //         }}
// // //         contentContainerStyle={{ paddingBottom: 120 }}
// // //       />

// // //       {showEmojiPicker && (
// // //         <View style={{ height: 300 }}>
// // //           <EmojiSelector
// // //             onEmojiSelected={emoji => setInput(input + emoji)}
// // //             showSearchBar={true}
// // //             showTabs={true}
// // //             showHistory={true}
// // //             // ✅ Category को string से set करो, Categories class की जरूरत नहीं
// // //             category="all"
// // //           />
// // //         </View>
// // //       )}

// // //       <View
// // //         style={[
// // //           styles.inputContainer,
// // //           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
// // //         ]}
// // //       >
// // //         <TouchableOpacity
// // //           onPress={() => setShowEmojiPicker(!showEmojiPicker)}
// // //           style={styles.emojiBtn}
// // //         >
// // //           <Text style={{ fontSize: 24 }}>😊</Text>
// // //         </TouchableOpacity>

// // //         <TextInput
// // //           value={input}
// // //           onChangeText={handleTyping}
// // //           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
// // //           placeholder="Type something..."
// // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // //           multiline
// // //         />
// // //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// // //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       <Modal transparent animationType="fade" visible={showModal}>
// // //         <View style={styles.modalOverlay}>
// // //           <View style={styles.modalContent}>
// // //             <Text style={styles.modalTitle}>🚫 Partner Not Premium</Text>
// // //             <Text style={styles.modalMessage}>
// // //               This partner does not have premium. Pay to unblock chat or continue with ads.
// // //             </Text>

// // //             <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
// // //               <Text style={styles.payBtnText}>Pay Now Only 9</Text>
// // //             </TouchableOpacity>

// // //             <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
// // //               <Text style={styles.closeBtnText}>Close</Text>
// // //             </TouchableOpacity>
// // //           </View>
// // //         </View>
// // //       </Modal>
// // //     </KeyboardAvoidingView>
// // //   );
// // // }

// // // function TypingDots({ isDark }) {
// // //   const dot1 = useRef(new Animated.Value(0)).current;
// // //   const dot2 = useRef(new Animated.Value(0)).current;
// // //   const dot3 = useRef(new Animated.Value(0)).current;

// // //   useEffect(() => {
// // //     const animate = (dot, delay) => {
// // //       Animated.loop(
// // //         Animated.sequence([
// // //           Animated.timing(dot, {
// // //             toValue: -4,
// // //             duration: 300,
// // //             useNativeDriver: true,
// // //             delay,
// // //           }),
// // //           Animated.timing(dot, {
// // //             toValue: 0,
// // //             duration: 300,
// // //             useNativeDriver: true,
// // //           }),
// // //         ])
// // //       ).start();
// // //     };
// // //     animate(dot1, 0);
// // //     animate(dot2, 150);
// // //     animate(dot3, 300);
// // //   }, []);

// // //   return (
// // //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// // //       {[dot1, dot2, dot3].map((dot, index) => (
// // //         <Animated.View
// // //           key={index}
// // //           style={{
// // //             width: 6,
// // //             height: 6,
// // //             borderRadius: 3,
// // //             marginHorizontal: 2,
// // //             backgroundColor: isDark ? '#fff' : '#333',
// // //             transform: [{ translateY: dot }],
// // //           }}
// // //         />
// // //       ))}
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, backgroundColor: '#0d0d0d' },
// // //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// // //   alignRight: { justifyContent: 'flex-end' },
// // //   alignLeft: { justifyContent: 'flex-start' },
// // //   bubble: {
// // //     maxWidth: '75%',
// // //     borderRadius: 18,
// // //     paddingVertical: 8,
// // //     paddingHorizontal: 14,
// // //   },
// // //   myBubble: {
// // //     borderBottomRightRadius: 0,
// // //   },
// // //   theirBubble: {
// // //     borderBottomLeftRadius: 0,
// // //   },
// // //   seenText: {
// // //     fontSize: 10,
// // //     marginTop: 4,
// // //     color: '#e0e0e0',
// // //   },
// // //   inputContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     borderRadius: 30,
// // //     paddingHorizontal: 10,
// // //     paddingVertical: 8,
// // //     elevation: 5,
// // //     margin: 8,
// // //   },
// // //   emojiBtn: {
// // //     marginRight: 8,
// // //   },
// // //   input: {
// // //     flex: 1,
// // //     fontSize: 16,
// // //     paddingVertical: 8,
// // //     maxHeight: 100,
// // //   },
// // //   sendBtn: {
// // //     marginLeft: 10,
// // //     backgroundColor: 'green',
// // //     paddingVertical: 10,
// // //     paddingHorizontal: 20,
// // //     borderRadius: 30,
// // //   },
// // //   modalOverlay: {
// // //     flex: 1,
// // //     backgroundColor: 'rgba(0,0,0,0.7)',
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //   },
// // //   modalContent: {
// // //     backgroundColor: '#fff',
// // //     padding: 24,
// // //     borderRadius: 20,
// // //     alignItems: 'center',
// // //     width: '80%',
// // //   },
// // //   modalTitle: {
// // //     fontSize: 18,
// // //     fontWeight: 'bold',
// // //     marginBottom: 12,
// // //     color: '#FF6F61',
// // //   },
// // //   modalMessage: {
// // //     fontSize: 14,
// // //     color: '#555',
// // //     textAlign: 'center',
// // //     marginBottom: 24,
// // //   },
// // //   payBtn: {
// // //     backgroundColor: '#FF6F61',
// // //     paddingHorizontal: 30,
// // //     paddingVertical: 12,
// // //     borderRadius: 30,
// // //     marginBottom: 12,
// // //   },
// // //   payBtnText: {
// // //     color: '#fff',
// // //     fontWeight: '700',
// // //     fontSize: 15,
// // //   },
// // //   closeBtn: {
// // //     backgroundColor: '#ddd',
// // //     paddingHorizontal: 30,
// // //     paddingVertical: 12,
// // //     borderRadius: 30,
// // //   },
// // //   closeBtnText: {
// // //     color: '#333',
// // //     fontWeight: '700',
// // //     fontSize: 15,
// // //   },
// // // });




























// // import React, { useContext, useState, useRef, useEffect } from 'react';
// // import {
// //   View,
// //   FlatList,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   StyleSheet,
// //   useColorScheme,
// //   Animated,
// //   Modal,
// //   KeyboardAvoidingView,
// //   Platform,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import EmojiInput from 'react-native-emoji-input'; // ✅ नया पैकेज

// // import { ChatContext } from '../component/contexapi';
// // import api from '../component/basaxiosapi';

// // export default function ChatRoom({ route, navigation }) {
// //   const { otherUser } = route.params;
// //   const {
// //     messages,
// //     myUsername,
// //     sendMessage,
// //     socket,
// //     typingUser,
// //     onlineUsers,
// //   } = useContext(ChatContext);

// //   const [input, setInput] = useState('');
// //   const [showModal, setShowModal] = useState(false);
// //   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
// //   const flatListRef = useRef();

// //   const scheme = useColorScheme();
// //   const isDark = scheme === 'dark';

// //   let filtered = messages.filter(
// //     m =>
// //       (m.from === myUsername && m.to === otherUser) ||
// //       (m.from === otherUser && m.to === myUsername)
// //   );

// //   if (typingUser === otherUser) {
// //     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
// //   }

// //   useEffect(() => {
// //     const checkPartnerPremium = async () => {
// //       try {
// //         const dta = await (await api.post('/getuser', { username: otherUser })).data;
// //         const premium = dta.userdasta.isPremium;
// //         const premiumExpiry = dta.userdasta.premiumExpiry;

// //         let isPartnerPremium = false;

// //         if (premium === true) {
// //           isPartnerPremium = true;
// //         } else if (premiumExpiry) {
// //           const expiry = new Date(premiumExpiry);
// //           const today = new Date();
// //           if (expiry > today) isPartnerPremium = true;
// //         }

// //         if (!isPartnerPremium) {
// //           setShowModal(true);
// //         }
// //       } catch (error) {
// //         console.log('Check Partner Premium Error:', error);
// //       }
// //     };

// //     checkPartnerPremium();
// //   }, [otherUser]);

// //   useEffect(() => {
// //     flatListRef.current?.scrollToEnd({ animated: true });
// //   }, [filtered]);

// //   useEffect(() => {
// //     const unseen = filtered.filter(
// //       m => m.from === otherUser && !m.seen && m.id !== 'typing'
// //     );
// //     if (unseen.length) {
// //       const ids = unseen.map(m => m.id);
// //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// //     }
// //   }, [filtered]);

// //   const handleSend = () => {
// //     if (input.trim()) {
// //       sendMessage(otherUser, input.trim());
// //       setInput('');
// //     }
// //   };

// //   const handleTyping = text => {
// //     setInput(text);
// //     if (text.trim()) {
// //       socket.emit('typing', { from: myUsername, to: otherUser });
// //     }
// //   };

// //   const handlePay = () => {
// //     setShowModal(false);
// //     navigation.navigate('partner', { partner: otherUser, username: myUsername });
// //   };

// //   const handleClose = () => {
// //     setShowModal(false);
// //   };

// //   return (
// //     <KeyboardAvoidingView
// //       style={styles.container}
// //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       keyboardVerticalOffset={80}
// //     >
// //       <FlatList
// //         ref={flatListRef}
// //         data={filtered}
// //         keyExtractor={item => item.id}
// //         renderItem={({ item }) => {
// //           const isMine = item.from === myUsername;
// //           const isTypingBubble = item.id === 'typing';

// //           return (
// //             <View
// //               style={[
// //                 styles.bubbleWrapper,
// //                 isMine ? styles.alignRight : styles.alignLeft,
// //               ]}
// //             >
// //               <LinearGradient
// //                 colors={
// //                   isMine
// //                     ? ['#4caf50', '#4caf50']
// //                     : isDark
// //                     ? ['#333', '#222']
// //                     : ['#ffffff', '#f1f1f1']
// //                 }
// //                 style={[
// //                   styles.bubble,
// //                   isMine ? styles.myBubble : styles.theirBubble,
// //                 ]}
// //               >
// //                 {isTypingBubble ? (
// //                   <TypingDots isDark={isDark} />
// //                 ) : (
// //                   <>
// //                     <Text
// //                       style={{
// //                         color: isMine ? '#fff' : isDark ? '#fff' : '#333',
// //                       }}
// //                     >
// //                       {item.message}
// //                     </Text>
// //                     {isMine && (
// //                       <Text style={styles.seenText}>
// //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// //                       </Text>
// //                     )}
// //                   </>
// //                 )}
// //               </LinearGradient>
// //             </View>
// //           );
// //         }}
// //         contentContainerStyle={{ paddingBottom: 120 }}
// //       />

// //       {showEmojiPicker && (
// //         <View style={{ height: 300 }}>
// //           <EmojiInput
// //             onEmojiSelected={emoji => setInput(prev => prev + emoji.emoji)}
// //             enableSearch
// //             emojiFontSize={28}
// //             numColumns={8}
// //           />
// //         </View>
// //       )}

// //       <View
// //         style={[
// //           styles.inputContainer,
// //           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
// //         ]}
// //       >
// //         <TouchableOpacity
// //           onPress={() => setShowEmojiPicker(!showEmojiPicker)}
// //           style={styles.emojiBtn}
// //         >
// //           <Text style={{ fontSize: 24 }}>😊</Text>
// //         </TouchableOpacity>

// //         <TextInput
// //           value={input}
// //           onChangeText={handleTyping}
// //           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
// //           placeholder="Type something..."
// //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// //           multiline
// //         />
// //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// //         </TouchableOpacity>
// //       </View>

// //       <Modal transparent animationType="fade" visible={showModal}>
// //         <View style={styles.modalOverlay}>
// //           <View style={styles.modalContent}>
// //             <Text style={styles.modalTitle}>🚫 Partner Not Premium</Text>
// //             <Text style={styles.modalMessage}>
// //               This partner does not have premium. Pay to unblock chat or continue with ads.
// //             </Text>

// //             <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
// //               <Text style={styles.payBtnText}>Pay Now Only 9</Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
// //               <Text style={styles.closeBtnText}>Close</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </Modal>
// //     </KeyboardAvoidingView>
// //   );
// // }

// // function TypingDots({ isDark }) {
// //   const dot1 = useRef(new Animated.Value(0)).current;
// //   const dot2 = useRef(new Animated.Value(0)).current;
// //   const dot3 = useRef(new Animated.Value(0)).current;

// //   useEffect(() => {
// //     const animate = (dot, delay) => {
// //       Animated.loop(
// //         Animated.sequence([
// //           Animated.timing(dot, {
// //             toValue: -4,
// //             duration: 300,
// //             useNativeDriver: true,
// //             delay,
// //           }),
// //           Animated.timing(dot, {
// //             toValue: 0,
// //             duration: 300,
// //             useNativeDriver: true,
// //           }),
// //         ])
// //       ).start();
// //     };
// //     animate(dot1, 0);
// //     animate(dot2, 150);
// //     animate(dot3, 300);
// //   }, []);

// //   return (
// //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// //       {[dot1, dot2, dot3].map((dot, index) => (
// //         <Animated.View
// //           key={index}
// //           style={{
// //             width: 6,
// //             height: 6,
// //             borderRadius: 3,
// //             marginHorizontal: 2,
// //             backgroundColor: isDark ? '#fff' : '#333',
// //             transform: [{ translateY: dot }],
// //           }}
// //         />
// //       ))}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#0d0d0d' },
// //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// //   alignRight: { justifyContent: 'flex-end' },
// //   alignLeft: { justifyContent: 'flex-start' },
// //   bubble: {
// //     maxWidth: '75%',
// //     borderRadius: 18,
// //     paddingVertical: 8,
// //     paddingHorizontal: 14,
// //   },
// //   myBubble: {
// //     borderBottomRightRadius: 0,
// //   },
// //   theirBubble: {
// //     borderBottomLeftRadius: 0,
// //   },
// //   seenText: {
// //     fontSize: 10,
// //     marginTop: 4,
// //     color: '#e0e0e0',
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     borderRadius: 30,
// //     paddingHorizontal: 10,
// //     paddingVertical: 8,
// //     elevation: 5,
// //     margin: 8,
// //   },
// //   emojiBtn: {
// //     marginRight: 8,
// //   },
// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     paddingVertical: 8,
// //     maxHeight: 100,
// //   },
// //   sendBtn: {
// //     marginLeft: 10,
// //     backgroundColor: 'green',
// //     paddingVertical: 10,
// //     paddingHorizontal: 20,
// //     borderRadius: 30,
// //   },
// //   modalOverlay: {
// //     flex: 1,
// //     backgroundColor: 'rgba(0,0,0,0.7)',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   modalContent: {
// //     backgroundColor: '#fff',
// //     padding: 24,
// //     borderRadius: 20,
// //     alignItems: 'center',
// //     width: '80%',
// //   },
// //   modalTitle: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     marginBottom: 12,
// //     color: '#FF6F61',
// //   },
// //   modalMessage: {
// //     fontSize: 14,
// //     color: '#555',
// //     textAlign: 'center',
// //     marginBottom: 24,
// //   },
// //   payBtn: {
// //     backgroundColor: '#FF6F61',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //     marginBottom: 12,
// //   },
// //   payBtnText: {
// //     color: '#fff',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// //   closeBtn: {
// //     backgroundColor: '#ddd',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //   },
// //   closeBtnText: {
// //     color: '#333',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// // });














// // current scrren





// // import React, { useContext, useState, useRef, useEffect } from 'react';
// // import {
// //   View,
// //   FlatList,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   StyleSheet,
// //   useColorScheme,
// //   Animated,
// //   Modal,
// //   KeyboardAvoidingView,
// //   Platform,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';

// // import { ChatContext } from '../component/contexapi';
// // import api from '../component/basaxiosapi';

// // export default function ChatRoom({ route, navigation }) {
// //   const { otherUser } = route.params;
// //   const {
// //     messages,
// //     myUsername,
// //     sendMessage,
// //     socket,
// //     typingUser,
// //     onlineUsers,
// //   } = useContext(ChatContext);

// //   const [input, setInput] = useState('');
// //   const [showModal, setShowModal] = useState(false);
// //   const flatListRef = useRef();

// //   const scheme = useColorScheme();
// //   const isDark = scheme === 'dark';

// //   let filtered = messages.filter(
// //     m =>
// //       (m.from === myUsername && m.to === otherUser) ||
// //       (m.from === otherUser && m.to === myUsername)
// //   );

// //   if (typingUser === otherUser) {
// //     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
// //   }

// //   useEffect(() => {
// //     const checkPartnerPremium = async () => {
// //       try {
// //         const dta = await (await api.post('/getuser', { username: otherUser })).data;
// //         const premium = dta.userdasta.isPremium;
// //         const premiumExpiry = dta.userdasta.premiumExpiry;

// //         let isPartnerPremium = false;

// //         if (premium === true) {
// //           isPartnerPremium = true;
// //         } else if (premiumExpiry) {
// //           const expiry = new Date(premiumExpiry);
// //           const today = new Date();
// //           if (expiry > today) isPartnerPremium = true;
// //         }

// //         if (!isPartnerPremium) {
// //           setShowModal(true);
// //         }
// //       } catch (error) {
// //         console.log('Check Partner Premium Error:', error);
// //       }
// //     };

// //     checkPartnerPremium();
// //   }, [otherUser]);

// //   useEffect(() => {
// //     flatListRef.current?.scrollToEnd({ animated: true });
// //   }, [filtered]);

// //   useEffect(() => {
// //     const unseen = filtered.filter(
// //       m => m.from === otherUser && !m.seen && m.id !== 'typing'
// //     );
// //     if (unseen.length) {
// //       const ids = unseen.map(m => m.id);
// //       socket.emit('seen', { from: myUsername, to: otherUser, ids });
// //     }
// //   }, [filtered]);

// //   const handleSend = () => {
// //     if (input.trim()) {
// //       sendMessage(otherUser, input.trim());
// //       setInput('');
// //     }
// //   };

// //   const handleTyping = text => {
// //     setInput(text);
// //     if (text.trim()) {
// //       socket.emit('typing', { from: myUsername, to: otherUser });
// //     }
// //   };

// //   const handlePay = () => {
// //     setShowModal(false);
// //     navigation.navigate('partner', { partner: otherUser, username: myUsername });
// //   };

// //   const handleClose = () => {
// //     setShowModal(false);
// //   };

// //   return (
// //     <KeyboardAvoidingView
// //       style={styles.container}
// //       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
// //       keyboardVerticalOffset={80}
// //     >
// //       <FlatList
// //         ref={flatListRef}
// //         data={filtered}
// //         keyExtractor={item => item.id}
// //         renderItem={({ item }) => {
// //           const isMine = item.from === myUsername;
// //           const isTypingBubble = item.id === 'typing';

// //           return (
// //             <View
// //               style={[
// //                 styles.bubbleWrapper,
// //                 isMine ? styles.alignRight : styles.alignLeft,
// //               ]}
// //             >
// //               <LinearGradient
// //                 colors={
// //                   isMine
// //                     ? ['#4caf50', '#4caf50']
// //                     : isDark
// //                     ? ['#333', '#222']
// //                     : ['#ffffff', '#f1f1f1']
// //                 }
// //                 style={[
// //                   styles.bubble,
// //                   isMine ? styles.myBubble : styles.theirBubble,
// //                 ]}
// //               >
// //                 {isTypingBubble ? (
// //                   <TypingDots isDark={isDark} />
// //                 ) : (
// //                   <>
// //                     <Text
// //                       style={{
// //                         color: isMine ? '#fff' : isDark ? '#fff' : '#333',
// //                       }}
// //                     >
// //                       {item.message}
// //                     </Text>
// //                     {isMine && (
// //                       <Text style={styles.seenText}>
// //                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
// //                       </Text>
// //                     )}
// //                   </>
// //                 )}
// //               </LinearGradient>
// //             </View>
// //           );
// //         }}
// //         contentContainerStyle={{ paddingBottom: 120 }}
// //       />

// //       <View
// //         style={[
// //           styles.inputContainer,
// //           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
// //         ]}
// //       >
// //         <TextInput
// //           value={input}
// //           onChangeText={handleTyping}
// //           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
// //           placeholder="Type something..."
// //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// //           multiline
// //         />
// //         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
// //           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
// //         </TouchableOpacity>
// //       </View>

// //       <Modal transparent animationType="fade" visible={showModal}>
// //         <View style={styles.modalOverlay}>
// //           <View style={styles.modalContent}>
// //             <Text style={styles.modalTitle}>🚫 Partner Not Premium</Text>
// //             <Text style={styles.modalMessage}>
// //               This partner does not have premium. Pay to unblock chat or continue with ads.
// //             </Text>

// //             <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
// //               <Text style={styles.payBtnText}>Pay Now Only 9</Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
// //               <Text style={styles.closeBtnText}>Close</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </Modal>
// //     </KeyboardAvoidingView>
// //   );
// // }

// // function TypingDots({ isDark }) {
// //   const dot1 = useRef(new Animated.Value(0)).current;
// //   const dot2 = useRef(new Animated.Value(0)).current;
// //   const dot3 = useRef(new Animated.Value(0)).current;

// //   useEffect(() => {
// //     const animate = (dot, delay) => {
// //       Animated.loop(
// //         Animated.sequence([
// //           Animated.timing(dot, {
// //             toValue: -4,
// //             duration: 300,
// //             useNativeDriver: true,
// //             delay,
// //           }),
// //           Animated.timing(dot, {
// //             toValue: 0,
// //             duration: 300,
// //             useNativeDriver: true,
// //           }),
// //         ])
// //       ).start();
// //     };
// //     animate(dot1, 0);
// //     animate(dot2, 150);
// //     animate(dot3, 300);
// //   }, []);

// //   return (
// //     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
// //       {[dot1, dot2, dot3].map((dot, index) => (
// //         <Animated.View
// //           key={index}
// //           style={{
// //             width: 6,
// //             height: 6,
// //             borderRadius: 3,
// //             marginHorizontal: 2,
// //             backgroundColor: isDark ? '#fff' : '#333',
// //             transform: [{ translateY: dot }],
// //           }}
// //         />
// //       ))}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#0d0d0d' },
// //   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
// //   alignRight: { justifyContent: 'flex-end' },
// //   alignLeft: { justifyContent: 'flex-start' },
// //   bubble: {
// //     maxWidth: '75%',
// //     borderRadius: 18,
// //     paddingVertical: 8,
// //     paddingHorizontal: 14,
// //   },
// //   myBubble: {
// //     borderBottomRightRadius: 0,
// //   },
// //   theirBubble: {
// //     borderBottomLeftRadius: 0,
// //   },
// //   seenText: {
// //     fontSize: 10,
// //     marginTop: 4,
// //     color: '#e0e0e0',
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     borderRadius: 30,
// //     paddingHorizontal: 10,
// //     paddingVertical: 8,
// //     elevation: 5,
// //     margin: 8,
// //   },
// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     paddingVertical: 8,
// //     maxHeight: 100,
// //   },
// //   sendBtn: {
// //     marginLeft: 10,
// //     backgroundColor: 'green',
// //     paddingVertical: 10,
// //     paddingHorizontal: 20,
// //     borderRadius: 30,
// //   },
// //   modalOverlay: {
// //     flex: 1,
// //     backgroundColor: 'rgba(0,0,0,0.7)',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   modalContent: {
// //     backgroundColor: '#fff',
// //     padding: 24,
// //     borderRadius: 20,
// //     alignItems: 'center',
// //     width: '80%',
// //   },
// //   modalTitle: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     marginBottom: 12,
// //     color: '#FF6F61',
// //   },
// //   modalMessage: {
// //     fontSize: 14,
// //     color: '#555',
// //     textAlign: 'center',
// //     marginBottom: 24,
// //   },
// //   payBtn: {
// //     backgroundColor: '#FF6F61',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //     marginBottom: 12,
// //   },
// //   payBtnText: {
// //     color: '#fff',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// //   closeBtn: {
// //     backgroundColor: '#ddd',
// //     paddingHorizontal: 30,
// //     paddingVertical: 12,
// //     borderRadius: 30,
// //   },
// //   closeBtnText: {
// //     color: '#333',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// // });










// // today codeing

// import React, { useContext, useState, useRef, useEffect } from 'react';
// import {
//   View,
//   FlatList,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   useColorScheme,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   Image,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { launchImageLibrary } from 'react-native-image-picker';
// import { ChatContext } from '../component/contexapi';
// import { requestMediaPermissions } from '../component/requestimgpermison';

// export default function ChatRoom({ route }) {
//   const { otherUser } = route.params;
//   const { messages, myUsername, sendMessage, socket, typingUser } =
//     useContext(ChatContext);

//   const [input, setInput] = useState('');
//   const flatListRef = useRef();
//   const scheme = useColorScheme();
//   const isDark = scheme === 'dark';

//   let filtered = messages.filter(
//     m =>
//       (m.from === myUsername && m.to === otherUser) ||
//       (m.from === otherUser && m.to === myUsername),
//   );

//   if (typingUser === otherUser) {
//     filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
//   }

//   useEffect(() => {
//     flatListRef.current?.scrollToEnd({ animated: true });
//   }, [filtered]);

//   const handleSend = () => {
//     if (input.trim()) {
//       sendMessage(otherUser, input.trim(), 'text');
//       setInput('');
//     }
//   };

//   const handleTyping = text => {
//     setInput(text);
//     if (text.trim()) {
//       socket.emit('typing', { from: myUsername, to: otherUser });
//     }
//   };

//   // 📷 Pick + Upload Image
//   const handlePickImage = async () => {
//     try {
//       const hasPermission = await requestMediaPermissions();

//       const options = {
//         mediaType: 'photo',
//         includeBase64: false,
//       };

//       launchImageLibrary(options, async response => {
//         if (response.didCancel) {
//           console.log('User cancelled image picker');
//         } else if (response.errorCode) {
//           console.log('Image picker error: ', response.errorMessage);
//         } else {
//           let imageUri = response.assets?.[0]?.uri;
//           if (imageUri) {
//             const formData = new FormData();
//             formData.append("file", {
//               uri: imageUri,
//               type: "image/jpeg",
//               name: "photo.jpg",
//             });

//             try {
//               const res = await fetch("http://10.42.92.92:4000/upload", {
//                 method: "POST",
//                 body: formData,
//               });

//               const data = await res.json();
//               console.log("Uploaded File URL:", data.url);

//               sendMessage(otherUser, data.url, "image");
//             } catch (err) {
//               console.log("Upload failed:", err);
//               Alert.alert("Upload failed");
//             }
//           }
//         }
//       });
//     } catch (error) {
//       Alert.alert(JSON.stringify(error.message));
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={80}>
//       <FlatList
//         ref={flatListRef}
//         data={filtered}
//         keyExtractor={item => item.id}
//         renderItem={({ item }) => {
//           const isMine = item.from === myUsername;
//           const isTypingBubble = item.id === 'typing';

//           return (
//             <View
//               style={[
//                 styles.bubbleWrapper,
//                 isMine ? styles.alignRight : styles.alignLeft,
//               ]}>
//               <LinearGradient
//                 colors={
//                   isMine
//                     ? ['#4caf50', '#4caf50']
//                     : isDark
//                     ? ['#333', '#222']
//                     : ['#ffffff', '#f1f1f1']
//                 }
//                 style={[
//                   styles.bubble,
//                   isMine ? styles.myBubble : styles.theirBubble,
//                 ]}>
//                 {isTypingBubble ? (
//                   <TypingDots isDark={isDark} />
//                 ) : (
//                   <>
//                     {item.type === 'image' ? (
//                       <Image 
//                         source={{ uri: item.message }}
//                         style={{ width: 180, height: 200, borderRadius: 12 }}
//                         resizeMode="cover"
//                       />
//                     ) : (
//                       <Text
//                         style={{
//                           color: isMine ? '#fff' : isDark ? '#fff' : '#333',
//                         }}>
//                         {item.message}
//                       </Text>
//                     )}

//                     {isMine && item.id !== 'typing' && (
//                       <Text style={styles.seenText}>
//                         {item.seen ? '✓✓ Seen' : '✓ Sent'}
//                       </Text>
//                     )}
//                   </>
//                 )}
//               </LinearGradient>
//             </View>
//           );
//         }}
//         contentContainerStyle={{ paddingBottom: 120 }}
//       />

//       {/* Input Bar */}
//       <View
//         style={[
//           styles.inputContainer,
//           { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
//         ]}>
//         <TouchableOpacity onPress={handlePickImage} style={styles.iconBtn}>
//           <Text style={{ fontSize: 20 }}>📷</Text>
//         </TouchableOpacity>

//         <TextInput
//           value={input}
//           onChangeText={handleTyping}
//           style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
//           placeholder="Type something..."
//           placeholderTextColor={isDark ? '#888' : '#aaa'}
//           multiline
//         />
//         <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
//           <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// function TypingDots({ isDark }) {
//   const dot1 = useRef(new Animated.Value(0)).current;
//   const dot2 = useRef(new Animated.Value(0)).current;
//   const dot3 = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     const animate = (dot, delay) => {
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(dot, {
//             toValue: -4,
//             duration: 300,
//             useNativeDriver: true,
//             delay,
//           }),
//           Animated.timing(dot, {
//             toValue: 0,
//             duration: 300,
//             useNativeDriver: true,
//           }),
//         ]),
//       ).start();
//     };
//     animate(dot1, 0);
//     animate(dot2, 150);
//     animate(dot3, 300);
//   }, []);

//   return (
//     <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
//       {[dot1, dot2, dot3].map((dot, index) => (
//         <Animated.View
//           key={index}
//           style={{
//             width: 6,
//             height: 6,
//             borderRadius: 3,
//             marginHorizontal: 2,
//             backgroundColor: isDark ? '#fff' : '#333',
//             transform: [{ translateY: dot }],
//           }}
//         />
//       ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#0d0d0d' },
//   bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
//   alignRight: { justifyContent: 'flex-end' },
//   alignLeft: { justifyContent: 'flex-start' },
//   bubble: {
//     maxWidth: '75%',
//     borderRadius: 18,
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//   },
//   myBubble: { borderBottomRightRadius: 0 },
//   theirBubble: { borderBottomLeftRadius: 0 },
//   seenText: { fontSize: 10, marginTop: 4, color: '#e0e0e0' },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 30,
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     elevation: 5,
//     margin: 8,
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     paddingVertical: 8,
//     maxHeight: 100,
//   },
//   sendBtn: {
//     marginLeft: 10,
//     backgroundColor: 'green',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 30,
//   },
//   iconBtn: { marginRight: 8 },
// });























import React, { useContext, useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary } from 'react-native-image-picker';
import { ChatContext } from '../component/contexapi';
import { requestMediaPermissions } from '../component/requestimgpermison';

export default function ChatRoom({ route, navigation }) {
  const { otherUser } = route.params;
  const { messages, myUsername, sendMessage, onlineUsers, socket, typingUser } =
    useContext(ChatContext);

  const [input, setInput] = useState('');
  const [previewImg, setPreviewImg] = useState(null);
  const flatListRef = useRef();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  // filter chat msgs between me & other user
  let filtered = messages.filter(
    m =>
      (m.from === myUsername && m.to === otherUser) ||
      (m.from === otherUser && m.to === myUsername),
  );

  // typing indicator
  if (typingUser === otherUser) {
    filtered = [...filtered, { id: 'typing', from: otherUser, message: '' }];
  }

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [filtered]);

  // ✅ header me username + online/offline
  useLayoutEffect(() => {
    const isOnline = onlineUsers.includes(otherUser);

    navigation.setOptions({
      headerTitle: () => (
        <View>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 16,
              color: isDark ? 'green' : 'white',
            }}>
            {otherUser}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: isOnline ? 'lightgreen' : 'gray',
            }}>
            {isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      ),
    });
  }, [navigation, otherUser, onlineUsers, isDark]);

  // send msg
  const handleSend = () => {
    if (input.trim()) {
      sendMessage(otherUser, input.trim(), 'text');
      setInput('');
    }
  };

  // typing emit
  const handleTyping = text => {
    setInput(text);
    if (text.trim()) {
      socket.emit('typing', { from: myUsername, to: otherUser });
    }
  };

  // 📷 Pick + Upload Image
  const handlePickImage = async () => {
    try {
      const hasPermission = await requestMediaPermissions();
      const options = { mediaType: 'photo', includeBase64: false };

      launchImageLibrary(options, async response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('Image picker error: ', response.errorMessage);
        } else {
          let imageUri = response.assets?.[0]?.uri;
          if (imageUri) {
            const formData = new FormData();
            formData.append('file', {
              uri: imageUri,
              type: 'image/jpeg',
              name: 'photo.jpg',
            });

            try {
              const res = await fetch('http://10.42.92.92:4000/upload', {
                method: 'POST',
                body: formData,
              });

              const data = await res.json();
              console.log('Uploaded File URL:', data.url);

              sendMessage(otherUser, data.url, 'image');
            } catch (err) {
              console.log('Upload failed:', err);
              Alert.alert('Upload failed');
            }
          }
        }
      });
    } catch (error) {
      Alert.alert(JSON.stringify(error.message));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}>
      {/* 🔥 Fullscreen Image Modal */}
      <Modal visible={!!previewImg} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setPreviewImg(null)}>
            <Text style={{ color: '#fff', fontSize: 18 }}>✕</Text>
          </TouchableOpacity>
          <Image
            source={{ uri: previewImg }}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </View>
      </Modal>

      <FlatList
        ref={flatListRef}
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const isMine = item.from === myUsername;
          const isTypingBubble = item.id === 'typing';

          return (
            <View
              style={[
                styles.bubbleWrapper,
                isMine ? styles.alignRight : styles.alignLeft,
              ]}>
              <LinearGradient
                colors={
                  isMine
                    ? ['#4caf50', '#4caf50']
                    : isDark
                    ? ['#333', '#222']
                    : ['#ffffff', '#f1f1f1']
                }
                style={[
                  styles.bubble,
                  isMine ? styles.myBubble : styles.theirBubble,
                ]}>
                {isTypingBubble ? (
                  <TypingDots isDark={isDark} />
                ) : (
                  <>
                    {item.type === 'image' ? (
                      <TouchableOpacity
                        onPress={() => setPreviewImg(item.message)}>
                        <Image
                          source={{ uri: item.message }}
                          style={{ width: 180, height: 200, borderRadius: 12 }}
                          resizeMode="cover"
                        />
                      </TouchableOpacity>
                    ) : (
                      <Text
                        style={{
                          color: isMine ? '#fff' : isDark ? '#fff' : '#333',
                        }}>
                        {item.message}
                      </Text>
                    )}

                    {isMine && item.id !== 'typing' && (
                      <Text style={styles.seenText}>
                        {item.seen ? '✓✓ Seen' : '✓ Sent'}
                      </Text>
                    )}
                  </>
                )}
              </LinearGradient>
            </View>
          );
        }}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Input Bar */}
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
        ]}>
        <TouchableOpacity onPress={handlePickImage} style={styles.iconBtn}>
          <Text style={{ fontSize: 20 }}>📷</Text>
        </TouchableOpacity>

        <TextInput
          value={input}
          onChangeText={handleTyping}
          style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
          placeholder="Type something..."
          placeholderTextColor={isDark ? '#888' : '#aaa'}
          multiline
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function TypingDots({ isDark }) {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (dot, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot, {
            toValue: -4,
            duration: 300,
            useNativeDriver: true,
            delay,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    };
    animate(dot1, 0);
    animate(dot2, 150);
    animate(dot3, 300);
  }, []);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
      {[dot1, dot2, dot3].map((dot, index) => (
        <Animated.View
          key={index}
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            marginHorizontal: 2,
            backgroundColor: isDark ? '#fff' : '#333',
            transform: [{ translateY: dot }],
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  bubbleWrapper: { marginVertical: 4, flexDirection: 'row' },
  alignRight: { justifyContent: 'flex-end' },
  alignLeft: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '75%',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  myBubble: { borderBottomRightRadius: 0 },
  theirBubble: { borderBottomLeftRadius: 0 },
  seenText: { fontSize: 10, marginTop: 4, color: '#e0e0e0' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 8,
    elevation: 5,
    margin: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    maxHeight: 100,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: 'green',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  iconBtn: { marginRight: 8 },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: { width: '100%', height: '100%' },
  closeBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
  },
});









