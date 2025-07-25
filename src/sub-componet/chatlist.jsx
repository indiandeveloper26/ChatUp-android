

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ActivityIndicator,
//   FlatList,
//   TouchableOpacity,
//   Alert,
//   StyleSheet,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import socket from '../component/socket';
// import moment from 'momenfsdt'; // Time formatting ke liye

// const Chatlistbeta = () => {
//   const [savedData, setSavedData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const navigation = useNavigation();

//   const loadSavedData = async () => {
//     try {
//       const existingData = await AsyncStorage.getItem('chatList');
//       if (existingData) {
//         const parsedData = JSON.parse(existingData);
//         if (Array.isArray(parsedData)) {
//           setSavedData(parsedData);
//         }
//       }
//     } catch (error) {
//       console.log('Error loading saved data:', error);
//     }
//   };

//   const handlePrivateMessage = (data) => {
//     const sender = data.username || data.from;
//     const message = data.message || 'New message';

//     if (!sender) return;

//     setSavedData((prev) => {
//       let newData = prev.filter(
//         (item) => item.username !== sender && item.from !== sender
//       );

//       // New incoming message object
//       const newItem = {
//         username: sender,
//         message,
//         lastMessageTime: new Date().toISOString(), // Current time
//         unreadCount: (prev.find((item) => item.username === sender)?.unreadCount || 0) + 1,
//         isOnline: true, // Assuming online jab message aa raha hai
//       };

//       newData.unshift(newItem);

//       AsyncStorage.setItem('chatList', JSON.stringify(newData)).catch((err) =>
//         console.log('AsyncStorage Error:', err)
//       );

//       return newData;
//     });
//   };

//   const handleUserStatus = (data) => {
//     const username = data.username;
//     const status = data.status; // 'online' or 'offline'

//     setSavedData((prev) => {
//       let updated = prev.map((item) => {
//         if (item.username === username) {
//           return { ...item, isOnline: status === 'online' };
//         }
//         return item;
//       });

//       AsyncStorage.setItem('chatList', JSON.stringify(updated)).catch((err) =>
//         console.log('AsyncStorage Error:', err)
//       );

//       return updated;
//     });
//   };

//   useEffect(() => {
//     loadSavedData();
//     socket.on('privateMessage', handlePrivateMessage);
//     socket.on('userStatus', handleUserStatus); // Assume userStatus event aa raha server se
//     return () => {
//       socket.off('privateMessage', handlePrivateMessage);
//       socket.off('userStatus', handleUserStatus);
//     };
//   }, []);

//   const openChatRoom = async (item) => {
//     try {
//       navigation.navigate('chatroom', { item: item.username, messagee: item.message });

//       setSavedData((prev) => {
//         let updated = prev.map((chat) => {
//           if (chat.username === item.username) {
//             return { ...chat, unreadCount: 0 };
//           }
//           return chat;
//         });

//         AsyncStorage.setItem('chatList', JSON.stringify(updated)).catch((err) =>
//           console.log('AsyncStorage Error:', err)
//         );

//         return updated;
//       });
//     } catch (error) {
//       console.log('Error opening chatroom:', error);
//     }
//   };

//   const deleteFromLocalStorage = async (item) => {
//     try {
//       const existingData = await AsyncStorage.getItem('chatList');
//       let chatList = existingData ? JSON.parse(existingData) : [];
//       chatList = chatList.filter((chatItem) => chatItem.username !== item.username);
//       await AsyncStorage.setItem('chatList', JSON.stringify(chatList));
//       setSavedData(chatList);
//       Alert.alert('Deleted', `${item.username} removed from chat list.`);
//     } catch (error) {
//       console.log('Error deleting from AsyncStorage:', error);
//     }
//   };

//   const renderSavedItem = ({ item }) => (
//     <TouchableOpacity onPress={() => openChatRoom(item)}>
//       <View style={styles.chatCard}>
//         <View style={styles.avatarPlaceholder}>
//           <Text style={styles.avatarText}>
//             {(item.username || item.from)?.[0]?.toUpperCase()}
//           </Text>
//           {item.unreadCount > 0 && (
//             <View style={styles.unreadBadge}>
//               <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
//             </View>
//           )}
//         </View>
//         <View style={styles.chatInfo}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//             <Text style={styles.usernameText}>{item.username || item.from}</Text>
//             {item.lastMessageTime && (
//               <Text style={styles.timeText}>
//                 {moment(item.lastMessageTime).fromNow()}
//               </Text>
//             )}
//           </View>
//           <Text style={styles.lastMessageText} numberOfLines={1}>
//             {item.message || 'Tap to start chatting'}
//           </Text>
//           <Text style={{ color: item.isOnline ? 'green' : 'red', fontSize: 12 }}>
//             {item.isOnline ? 'Online' : 'Offline'}
//           </Text>
//         </View>
//         <TouchableOpacity onPress={() => deleteFromLocalStorage(item)} style={styles.deleteButton}>
//           <Text style={styles.deleteText}>✖</Text>
//         </TouchableOpacity>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={{ flex: 1 }}>
//       {loading && <ActivityIndicator size="large" color="#0000ff" />}
//       <FlatList
//         data={savedData}
//         renderItem={renderSavedItem}
//         keyExtractor={(item) => item.username || item.from}
//         ListHeaderComponent={<Text style={styles.savedTitle}>Saved Chat List:</Text>}
//         contentContainerStyle={{ padding: 20 }}
//         ListEmptyComponent={<Text>No chats available yet.</Text>}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   chatCard: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 12,
//     marginBottom: 10,
//     alignItems: 'center',
//     elevation: 2,
//   },
//   avatarPlaceholder: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: '#007AFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     position: 'relative',
//   },
//   avatarText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 18,
//   },
//   unreadBadge: {
//     position: 'absolute',
//     top: -5,
//     right: -5,
//     backgroundColor: 'red',
//     borderRadius: 10,
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     minWidth: 20,
//     alignItems: 'center',
//   },
//   unreadBadgeText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   chatInfo: {
//     flex: 1,
//   },
//   usernameText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   lastMessageText: {
//     color: '#777',
//     fontSize: 14,
//     marginTop: 4,
//   },
//   deleteButton: {
//     padding: 6,
//     backgroundColor: '#ff4444',
//     borderRadius: 8,
//   },
//   deleteText: {
//     color: 'white',
//     fontSize: 16,
//   },
//   savedTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   timeText: {
//     fontSize: 12,
//     color: '#888',
//   },
// });

// export default Chatlistbeta;


















// // import React, { useState, useEffect } from 'react';
// // import { View, Text, ActivityIndicator, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import socket from '../component/socket';  // Yaha apna socket connection import karo

// // const Chatlistbeta = () => {
// //   const [savedData, setSavedData] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const navigation = useNavigation();

// //   // Load chat list from AsyncStorage
// //   const loadSavedData = async () => {
// //     try {
// //       const existingData = await AsyncStorage.getItem('chatList');
// //       if (existingData) {
// //         const parsedData = JSON.parse(existingData);
// //         if (Array.isArray(parsedData)) {
// //           setSavedData(parsedData);
// //         }
// //       }
// //     } catch (error) {
// //       console.log('Error loading saved data:', error);
// //     }
// //   };

// //   // Real-time socket listener to handle user status
// //   const handleUserStatus = (data) => {
// //     const username = data.username;
// //     const status = data.status; // 'online' or 'offline'

// //     setSavedData((prev) => {
// //       let updated = prev.map((item) => {
// //         if (item.username === username) {
// //           return { ...item, isOnline: status === 'online' };  // Update online/offline status
// //         }
// //         return item;
// //       });

// //       AsyncStorage.setItem('chatList', JSON.stringify(updated)).catch((err) =>
// //         console.log('AsyncStorage Error:', err)
// //       );

// //       return updated;
// //     });
// //   };

// //   useEffect(() => {
// //     loadSavedData();
// //     socket.on('userStatus', handleUserStatus);  // Listen for user online/offline status
// //     return () => {
// //       socket.off('userStatus', handleUserStatus);  // Cleanup the listener when component unmounts
// //     };
// //   }, []);

// //   const saveToLocalStorage = async (item) => {
// //     try {
// //       navigation.navigate('chatroom', { item: item.username, messagee: item.message });
// //       const existingData = await AsyncStorage.getItem('chatList');
// //       const chatList = existingData ? JSON.parse(existingData) : [];

// //       if (!chatList.some((chatItem) => chatItem.username === item.username)) {
// //         chatList.push(item);
// //         await AsyncStorage.setItem('chatList', JSON.stringify(chatList));
// //         setSavedData((prevData) => [...prevData, item]);
// //         Alert.alert('Added to Chat List', `${item.username} has been added.`);
// //       }
// //     } catch (error) {
// //       console.log('Error saving to AsyncStorage:', error);
// //     }
// //   };

// //   const deleteFromLocalStorage = async (item) => {
// //     try {
// //       const existingData = await AsyncStorage.getItem('chatList');
// //       let chatList = existingData ? JSON.parse(existingData) : [];
// //       chatList = chatList.filter((chatItem) => chatItem.username !== item.username);
// //       await AsyncStorage.setItem('chatList', JSON.stringify(chatList));
// //       setSavedData(chatList);
// //       Alert.alert('Deleted', `${item.username} removed from chat list.`);
// //     } catch (error) {
// //       console.log('Error deleting from AsyncStorage:', error);
// //     }
// //   };

// //   const renderSavedItem = ({ item }) => (
// //     <TouchableOpacity onPress={() => saveToLocalStorage(item)}>
// //       <View style={styles.chatCard}>
// //         <View style={styles.avatarPlaceholder}>
// //           <Text style={styles.avatarText}>
// //             {(item.username || item.from)?.[0]?.toUpperCase()}
// //           </Text>
// //         </View>
// //         <View style={styles.chatInfo}>
// //           <Text style={{ color: item.isOnline ? 'green' : 'gray', fontSize: 12 }}>
// //             {item.isOnline ? 'online' : 'offline'}
// //           </Text>
// //           <Text style={styles.usernameText}>{item.username || item.from}</Text>
// //           <Text style={styles.lastMessageText} numberOfLines={1}>
// //             {item.message || 'Tap to start chatting'}
// //           </Text>
// //         </View>
// //         <TouchableOpacity onPress={() => deleteFromLocalStorage(item)} style={styles.deleteButton}>
// //           <Text style={styles.deleteText}>✖</Text>
// //         </TouchableOpacity>
// //       </View>
// //     </TouchableOpacity>
// //   );

// //   return (
// //     <View style={{ flex: 1 }}>
// //       {loading && <ActivityIndicator size="large" color="#0000ff" />}
// //       <FlatList
// //         data={savedData}
// //         renderItem={renderSavedItem}
// //         keyExtractor={(item) => item.username || item.from}
// //         ListHeaderComponent={<Text style={styles.savedTitle}>Saved Chat List:</Text>}
// //         contentContainerStyle={{ padding: 20 }}
// //         ListEmptyComponent={<Text>No chats available yet.</Text>}
// //       />
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   chatCard: {
// //     flexDirection: 'row',
// //     backgroundColor: '#fff',
// //     padding: 12,
// //     borderRadius: 12,
// //     marginBottom: 10,
// //     alignItems: 'center',
// //     elevation: 2,
// //   },
// //   avatarPlaceholder: {
// //     width: 40,
// //     height: 40,
// //     borderRadius: 20,
// //     backgroundColor: '#007AFF',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginRight: 12,
// //   },
// //   avatarText: {
// //     color: '#fff',
// //     fontWeight: 'bold',
// //     fontSize: 18,
// //   },
// //   chatInfo: {
// //     flex: 1,
// //   },
// //   usernameText: {
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //     color: '#333',
// //   },
// //   lastMessageText: {
// //     color: '#777',
// //     fontSize: 14,
// //     marginTop: 4,
// //   },
// //   deleteButton: {
// //     padding: 6,
// //     backgroundColor: '#ff4444',
// //     borderRadius: 8,
// //   },
// //   deleteText: {
// //     color: 'white',
// //     fontSize: 16,
// //   },
// //   savedTitle: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     marginBottom: 10,
// //   },
// // });

// // export default Chatlistbeta;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import socket from '../component/socket';
import moment from 'moment';

const Chatlistbeta = () => {
  const [savedData, setSavedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const loadSavedData = async () => {
    try {
      const existingData = await AsyncStorage.getItem('chatList');
      if (existingData) {
        const parsedData = JSON.parse(existingData);
        if (Array.isArray(parsedData)) {
          setSavedData(parsedData);
        }
      }
    } catch (error) {
      console.log('Error loading saved data:', error);
    }
  };

  const handlePrivateMessage = (data) => {
    const sender = data.username || data.from;
    const message = data.message || 'New message';

    if (!sender) return;

    setSavedData((prev) => {
      let newData = prev.filter(
        (item) => item.username !== sender && item.from !== sender
      );

      const newItem = {
        username: sender,
        message,
        lastMessageTime: new Date().toISOString(),
        unreadCount: (prev.find((item) => item.username === sender)?.unreadCount || 0) + 1,
        isOnline: true,
      };

      newData.unshift(newItem);

      AsyncStorage.setItem('chatList', JSON.stringify(newData)).catch((err) =>
        console.log('AsyncStorage Error:', err)
      );

      return newData;
    });
  };

  const handleUserStatus = (data) => {
    const username = data.username;
    const status = data.status;

    setSavedData((prev) => {
      let updated = prev.map((item) => {
        if (item.username === username) {
          return { ...item, isOnline: status === 'online' };
        }
        return item;
      });

      AsyncStorage.setItem('chatList', JSON.stringify(updated)).catch((err) =>
        console.log('AsyncStorage Error:', err)
      );

      return updated;
    });
  };

  useEffect(() => {
    loadSavedData();
    socket.on('privateMessage', handlePrivateMessage);
    socket.on('userStatus', handleUserStatus);
    return () => {
      socket.off('privateMessage', handlePrivateMessage);
      socket.off('userStatus', handleUserStatus);
    };
  }, []);

  const openChatRoom = async (item) => {
    try {
      navigation.navigate('chatroom', { item: item.username, messagee: item.message });

      setSavedData((prev) => {
        let updated = prev.map((chat) => {
          if (chat.username === item.username) {
            return { ...chat, unreadCount: 0 };
          }
          return chat;
        });

        AsyncStorage.setItem('chatList', JSON.stringify(updated)).catch((err) =>
          console.log('AsyncStorage Error:', err)
        );

        return updated;
      });
    } catch (error) {
      console.log('Error opening chatroom:', error);
    }
  };

  const addUserToChatList = async (user) => {
    try {
      const existingData = await AsyncStorage.getItem('chatList');
      let chatList = existingData ? JSON.parse(existingData) : [];

      // Check if user already exists
      if (!chatList.some((chatItem) => chatItem.username === user.username)) {
        chatList.push(user);
        await AsyncStorage.setItem('chatList', JSON.stringify(chatList));

        // Update the local state for immediate UI update
        setSavedData((prev) => [...prev, user]);

        Alert.alert('User Added', `${user.username} has been added to the chat list.`);
      } else {
        Alert.alert('User Already Exists', `${user.username} is already in the chat list.`);
      }
    } catch (error) {
      console.log('Error adding user to chat list:', error);
    }
  };

  const renderSavedItem = ({ item }) => (
    <TouchableOpacity onPress={() => openChatRoom(item)}>
      <View style={styles.chatCard}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>
            {(item.username || item.from)?.[0]?.toUpperCase()}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
        <View style={styles.chatInfo}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.usernameText}>{item.username || item.from}</Text>
            {item.lastMessageTime && (
              <Text style={styles.timeText}>
                {moment(item.lastMessageTime).fromNow()}
              </Text>
            )}
          </View>
          <Text style={styles.lastMessageText} numberOfLines={1}>
            {item.message || 'Tap to start chatting'}
          </Text>
          <Text style={{ color: item.isOnline ? 'green' : 'red', fontSize: 12 }}>
            {item.isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
        <TouchableOpacity onPress={() => deleteFromLocalStorage(item)} style={styles.deleteButton}>
          <Text style={styles.deleteText}>✖</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      <FlatList
        data={savedData}
        renderItem={renderSavedItem}
        keyExtractor={(item) => item.username || item.from}
        ListHeaderComponent={<Text style={styles.savedTitle}>Saved Chat List:</Text>}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={<Text>No chats available yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chatCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  unreadBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
  },
  unreadBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatInfo: {
    flex: 1,
  },
  usernameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  lastMessageText: {
    color: '#777',
    fontSize: 14,
    marginTop: 4,
  },
  deleteButton: {
    padding: 6,
    backgroundColor: '#ff4444',
    borderRadius: 8,
  },
  deleteText: {
    color: 'white',
    fontSize: 16,
  },
  savedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  timeText: {
    fontSize: 12,
    color: '#888',
  },
});

export default Chatlistbeta;
