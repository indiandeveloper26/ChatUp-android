// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import io from 'socket.io-client';
// import socket from './socket';

// // 🔄 Replace with your server IP
//  // 🛑 Use your PC's IP, not localhost

// const ChatScreen = () => {
//   const [messages, setMessages] = useState([]);
//   const [inputText, setInputText] = useState('');

//   useEffect(() => {
//     socket.on('receiveMessage', (message) => {
//       setMessages((prev) => [message, ...prev]);
//     });

//     socket.on('privateMessage', (data) => {
//         // setMessages((prev) => [...prev, data]);

//       });

//     return () => {
//       socket.off('receiveMessage');
//     };
//   }, []);

//   const sendMessage = () => {
//     if (inputText.trim() === '') return;
//     const msg = {
//       id: Date.now().toString(),
//       text: inputText,
//       createdAt: new Date(),
//       sender: 'me',
//     };
//     // socket.emit('sendMessage', 'kahna', messages);
//   };

//   const renderItem = ({ item }) => (
//     <View
//       style={[
//         styles.messageBubble,
//         item.sender === 'me' ? styles.myMessage : styles.otherMessage,
//       ]}
//     >
//       <Text style={styles.messageText}>{item.text}</Text>
//       <Text style={styles.timeText}>
//         {new Date(item.createdAt).toLocaleTimeString()}
//       </Text>
//     </View>
//   );

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <FlatList
//         data={messages}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.chatContainer}
//         inverted
//       />

//       <View style={styles.inputRow}>
//         <TextInput
//           style={styles.input}
//           value={inputText}
//           onChangeText={setInputText}
//           placeholder="Type a message..."
//         />
//         <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
//           <Text style={styles.sendText}>Send</Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default ChatScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   chatContainer: {
//     padding: 10,
//   },
//   messageBubble: {
//     maxWidth: '75%',
//     padding: 10,
//     borderRadius: 15,
//     marginBottom: 10,
//   },
//   myMessage: {
//     backgroundColor: '#DCF8C6',
//     alignSelf: 'flex-end',
//   },
//   otherMessage: {
//     backgroundColor: '#E5E5EA',
//     alignSelf: 'flex-start',
//   },
//   messageText: {
//     fontSize: 16,
//   },
//   timeText: {
//     fontSize: 10,
//     color: '#555',
//     marginTop: 5,
//     textAlign: 'right',
//   },
//   inputRow: {
//     flexDirection: 'row',
//     padding: 10,
//     borderTopWidth: 1,
//     borderColor: '#ccc',
//     backgroundColor: '#f9f9f9',
//   },
//   input: {
//     flex: 1,
//     backgroundColor: '#eee',
//     borderRadius: 20,
//     paddingHorizontal: 15,
//     height: 40,
//     marginBottom:55
//   },
//   sendBtn: {
//     marginLeft: 10,
//     backgroundColor: '#007AFF',
//     borderRadius: 20,
//     paddingHorizontal: 20,
//     justifyContent: 'center',
//   },
//   sendText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },

// });




import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Button,
  Alert,
} from 'react-native';

import socket from './socket';

// 🔄 Replace with your server IP

const ChatScreen = (props) => {

    const [resive, setresive] = useState()
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    socket.on('privateMessage', (messagee) => {
      setMessages((prev) => [messagee, ...prev]);

    console.log(
        'mess',messagee
    )
    });

    return () => {
      socket.off('receiveMessage');
    };
  }, []);

  const sendMessage = () => {
    if (inputText.trim() === '') return;
    const msg = {
      id: Date.now().toString(),
      text: inputText,
      createdAt: new Date(),
      sender: 'me',
    };
    socket.emit('sendMessage', props.sendr,messages);
    setMessages((prev) => [inputText, ...prev]);
    setInputText('');
    
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageBubble,
        item.sender === 'me' ? styles.myMessage : styles.otherMessage,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
      <Text style={styles.timeText}>
        {new Date(item.createdAt).toLocaleTimeString()}
      </Text>

    
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* <Button onPress={()=>Alert.alert("hell")}></Button> */}


{/* <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      
      /> */}

      {
        messages.map((item)=>{
            return(
                <>
                <Text>{item.message}</Text>
                </>
            )
        })
      }
      


      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity onPress={()=>Alert.alert(JSON.stringify(messages.id))} style={styles.sendBtn}>
          <Text style={styles.sendText}>mess</Text>
        </TouchableOpacity> */}
      </View>

    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chatContainer: {
    padding: 10,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
  },
  myMessage: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  otherMessage: {
    backgroundColor: '#E5E5EA',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 16,
  },
  timeText: {
    fontSize: 10,
    color: '#555',
    marginTop: 5,
    textAlign: 'right',
  },
  inputRow: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    backgroundColor: '#eee',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom:55,
    height: 40,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
