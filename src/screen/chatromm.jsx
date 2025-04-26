

// // ChatRoom.js
// import React, { useState, useEffect, useRef } from 'react';
// import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket'; // Tumhara socket import

// const ChatRoom = ({ route, navigation }) => {
//   const { item,messagee } = route.params; // Dusre bande ka naam
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [username, setUsername] = useState('');
//   const flatListRef = useRef();

//   useEffect(() => {
//     const getUsernameAndMessages = async () => {
//       const storedUsername = await AsyncStorage.getItem('username');
//       setUsername(storedUsername);
//       setMessages((prev) => {[...prev,{message:messagee}]})
//       // Purane messages load karo
//       const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
//       if (storedMessages) {
//         setMessages(JSON.parse(storedMessages));
//       }
//     };

//     getUsernameAndMessages();

//     navigation.setOptions({
//       title: item,
//     });
//   }, [item, navigation]);

//   useEffect(() => {
//     if (!username) return;

//     const handleMessage = (data) => {
//       console.log('Received private message:', data);

//       if (data.username === item || data.from === item) {
//         const messageWithTimestamp = {
//           ...data,
//           timestamp: data.timestamp || new Date().toISOString(),
//         };

//         setMessages((prev) => {
//           const updatedMessages = [...prev, messageWithTimestamp];
//           AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
//           return updatedMessages;
//         });
//       }
//     };

//     socket.on('privateMessage', handleMessage);

//     return () => {
//       socket.off('privateMessage', handleMessage);
//     };
//   }, [username, item]);

//   const sendMessage = () => {
//     if (message.trim() !== '') {
//       const msg = {
//         from: username,
//         to: item,
//         message,
//         timestamp: new Date().toISOString(),
//       };

//       socket.emit('sendMessage', item, message);

//       setMessages((prev) => {
//         const updatedMessages = [...prev, msg];
//         AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
//         return updatedMessages;
//       });

//       setMessage('');
//     }
//   };

//   const renderItem = ({ item }) => {
//     const isMe = item.from === username;
//     return (
//       <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
//         <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
//           {!isMe && <Text style={styles.messageText}>{item.from}</Text>}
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
//     <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.container}>
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(_, index) => index.toString()}
//             onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
//             onLayout={() => flatListRef.current.scrollToEnd({ animated: true })}
//             style={{ flex: 1 }}
//           />
//           <View style={styles.inputContainer}>
//             <TextInput
//               value={message}
//               onChangeText={setMessage}
//               placeholder="Type a message"
//               style={styles.input}
//               placeholderTextColor="#999"
//             />
//             <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
//               <Text style={{ color: '#fff' }}>Send</Text>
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
//     backgroundColor: '#eaeaea',
//   },
//   messageContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 10,
//     marginVertical: 4,
//   },
//   leftAlign: {
//     justifyContent: 'flex-start',
//   },
//   rightAlign: {
//     justifyContent: 'flex-end',
//   },
//   messageBubble: {
//     maxWidth: '75%',
//     padding: 10,
//     borderRadius: 10,
//   },
//   leftBubble: {
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 0,
//   },
//   rightBubble: {
//     backgroundColor: '#dcf8c6',
//     borderTopRightRadius: 0,
//   },
//   messageText: {
//     fontSize: 16,
//   },
//   timestamp: {
//     fontSize: 10,
//     color: '#555',
//     textAlign: 'right',
//     marginTop: 4,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     padding: 10,
//     backgroundColor: '#fff',
//     borderTopColor: '#ccc',
//     borderTopWidth: 1,
//     alignItems: 'center',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#f2f2f2',
//     borderRadius: 20,
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     fontSize: 16,
//     marginBottom: 55,
//   },
//   sendButton: {
//     marginLeft: 10,
//     backgroundColor: '#007aff',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default ChatRoom;




// ChatRoom.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from '../component/socket'; // Tumhara socket import

const ChatRoom = ({ route, navigation }) => {
  const { item, messagee } = route.params; // Dusre bande ka naam aur message
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState('');
  const flatListRef = useRef();

  useEffect(() => {
    const getUsernameAndMessages = async () => {
      const storedUsername = await AsyncStorage.getItem('username');
      setUsername(storedUsername);

      const storedMessages = await AsyncStorage.getItem(`messages_${item}`);
      let parsedMessages = storedMessages ? JSON.parse(storedMessages) : [];

      if (messagee) {
        parsedMessages.push({
          from: item, // Jo user se aya
          to: storedUsername, // Apna username
          message: messagee,
          timestamp: new Date().toISOString(),
        });

        await AsyncStorage.setItem(`messages_${item}`, JSON.stringify(parsedMessages));
      }

      setMessages(parsedMessages);
    };

    getUsernameAndMessages();

    navigation.setOptions({
      title: item,
    });
  }, [item, messagee, navigation]);

  useEffect(() => {
    if (!username) return;

    const handleMessage = (data) => {
      console.log('Received private message:', data);

      if (data.username === item || data.from === item) {
        const messageWithTimestamp = {
          ...data,
          timestamp: data.timestamp || new Date().toISOString(),
        };

        setMessages((prev) => {
          const updatedMessages = [...prev, messageWithTimestamp];
          AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
          return updatedMessages;
        });
      }
    };

    socket.on('privateMessage', handleMessage);

    return () => {
      socket.off('privateMessage', handleMessage);
    };
  }, [username, item]);

  const sendMessage = () => {
    if (message.trim() !== '') {
      const msg = {
        from: username,
        to: item,
        message,
        timestamp: new Date().toISOString(),
      };

      socket.emit('sendMessage', item, message);

      setMessages((prev) => {
        const updatedMessages = [...prev, msg];
        AsyncStorage.setItem(`messages_${item}`, JSON.stringify(updatedMessages));
        return updatedMessages;
      });

      setMessage('');
    }
  };

  const renderItem = ({ item }) => {
    const isMe = item.from === username;
    return (
      <View style={[styles.messageContainer, isMe ? styles.rightAlign : styles.leftAlign]}>
        <View style={[styles.messageBubble, isMe ? styles.rightBubble : styles.leftBubble]}>
          {!isMe && <Text style={styles.messageText}>{item.from}</Text>}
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
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
            onLayout={() => flatListRef.current.scrollToEnd({ animated: true })}
            style={{ flex: 1 }}
          />
          <View style={styles.inputContainer}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message"
              style={styles.input}
              placeholderTextColor="#999"
            />
            <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
              <Text style={{ color: '#fff' }}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaeaea',
  },
  messageContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    marginVertical: 4,
  },
  leftAlign: {
    justifyContent: 'flex-start',
  },
  rightAlign: {
    justifyContent: 'flex-end',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 10,
  },
  leftBubble: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 0,
  },
  rightBubble: {
    backgroundColor: '#dcf8c6',
    borderTopRightRadius: 0,
  },
  messageText: {
    fontSize: 16,
  },
  timestamp: {
    fontSize: 10,
    color: '#555',
    textAlign: 'right',
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    borderTopColor: '#ccc',
    borderTopWidth: 1,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 55,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007aff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatRoom;
