

// // // // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import socket from './socket';

// // // // // export const ChatContext = createContext();

// // // // // export const ChatProvider = ({ children }) => {
// // // // //   const [myUsername, setMyUsername] = useState('');
// // // // //   const [messages, setMessages] = useState([]);
// // // // //   const [chatList, setChatList] = useState([]);
// // // // //   const [typingUser, setTypingUser] = useState(null);
// // // // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // // // //   const [deletedUsers, setDeletedUsers] = useState([]);

// // // // //   const uuidv4 = () =>
// // // // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // // // //       const r = Math.random() * 16 | 0;
// // // // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // // // //       return v.toString(16);
// // // // //     });

// // // // //   useEffect(() => {
// // // // //     const init = async () => {
// // // // //       if (!socket.connected) socket.connect();
// // // // //       const name = await AsyncStorage.getItem('username');
// // // // //       if (name) setMyUsername(name);
// // // // //     };
// // // // //     init();
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (!myUsername) return;

// // // // //     if (!socket.connected) socket.connect();
// // // // //     socket.emit('setUsername', myUsername);

// // // // //     const loadData = async () => {
// // // // //       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
// // // // //       if (savedList) setChatList(JSON.parse(savedList));

// // // // //       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
// // // // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

// // // // //       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // // // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // // // //     };
// // // // //     loadData();
// // // // //   }, [myUsername]);

// // // // //   useEffect(() => {
// // // // //     socket.on('typing', ({ from }) => {
// // // // //       setTypingUser(from);
// // // // //       setTimeout(() => setTypingUser(null), 2000);
// // // // //     });
// // // // //     return () => socket.off('typing');
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     socket.on('userStatus', ({ username, online }) => {
// // // // //       setOnlineUsers(prev => {
// // // // //         const filtered = prev.filter(u => u !== username);
// // // // //         return online ? [...filtered, username] : filtered;
// // // // //       });
// // // // //     });
// // // // //     return () => socket.off('userStatus');
// // // // //   }, []);

// // // // //   const handleIncomingMessage = useCallback((msg) => {

// // // // //     console.log(msg)
// // // // //     if (!msg.id) return;

// // // // //     const { from, to, message } = msg;
// // // // //     const otherUser = from === myUsername ? to : from;

// // // // //     if (deletedUsers.includes(otherUser)) {
// // // // //       console.log(`Skipping msg from deleted user: ${otherUser}`);
// // // // //       return;
// // // // //     }

// // // // //     setMessages(prev => {
// // // // //       const exists = prev.some(m => m.id === msg.id);
// // // // //       if (exists) return prev;
// // // // //       const updated = [...prev, msg];
// // // // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // //       return updated;
// // // // //     });

// // // // //     setChatList(prev => {
// // // // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // // // //       let updated;
// // // // //       if (index !== -1) {
// // // // //         updated = [...prev];
// // // // //         updated[index] = {
// // // // //           ...updated[index],
// // // // //           lastMessage: message,
// // // // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // // // //         };
// // // // //         const [moved] = updated.splice(index, 1);
// // // // //         updated.unshift(moved);
// // // // //       } else {
// // // // //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// // // // //       }
// // // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // // //       return updated;
// // // // //     });
// // // // //   }, [myUsername, deletedUsers]);

// // // // //   useEffect(() => {
// // // // //     if (!myUsername) return;
// // // // //     socket.on('privateMessage', handleIncomingMessage);
// // // // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // // // //   }, [myUsername, handleIncomingMessage]);

// // // // //   useEffect(() => {
// // // // //     socket.on('messageSeen', ({ ids }) => {
// // // // //       setMessages(prev => {
// // // // //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// // // // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // //         return updated;
// // // // //       });
// // // // //     });
// // // // //     return () => socket.off('messageSeen');
// // // // //   }, [myUsername]);

// // // // //   const sendMessage = (to, message) => {
// // // // //     const payload = {
// // // // //       id: uuidv4(),
// // // // //       from: myUsername,
// // // // //       to,
// // // // //       message,
// // // // //       timestamp: new Date().toISOString(),
// // // // //       seen: false,
// // // // //     };
// // // // //     socket.emit('sendMessage', payload);
// // // // //   };

// // // // //   const markChatAsRead = async (otherUser) => {
// // // // //     setChatList(prev => {
// // // // //       const updated = prev.map(item =>
// // // // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // // // //       );
// // // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // // //       return updated;
// // // // //     });
// // // // //   };

// // // // //   const addToDeletedUsers = async (user) => {
// // // // //     setDeletedUsers(prev => {
// // // // //       const updated = [...prev, user];
// // // // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // // // //       return updated;
// // // // //     });
// // // // //   };

// // // // //   const clearAll = () => {
// // // // //     setMyUsername('');
// // // // //     setMessages([]);
// // // // //     setChatList([]);
// // // // //     setTypingUser(null);
// // // // //     setOnlineUsers([]);
// // // // //     setDeletedUsers([]);
// // // // //   };

// // // // //   return (
// // // // //     <ChatContext.Provider value={{
// // // // //       socket,
// // // // //       myUsername,
// // // // //       messages,
// // // // //       chatList,
// // // // //       typingUser,
// // // // //       onlineUsers,
// // // // //       deletedUsers,
// // // // //       sendMessage,
// // // // //       markChatAsRead,
// // // // //       addToDeletedUsers,
// // // // //       setMyUsername,
     
// // // // //       clearAll,
// // // // //     }}>
// // // // //       {children}
// // // // //     </ChatContext.Provider>
// // // // //   );
// // // // // };

































// // // // import React, { useEffect, useState, useContext } from 'react';
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   FlatList,
// // // //   Image,
// // // //   TouchableOpacity,
// // // //   StyleSheet,
// // // //   ActivityIndicator,
// // // //   Alert,
// // // //   useColorScheme,
// // // //   AppState,
// // // // } from 'react-native';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // import socket from '../component/socket';
// // // // import { ChatContext } from '../component/contexapi.jsx';

// // // // const ChatListNew = () => {
// // // //   const [users, setUsers] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [username, setUsername] = useState('');

// // // //   const navigation = useNavigation();
// // // //   const isFocused = useIsFocused();
// // // //   const scheme = useColorScheme();
// // // //   const isDark = scheme === 'dark';

// // // //   const { chatList, clearAll, markChatAsRead, onlineUsers, myUsername } = useContext(ChatContext);

// // // //   // 🔑 Logout
// // // //   const logout = async () => {
// // // //     try {
// // // //       await AsyncStorage.clear();
// // // //       if (socket && socket.connected) socket.disconnect();
// // // //       clearAll?.();
// // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // //     } catch (err) {
// // // //       console.log(err);
// // // //     }
// // // //   };

// // // //   // 🔑 Delete user chat
// // // //   const handleDelete = async (userToDelete) => {
// // // //     Alert.alert(
// // // //       "Delete Chat",
// // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // //       [
// // // //         { text: "Cancel", style: "cancel" },
// // // //         {
// // // //           text: "Delete",
// // // //           style: "destructive",
// // // //           onPress: async () => {
// // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // //             setUsers(updated);

// // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // //             if (!oldDeleted.includes(userToDelete)) {
// // // //               oldDeleted.push(userToDelete);
// // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // //             }
// // // //           }
// // // //         }
// // // //       ]
// // // //     );
// // // //   };

// // // //   // 🔑 Open chat room
// // // //   const openChat = async (item) => {
// // // //     await markChatAsRead(item.adduser);
// // // //     const updated = users.map(u =>
// // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // //     );
// // // //     setUsers(updated);
// // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // //   };

// // // //   // 🔑 Filter chats + handle deleted
// // // //   const filterChats = async () => {
// // // //     const savedName = myUsername || await AsyncStorage.getItem('username');
// // // //     if (!savedName) return;
// // // //     setUsername(savedName);

// // // //     let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // //     const activeUsers = chatList.filter(u =>
// // // //       deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // //     ).map(u => u.adduser);

// // // //     if (activeUsers.length > 0) {
// // // //       deleted = deleted.filter(u => !activeUsers.includes(u));
// // // //       await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // //     }

// // // //     const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // //     await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // //     setUsers(filtered);
// // // //     setLoading(false);
// // // //   };

// // // //   // 🔑 Focus or socket reconnect
// // // //   useEffect(() => {
// // // //     if (isFocused) {
// // // //       filterChats();
// // // //     }
// // // //   }, [chatList, isFocused]);

// // // //   // ✅ AppState for reconnect
// // // //   useEffect(() => {
// // // //     const sub = AppState.addEventListener('change', (state) => {
// // // //       console.log('📲 AppState:', state);
// // // //       if (state === 'active') {
// // // //         if (!socket.connected) {
// // // //           console.log('✅ ChatList reconnecting socket...');
// // // //           socket.connect();
// // // //         }
// // // //         if (myUsername) {
// // // //           socket.emit('setUsername', myUsername);
// // // //         }
// // // //       }
// // // //     });

// // // //     return () => sub.remove();
// // // //   }, [myUsername]);

// // // //   // 🔑 Render each chat row
// // // //   const renderItem = ({ item }) => {
// // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // //     return (
// // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // //         <TouchableOpacity
// // // //           onPress={() => openChat(item)}
// // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // //         >
// // // //           <View style={{ position: 'relative' }}>
// // // //             <Image
// // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // //               style={styles.avatar}
// // // //             />
// // // //             <View
// // // //               style={[
// // // //                 styles.statusDot,
// // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // //               ]}
// // // //             />
// // // //           </View>

// // // //           <View style={{ flex: 1 }}>
// // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // //               {item.adduser}
// // // //             </Text>
// // // //             <Text
// // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // //               numberOfLines={1}
// // // //             >
// // // //               {item.lastMessage}
// // // //             </Text>
// // // //           </View>

// // // //           {item.unreadCount > 0 && (
// // // //             <View style={styles.badge}>
// // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // //             </View>
// // // //           )}
// // // //         </TouchableOpacity>

// // // //         <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // //           <Icon name="delete" size={20} color="#fff" />
// // // //         </TouchableOpacity>
// // // //       </View>
// // // //     );
// // // //   };

// // // //   if (loading) {
// // // //     return (
// // // //       <View style={styles.loader}>
// // // //         <ActivityIndicator size="large" color="#075E54" />
// // // //       </View>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // //       <View style={styles.header}>
// // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // //           <Icon name="logout" size={22} color="white" />
// // // //         </TouchableOpacity>
// // // //         <TouchableOpacity onPress={() => navigation.navigate("ads")}>
// // // //           <Text style={styles.title}>My Chats 👋 {username}</Text>
// // // //         </TouchableOpacity>
// // // //         <TouchableOpacity
// // // //           onPress={() => navigation.navigate('search')}
// // // //           style={styles.iconBtn}
// // // //         >
// // // //           <Icon name="search1" size={22} color="white" />
// // // //         </TouchableOpacity>
// // // //       </View>

// // // //       <FlatList
// // // //         data={users}
// // // //         renderItem={renderItem}
// // // //         keyExtractor={(item) => item.adduser}
// // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // //         ItemSeparatorComponent={() => (
// // // //           <View
// // // //             style={{
// // // //               height: 1,
// // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // //               marginHorizontal: 70,
// // // //             }}
// // // //           />
// // // //         )}
// // // //       />
// // // //     </View>
// // // //   );
// // // // };

// // // // export default ChatListNew;

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1 },
// // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // //   header: {
// // // //     backgroundColor: '#075E54',
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     paddingHorizontal: 16,
// // // //     paddingVertical: 14,
// // // //     justifyContent: 'space-between',
// // // //   },
// // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // //   item: {
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     marginHorizontal: 12,
// // // //     marginVertical: 6,
// // // //     borderRadius: 10,
// // // //     padding: 12,
// // // //     elevation: 2,
// // // //   },
// // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // //   statusDot: {
// // // //     position: 'absolute',
// // // //     bottom: 2,
// // // //     right: 2,
// // // //     width: 12,
// // // //     height: 12,
// // // //     borderRadius: 6,
// // // //     borderWidth: 2,
// // // //     borderColor: '#fff',
// // // //   },
// // // //   deleteBtn: {
// // // //     backgroundColor: 'red',
// // // //     padding: 8,
// // // //     borderRadius: 20,
// // // //     marginLeft: 10,
// // // //   },
// // // //   name: { fontSize: 16, fontWeight: '600' },
// // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // //   badge: {
// // // //     backgroundColor: '#25D366',
// // // //     borderRadius: 12,
// // // //     minWidth: 24,
// // // //     paddingHorizontal: 6,
// // // //     paddingVertical: 2,
// // // //     justifyContent: 'center',
// // // //     alignItems: 'center',
// // // //     marginLeft: 8,
// // // //   },
// // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // });





























// // // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import { AppState } from 'react-native';
// // // // import socket from './socket';
// // // // export const ChatContext = createContext();

// // // // export const ChatProvider = ({ children }) => {
// // // //   const [myUsername, setMyUsername] = useState('');
// // // //   const [messages, setMessages] = useState([]);
// // // //   const [chatList, setChatList] = useState([]);
// // // //   const [typingUser, setTypingUser] = useState(null);
// // // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // // //   const [deletedUsers, setDeletedUsers] = useState([]);

// // // //   const uuidv4 = () =>
// // // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // // //       const r = Math.random() * 16 | 0;
// // // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // // //       return v.toString(16);
// // // //     });

// // // //   // INIT load
// // // //   useEffect(() => {
// // // //     const init = async () => {
// // // //       if (!socket.connected) socket.connect();
// // // //       const name = await AsyncStorage.getItem('username');
// // // //       if (name) setMyUsername(name);
// // // //     };
// // // //     init();
// // // //   }, []);

// // // //   // On username ready
// // // //   useEffect(() => {
// // // //     if (!myUsername) return;

// // // //     if (!socket.connected) socket.connect();
// // // //     socket.emit('setUsername', myUsername);

// // // //     const loadData = async () => {
// // // //       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
// // // //       if (savedList) setChatList(JSON.parse(savedList));

// // // //       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
// // // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

// // // //       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // // //     };
// // // //     loadData();
// // // //   }, [myUsername]);

// // // //   // AppState handler
// // // //   useEffect(() => {
// // // //     const handleAppStateChange = async (state) => {
// // // //       console.log('📲 AppState:', state);
// // // //       if (state === 'active') {
// // // //         console.log('✅ App active - reconnect if needed');
// // // //         if (!socket.connected) {
// // // //           socket.connect();
// // // //         }
// // // //         if (myUsername) {
// // // //           socket.emit('setUsername', myUsername);
// // // //         }
// // // //       }
// // // //     };

// // // //     const sub = AppState.addEventListener('change', handleAppStateChange);

// // // //     return () => sub.remove();
// // // //   }, [myUsername]);

// // // //   // Incoming typing
// // // //   useEffect(() => {
// // // //     socket.on('typing', ({ from }) => {
// // // //       setTypingUser(from);
// // // //       setTimeout(() => setTypingUser(null), 2000);
// // // //     });
// // // //     return () => socket.off('typing');
// // // //   }, []);



// // // // useEffect(() => {
// // // //   const sub = AppState.addEventListener('change', (state) => {
// // // //     console.log('AppState:', state);
// // // //     if (state === 'active') {
// // // //       if (!socket.connected) {
// // // //         socket.connect();
// // // //       }
// // // //       if (myUsername) {
// // // //         socket.emit('setUsername', myUsername);
// // // //       }
// // // //     }
// // // //   });

// // // //   return () => sub.remove();
// // // // }, [myUsername]);

// // // //   // Incoming user status
// // // //   useEffect(() => {
// // // //     socket.on('userStatus', ({ username, online }) => {
// // // //       setOnlineUsers(prev => {
// // // //         const filtered = prev.filter(u => u !== username);
// // // //         return online ? [...filtered, username] : filtered;
// // // //       });
// // // //     });
// // // //     return () => socket.off('userStatus');
// // // //   }, []);

// // // //   // Incoming message
// // // //   const handleIncomingMessage = useCallback((msg) => {
// // // //     if (!msg.id) return;

// // // //     const { from, to, message } = msg;
// // // //     const otherUser = from === myUsername ? to : from;
// // // // console.log(message)
// // // //     if (deletedUsers.includes(otherUser)) {
// // // //       console.log(`⏭️ Skipping msg from deleted user: ${otherUser}`);
// // // //       return;
// // // //     }

// // // //     setMessages(prev => {
// // // //       const exists = prev.some(m => m.id === msg.id);
// // // //       if (exists) return prev;
// // // //       const updated = [...prev, msg];
// // // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });

// // // //     setChatList(prev => {
// // // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // // //       let updated;
// // // //       if (index !== -1) {
// // // //         updated = [...prev];
// // // //         updated[index] = {
// // // //           ...updated[index],
// // // //           lastMessage: message,
// // // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // // //         };
// // // //         const [moved] = updated.splice(index, 1);
// // // //         updated.unshift(moved);
// // // //       } else {
// // // //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// // // //       }
// // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });
// // // //   }, [myUsername, deletedUsers]);

// // // //   useEffect(() => {
// // // //     if (!myUsername) return;
// // // //     socket.on('privateMessage', handleIncomingMessage);
// // // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // // //   }, [myUsername, handleIncomingMessage]);

// // // //   // Incoming seen
// // // //   useEffect(() => {
// // // //     socket.on('messageSeen', ({ ids }) => {
// // // //       setMessages(prev => {
// // // //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// // // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // //         return updated;
// // // //       });
// // // //     });
// // // //     return () => socket.off('messageSeen');
// // // //   }, [myUsername]);

// // // //   // Send message
// // // //   const sendMessage = (to, message) => {
// // // //     const payload = {
// // // //       id: uuidv4(),
// // // //       from: myUsername,
// // // //       to,
// // // //       message,
// // // //       timestamp: new Date().toISOString(),
// // // //       seen: false,
// // // //     };
// // // //     socket.emit('sendMessage', payload);
// // // //   };

// // // //   // Mark chat read
// // // //   const markChatAsRead = async (otherUser) => {
// // // //     setChatList(prev => {
// // // //       const updated = prev.map(item =>
// // // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // // //       );
// // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });
// // // //   };

// // // //   // Add to deleted
// // // //   const addToDeletedUsers = async (user) => {
// // // //     setDeletedUsers(prev => {
// // // //       const updated = [...prev, user];
// // // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });
// // // //   };

// // // //   // Clear all
// // // //   const clearAll = () => {
// // // //     setMyUsername('');
// // // //     setMessages([]);
// // // //     setChatList([]);
// // // //     setTypingUser(null);
// // // //     setOnlineUsers([]);
// // // //     setDeletedUsers([]);
// // // //   };

// // // //   return (
// // // //     <ChatContext.Provider value={{
// // // //       socket,
// // // //       myUsername,
// // // //       messages,
// // // //       chatList,
// // // //       typingUser,
// // // //       onlineUsers,
// // // //       deletedUsers,
// // // //       sendMessage,
// // // //       markChatAsRead,
// // // //       addToDeletedUsers,
// // // //       setMyUsername,
// // // //       clearAll,
// // // //     }}>
// // // //       {children}
// // // //     </ChatContext.Provider>
// // // //   );
// // // // };





















// // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { AppState } from 'react-native';
// // // import socket from './socket';

// // // export const ChatContext = createContext();

// // // export const ChatProvider = ({ children }) => {
// // //   const [myUsername, setMyUsername] = useState('');
// // //   const [messages, setMessages] = useState([]);
// // //   const [chatList, setChatList] = useState([]);
// // //   const [typingUser, setTypingUser] = useState(null);
// // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // //   const [deletedUsers, setDeletedUsers] = useState([]);

// // //   const uuidv4 = () =>
// // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // //       const r = Math.random() * 16 | 0;
// // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // //       return v.toString(16);
// // //     });

// // //   useEffect(() => {
// // //     const init = async () => {
// // //       if (!socket.connected) socket.connect();
// // //       const name = await AsyncStorage.getItem('username');
// // //       if (name) setMyUsername(name);
// // //     };
// // //     init();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!myUsername) return;

// // //     if (!socket.connected) socket.connect();
// // //     socket.emit('setUsername', myUsername);

// // //     const loadData = async () => {
// // //       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
// // //       if (savedList) setChatList(JSON.parse(savedList));

// // //       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
// // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

// // //       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // //     };
// // //     loadData();
// // //   }, [myUsername]);

// // //   const fetchMissedMessages = async () => {
// // //     try {
// // //       const res = await fetch(`https://YOUR-SERVER-URL/api/messages?username=${myUsername}`);
// // //       const data = await res.json();

// // //       if (Array.isArray(data)) {
// // //         console.log('✅ Synced missed messages from server:', data);
// // //         setMessages(data);
// // //         await AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(data));

// // //         // Rebuild chatList
// // //         const updatedList = [];
// // //         data.forEach(msg => {
// // //           const otherUser = msg.from === myUsername ? msg.to : msg.from;
// // //           const index = updatedList.findIndex(c => c.adduser === otherUser);
// // //           if (index !== -1) {
// // //             updatedList[index].lastMessage = msg.message;
// // //           } else {
// // //             updatedList.push({
// // //               adduser: otherUser,
// // //               lastMessage: msg.message,
// // //               unreadCount: msg.from === myUsername ? 0 : 1,
// // //             });
// // //           }
// // //         });
// // //         setChatList(updatedList);
// // //         await AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updatedList));
// // //       }
// // //     } catch (err) {
// // //       console.error('❌ Failed to fetch missed messages:', err);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     const handleAppStateChange = async (state) => {
// // //       console.log('📲 AppState:', state);
// // //       if (state === 'active') {
// // //         console.log('✅ App active - reconnect if needed');
// // //         if (!socket.connected) {
// // //           socket.connect();
// // //         }
// // //         if (myUsername) {
// // //           socket.emit('setUsername', myUsername);
// // //           await fetchMissedMessages();
// // //         }
// // //       }
// // //     };

// // //     const sub = AppState.addEventListener('change', handleAppStateChange);
// // //     return () => sub.remove();
// // //   }, [myUsername]);

// // //   useEffect(() => {
// // //     socket.on('typing', ({ from }) => {
// // //       setTypingUser(from);
// // //       setTimeout(() => setTypingUser(null), 2000);
// // //     });
// // //     return () => socket.off('typing');
// // //   }, []);

// // //   useEffect(() => {
// // //     socket.on('userStatus', ({ username, online }) => {
// // //       setOnlineUsers(prev => {
// // //         const filtered = prev.filter(u => u !== username);
// // //         return online ? [...filtered, username] : filtered;
// // //       });
// // //     });
// // //     return () => socket.off('userStatus');
// // //   }, []);

// // //   const handleIncomingMessage = useCallback((msg) => {
// // //     if (!msg.id) return;

// // //     const { from, to, message } = msg;
// // //     const otherUser = from === myUsername ? to : from;
// // //     console.log(message);

// // //     if (deletedUsers.includes(otherUser)) {
// // //       console.log(`⏭️ Skipping msg from deleted user: ${otherUser}`);
// // //       return;
// // //     }

// // //     setMessages(prev => {
// // //       const exists = prev.some(m => m.id === msg.id);
// // //       if (exists) return prev;
// // //       const updated = [...prev, msg];
// // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });

// // //     setChatList(prev => {
// // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // //       let updated;
// // //       if (index !== -1) {
// // //         updated = [...prev];
// // //         updated[index] = {
// // //           ...updated[index],
// // //           lastMessage: message,
// // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // //         };
// // //         const [moved] = updated.splice(index, 1);
// // //         updated.unshift(moved);
// // //       } else {
// // //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// // //       }
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   }, [myUsername, deletedUsers]);

// // //   useEffect(() => {
// // //     if (!myUsername) return;
// // //     socket.on('privateMessage', handleIncomingMessage);
// // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // //   }, [myUsername, handleIncomingMessage]);

// // //   useEffect(() => {
// // //     socket.on('messageSeen', ({ ids }) => {
// // //       setMessages(prev => {
// // //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //         return updated;
// // //       });
// // //     });
// // //     return () => socket.off('messageSeen');
// // //   }, [myUsername]);

// // //   const sendMessage = (to, message) => {
// // //     const payload = {
// // //       id: uuidv4(),
// // //       from: myUsername,
// // //       to,
// // //       message,
// // //       timestamp: new Date().toISOString(),
// // //       seen: false,
// // //     };
// // //     socket.emit('sendMessage', payload);
// // //   };

// // //   const markChatAsRead = async (otherUser) => {
// // //     setChatList(prev => {
// // //       const updated = prev.map(item =>
// // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // //       );
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   const addToDeletedUsers = async (user) => {
// // //     setDeletedUsers(prev => {
// // //       const updated = [...prev, user];
// // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   const clearAll = () => {
// // //     setMyUsername('');
// // //     setMessages([]);
// // //     setChatList([]);
// // //     setTypingUser(null);
// // //     setOnlineUsers([]);
// // //     setDeletedUsers([]);
// // //   };

// // //   return (
// // //     <ChatContext.Provider value={{
// // //       socket,
// // //       myUsername,
// // //       messages,
// // //       chatList,
// // //       typingUser,
// // //       onlineUsers,
// // //       deletedUsers,
// // //       sendMessage,
// // //       markChatAsRead,
// // //       addToDeletedUsers,
// // //       setMyUsername,
// // //       clearAll,
// // //     }}>
// // //       {children}
// // //     </ChatContext.Provider>
// // //   );
// // // };
















// // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { AppState } from 'react-native';
// // // import socket from './socket';

// // // export const ChatContext = createContext();

// // // export const ChatProvider = ({ children }) => {
// // //   const [myUsername, setMyUsername] = useState('');
// // //   const [messages, setMessages] = useState([]);
// // //   const [chatList, setChatList] = useState([]);
// // //   const [typingUser, setTypingUser] = useState(null);
// // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // //   const [deletedUsers, setDeletedUsers] = useState([]);

// // //   const uuidv4 = () =>
// // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // //       const r = Math.random() * 16 | 0;
// // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // //       return v.toString(16);
// // //     });

// // //   useEffect(() => {
// // //     const init = async () => {
// // //       if (!socket.connected) socket.connect();
// // //       const name = await AsyncStorage.getItem('username');
// // //       if (name) setMyUsername(name);
// // //     };
// // //     init();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!myUsername) return;

// // //     if (!socket.connected) socket.connect();
// // //     socket.emit('setUsername', myUsername);

// // //     const loadData = async () => {
// // //       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
// // //       if (savedList) setChatList(JSON.parse(savedList));

// // //       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
// // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

// // //       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // //     };
// // //     loadData();
// // //   }, [myUsername]);

// // //   const fetchMissedMessages = async () => {
// // //     try {
// // //       const res = await fetch(`https://YOUR-SERVER-URL/api/messages?username=${myUsername}`);
// // //       const data = await res.json();

// // //       if (Array.isArray(data)) {
// // //         console.log('✅ Synced missed messages from server:', data);
// // //         setMessages(data);
// // //         await AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(data));

// // //         // ✅ Merge missed messages with chatList:
// // //         const updatedList = [];
// // //         data.forEach(msg => {
// // //           const otherUser = msg.from === myUsername ? msg.to : msg.from;
// // //           const index = updatedList.findIndex(c => c.adduser === otherUser);
// // //           if (index !== -1) {
// // //             updatedList[index].lastMessage = msg.message;
// // //           } else {
// // //             updatedList.push({
// // //               adduser: otherUser,
// // //               lastMessage: msg.message,
// // //               unreadCount: msg.from === myUsername ? 0 : 1,
// // //             });
// // //           }
// // //         });

// // //         // ✅ Remove deleted users if they sent message
// // //         let savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // //         savedDeleted = savedDeleted ? JSON.parse(savedDeleted) : [];
// // //         const activeUsers = updatedList.map(u => u.adduser);
// // //         const newDeleted = savedDeleted.filter(u => !activeUsers.includes(u));
// // //         setDeletedUsers(newDeleted);
// // //         await AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(newDeleted));

// // //         setChatList(updatedList);
// // //         await AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updatedList));
// // //       }
// // //     } catch (err) {
// // //       console.error('❌ Failed to fetch missed messages:', err);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     const handleAppStateChange = async (state) => {
// // //       if (state === 'active') {
// // //         if (!socket.connected) socket.connect();
// // //         if (myUsername) {
// // //           socket.emit('setUsername', myUsername);
// // //           await fetchMissedMessages();
// // //         }
// // //       }
// // //     };

// // //     const sub = AppState.addEventListener('change', handleAppStateChange);
// // //     return () => sub.remove();
// // //   }, [myUsername]);

// // //   useEffect(() => {
// // //     socket.on('typing', ({ from }) => {
// // //       setTypingUser(from);
// // //       setTimeout(() => setTypingUser(null), 2000);
// // //     });
// // //     return () => socket.off('typing');
// // //   }, []);

// // //   useEffect(() => {
// // //     socket.on('userStatus', ({ username, online }) => {
// // //       setOnlineUsers(prev => {
// // //         const filtered = prev.filter(u => u !== username);
// // //         return online ? [...filtered, username] : filtered;
// // //       });
// // //     });
// // //     return () => socket.off('userStatus');
// // //   }, []);

// // //   const handleIncomingMessage = useCallback((msg) => {
// // //     if (!msg.id) return;

// // //     const { from, to, message } = msg;
// // //     const otherUser = from === myUsername ? to : from;

// // //     if (deletedUsers.includes(otherUser)) {
// // //       console.log(`⏭️ Skipping msg from deleted user: ${otherUser}`);
// // //       return;
// // //     }

// // //     setMessages(prev => {
// // //       const exists = prev.some(m => m.id === msg.id);
// // //       if (exists) return prev;
// // //       const updated = [...prev, msg];
// // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });

// // //     setChatList(prev => {
// // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // //       let updated;
// // //       if (index !== -1) {
// // //         updated = [...prev];
// // //         updated[index] = {
// // //           ...updated[index],
// // //           lastMessage: message,
// // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // //         };
// // //         const [moved] = updated.splice(index, 1);
// // //         updated.unshift(moved);
// // //       } else {
// // //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// // //       }
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   }, [myUsername, deletedUsers]);

// // //   useEffect(() => {
// // //     if (!myUsername) return;
// // //     socket.on('privateMessage', handleIncomingMessage);
// // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // //   }, [myUsername, handleIncomingMessage]);

// // //   const markChatAsRead = async (otherUser) => {
// // //     setChatList(prev => {
// // //       const updated = prev.map(item =>
// // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // //       );
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   const clearAll = () => {
// // //     setMyUsername('');
// // //     setMessages([]);
// // //     setChatList([]);
// // //     setTypingUser(null);
// // //     setOnlineUsers([]);
// // //     setDeletedUsers([]);
// // //   };

// // //   return (
// // //     <ChatContext.Provider value={{
// // //       socket,
// // //       myUsername,
// // //       messages,
// // //       chatList,
// // //       typingUser,
// // //       onlineUsers,
// // //       deletedUsers,
// // //       markChatAsRead,
// // //       setMyUsername,
// // //       clearAll,
// // //       setMessages,
// // //     }}>
// // //       {children}
// // //     </ChatContext.Provider>
// // //   );
// // // };

























// // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import socket from './socket';

// // // export const ChatContext = createContext();

// // // export const ChatProvider = ({ children }) => {
// // //   const [myUsername, setMyUsername] = useState('');
// // //   const [messages, setMessages] = useState([]);
// // //   const [chatList, setChatList] = useState([]);
// // //   const [typingUser, setTypingUser] = useState(null);
// // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // //   const [deletedUsers, setDeletedUsers] = useState([]);

// // //   const uuidv4 = () =>
// // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // //       const r = Math.random() * 16 | 0;
// // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // //       return v.toString(16);
// // //     });

// // //   useEffect(() => {
// // //     const init = async () => {
// // //       if (!socket.connected) socket.connect();
// // //       const name = await AsyncStorage.getItem('username');
// // //       if (name) setMyUsername(name);
// // //     };
// // //     init();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!myUsername) return;

// // //     if (!socket.connected) socket.connect();
// // //     socket.emit('setUsername', myUsername);

// // //     const loadData = async () => {
// // //       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
// // //       if (savedList) setChatList(JSON.parse(savedList));

// // //       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
// // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

// // //       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
// // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // //     };
// // //     loadData();
// // //   }, [myUsername]);

// // //   useEffect(() => {
// // //     socket.on('typing', ({ from }) => {
// // //       setTypingUser(from);
// // //       setTimeout(() => setTypingUser(null), 2000);
// // //     });
// // //     return () => socket.off('typing');
// // //   }, []);

// // //   useEffect(() => {
// // //     socket.on('userStatus', ({ username, online }) => {
// // //       setOnlineUsers(prev => {
// // //         const filtered = prev.filter(u => u !== username);
// // //         return online ? [...filtered, username] : filtered;
// // //       });
// // //     });
// // //     return () => socket.off('userStatus');
// // //   }, []);

// // //   const handleIncomingMessage = useCallback((msg) => {
// // //     if (!msg.id) return;

// // //     const { from, to, message } = msg;
// // //     const otherUser = from === myUsername ? to : from;

// // //     if (deletedUsers.includes(otherUser)) {
// // //       console.log(`Skipping msg from deleted user: ${otherUser}`);
// // //       return;
// // //     }

// // //     setMessages(prev => {
// // //       const exists = prev.some(m => m.id === msg.id);
// // //       if (exists) return prev;
// // //       const updated = [...prev, msg];
// // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });

// // //     setChatList(prev => {
// // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // //       let updated;
// // //       if (index !== -1) {
// // //         updated = [...prev];
// // //         updated[index] = {
// // //           ...updated[index],
// // //           lastMessage: message,
// // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // //         };
// // //         const [moved] = updated.splice(index, 1);
// // //         updated.unshift(moved);
// // //       } else {
// // //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// // //       }
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   }, [myUsername, deletedUsers]);

// // //   useEffect(() => {
// // //     if (!myUsername) return;
// // //     socket.on('privateMessage', handleIncomingMessage);
// // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // //   }, [myUsername, handleIncomingMessage]);

// // //   useEffect(() => {
// // //     socket.on('messageSeen', ({ ids }) => {
// // //       setMessages(prev => {
// // //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //         return updated;
// // //       });
// // //     });
// // //     return () => socket.off('messageSeen');
// // //   }, [myUsername]);

// // //   const sendMessage = (to, message) => {
// // //     const payload = {
// // //       id: uuidv4(),
// // //       from: myUsername,
// // //       to,
// // //       message,
// // //       timestamp: new Date().toISOString(),
// // //       seen: false,
// // //     };
// // //     socket.emit('sendMessage', payload);
// // //   };

// // //   const markChatAsRead = async (otherUser) => {
// // //     setChatList(prev => {
// // //       const updated = prev.map(item =>
// // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // //       );
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   const addToDeletedUsers = async (user) => {
// // //     setDeletedUsers(prev => {
// // //       const updated = [...prev, user];
// // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   const clearAll = () => {
// // //     setMyUsername('');
// // //     setMessages([]);
// // //     setChatList([]);
// // //     setTypingUser(null);
// // //     setOnlineUsers([]);
// // //     setDeletedUsers([]);
// // //   };

// // //   return (
// // //     <ChatContext.Provider value={{
// // //       socket,
// // //       myUsername,
// // //       messages,
// // //       chatList,
// // //       typingUser,
// // //       onlineUsers,
// // //       deletedUsers,
// // //       sendMessage,
// // //       markChatAsRead,
// // //       addToDeletedUsers,
// // //       setMyUsername,
     
// // //       clearAll,
// // //     }}>
// // //       {children}
// // //     </ChatContext.Provider>
// // //   );
// // // };
















// // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { AppState } from 'react-native';
// // import socket from './socket';

// // export const ChatContext = createContext();

// // export const ChatProvider = ({ children }) => {
// //   const [myUsername, setMyUsername] = useState('');
// //   const [messages, setMessages] = useState([]);
// //   const [chatList, setChatList] = useState([]);
// //   const [typingUser, setTypingUser] = useState(null);
// //   const [onlineUsers, setOnlineUsers] = useState([]);
// //   const [deletedUsers, setDeletedUsers] = useState([]);

// //   const uuidv4 = () =>
// //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// //       const r = Math.random() * 16 | 0;
// //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// //       return v.toString(16);
// //     });

// //   useEffect(() => {
// //     const init = async () => {
// //       if (!socket.connected) socket.connect();
// //       const name = await AsyncStorage.getItem('username');
// //       if (name) setMyUsername(name);
// //     };
// //     init();
// //   }, []);

// //   useEffect(() => {
// //     if (!myUsername) return;

// //     if (!socket.connected) socket.connect();
// //     socket.emit('setUsername', myUsername);

// //     const loadData = async () => {
// //       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
// //         AsyncStorage.getItem(`chatlist_${myUsername}`),
// //         AsyncStorage.getItem(`messages_${myUsername}`),
// //         AsyncStorage.getItem(`deleted_${myUsername}`)
// //       ]);
// //       if (savedList) setChatList(JSON.parse(savedList));
// //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// //     };
// //     loadData();
// //   }, [myUsername]);

// //   const fetchMissedMessages = async () => {
// //     try {
// //       const res = await fetch(`https://YOUR_SERVER_URL/api/messages?username=${myUsername}`);
// //       const data = await res.json();
// //       if (Array.isArray(data)) {
// //         console.log('✅ Synced missed messages:', data);
// //         setMessages(data);
// //         await AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(data));

// //         const updatedList = [];
// //         data.forEach(msg => {
// //           const otherUser = msg.from === myUsername ? msg.to : msg.from;
// //           const index = updatedList.findIndex(c => c.adduser === otherUser);
// //           if (index !== -1) {
// //             updatedList[index].lastMessage = msg.message;
// //           } else {
// //             updatedList.push({
// //               adduser: otherUser,
// //               lastMessage: msg.message,
// //               unreadCount: msg.from === myUsername ? 0 : 1,
// //             });
// //           }
// //         });
// //         setChatList(updatedList);
// //         await AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updatedList));
// //       }
// //     } catch (err) {
// //       console.error('❌ Failed to sync missed:', err);
// //     }
// //   };

// //   useEffect(() => {
// //     const handleAppStateChange = async (state) => {
// //       if (state === 'active') {
// //         console.log('✅ App active → reconnecting...');
// //         if (!socket.connected) socket.connect();
// //         if (myUsername) {
// //           socket.emit('setUsername', myUsername);
// //           await fetchMissedMessages();
// //         }
// //       }
// //     };
// //     const sub = AppState.addEventListener('change', handleAppStateChange);
// //     return () => sub.remove();
// //   }, [myUsername]);

// //   useEffect(() => {
// //     socket.on('typing', ({ from }) => {
// //       setTypingUser(from);
// //       setTimeout(() => setTypingUser(null), 2000);
// //     });
// //     return () => socket.off('typing');
// //   }, []);

// //   useEffect(() => {
// //     socket.on('userStatus', ({ username, online }) => {
// //       setOnlineUsers(prev => {
// //         const filtered = prev.filter(u => u !== username);
// //         return online ? [...filtered, username] : filtered;
// //       });
// //     });
// //     return () => socket.off('userStatus');
// //   }, []);

// //   const handleIncomingMessage = useCallback((msg) => {
// //     if (!msg.id) return;

// //     const { from, to, message } = msg;
// //     const otherUser = from === myUsername ? to : from;

// //     if (deletedUsers.includes(otherUser)) {
// //       console.log(`🗑️ Skipping deleted user message: ${otherUser}`);
// //       return;
// //     }

// //     setMessages(prev => {
// //       if (prev.some(m => m.id === msg.id)) return prev;
// //       const updated = [...prev, msg];
// //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });

// //     setChatList(prev => {
// //       const index = prev.findIndex(c => c.adduser === otherUser);
// //       let updated;
// //       if (index !== -1) {
// //         updated = [...prev];
// //         updated[index] = {
// //           ...updated[index],
// //           lastMessage: message,
// //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// //         };
// //         const [moved] = updated.splice(index, 1);
// //         updated.unshift(moved);
// //       } else {
// //         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
// //       }
// //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });
// //   }, [myUsername, deletedUsers]);

// //   useEffect(() => {
// //     if (!myUsername) return;
// //     socket.on('privateMessage', handleIncomingMessage);
// //     return () => socket.off('privateMessage', handleIncomingMessage);
// //   }, [myUsername, handleIncomingMessage]);

// //   useEffect(() => {
// //     socket.on('messageSeen', ({ ids }) => {
// //       setMessages(prev => {
// //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// //         return updated;
// //       });
// //     });
// //     return () => socket.off('messageSeen');
// //   }, [myUsername]);

// //   const sendMessage = (to, message) => {
// //     const payload = {
// //       id: uuidv4(),
// //       from: myUsername,
// //       to,
// //       message,
// //       timestamp: new Date().toISOString(),
// //       seen: false,
// //     };
// //     socket.emit('sendMessage', payload);
// //   };

// //   const markChatAsRead = async (otherUser) => {
// //     setChatList(prev => {
// //       const updated = prev.map(item =>
// //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// //       );
// //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });
// //   };

// //   const addToDeletedUsers = async (user) => {
// //     setDeletedUsers(prev => {
// //       const updated = prev.includes(user) ? prev : [...prev, user];
// //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });
// //   };

// //   const clearAll = () => {
// //     setMyUsername('');
// //     setMessages([]);
// //     setChatList([]);
// //     setTypingUser(null);
// //     setOnlineUsers([]);
// //     setDeletedUsers([]);
// //   };

// //   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

// //   return (
// //     <ChatContext.Provider value={{
// //       socket,
// //       myUsername,
// //       messages,
// //       visibleChats,  // ✅ Only visible!
// //       typingUser,
// //       onlineUsers,
// //       deletedUsers,
// //       sendMessage,
// //       markChatAsRead,
// //       addToDeletedUsers,
// //       setMyUsername,
// //       clearAll,
// //     }}>
// //       {children}
// //     </ChatContext.Provider>
// //   );
// // };





// // current code



// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AppState } from 'react-native';
// import socket from './socket'; // ✅ Socket.IO client instance

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [deletedUsers, setDeletedUsers] = useState([]);
//   const [isPremium, setIsPremium] = useState(false); // ✅ NEW
//  const [PremiumExpiry,setPremiumExpiry]= useState()




//   const uuidv4 = () =>
//     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
//       const r = Math.random() * 16 | 0;
//       const v = c === 'x' ? r : (r & 0x3 | 0x8);
//       return v.toString(16);
//     });

//   // ✅ First time: Connect + Get username
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) setMyUsername(name);
//     };
//     init();
//   }, []);

//   // ✅ On username available: Register & Load local storage
//   useEffect(() => {
//     if (!myUsername) return;

//     if (!socket.connected) socket.connect();
//     socket.emit('setUsername', myUsername);

//     const loadLocal = async () => {
//       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
//         AsyncStorage.getItem(`chatlist_${myUsername}`),
//         AsyncStorage.getItem(`messages_${myUsername}`),
//         AsyncStorage.getItem(`deleted_${myUsername}`)
//       ]);
//       if (savedList) setChatList(JSON.parse(savedList));
//       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
//     };
//     loadLocal();
//   }, [myUsername]);

//   // ✅ Handle app state: When app comes active → reconnect → server sends pending if any
//   useEffect(() => {
//     const handleState = (state) => {
//       if (state === 'active') {
//         if (!socket.connected) socket.connect();
//         if (myUsername) {
//           socket.emit('setUsername', myUsername);
//         }
//       }
//     };
//     const sub = AppState.addEventListener('change', handleState);
//     return () => sub.remove();
//   }, [myUsername]);

//   // ✅ Handle typing event
//   useEffect(() => {
//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });
//     return () => socket.off('typing');
//   }, []);

//   // ✅ Handle online/offline status of other users
//   useEffect(() => {
//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers(prev => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });
//     return () => socket.off('userStatus');
//   }, []);

//   // ✅ Core: Handle new/pending message from server
//   const handleIncomingMessage = useCallback((msg) => {
//     if (!msg.id) return;

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     if (deletedUsers.includes(otherUser)) return;

//     // 👉 Add to messages if new
//     setMessages(prev => {
//       if (prev.some(m => m.id === msg.id)) return prev;
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // 👉 Update chatlist
//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === otherUser);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   }, [myUsername, deletedUsers]);

//   // ✅ Listen for private messages (live OR pending)
//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleIncomingMessage);
//     return () => socket.off('privateMessage', handleIncomingMessage);
//   }, [myUsername, handleIncomingMessage]);

//   // ✅ Handle seen events
//   useEffect(() => {
//     socket.on('messageSeen', ({ ids }) => {
//       setMessages(prev => {
//         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });
//     });
//     return () => socket.off('messageSeen');
//   }, [myUsername]);

//   // ✅ Send message → server handles delivery/storage
//   const sendMessage = (to, message) => {
//     const payload = {
//       id: uuidv4(),
//       from: myUsername,
//       to,
//       message,
//       timestamp: new Date().toISOString(),
//       seen: false,
//     };
//     socket.emit('sendMessage', payload);
//   };

//   // ✅ Mark chat as read (reset unread count)
//   const markChatAsRead = async (otherUser) => {
//     setChatList(prev => {
//       const updated = prev.map(item =>
//         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
//       );
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   // ✅ Delete user chat
//   const addToDeletedUsers = async (user) => {
//     setDeletedUsers(prev => {
//       const updated = prev.includes(user) ? prev : [...prev, user];
//       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   // ✅ Reset all (logout)
//   const clearAll = async() => {
//     setMyUsername('');
//     setMessages([]);
//     setChatList([]);
//     setTypingUser(null);
//     setOnlineUsers([]);
//     setDeletedUsers([]);
//      setIsPremium(false); // ✅ RESET premium on logout
//     await AsyncStorage.removeItem('isPremium');
//   };


//  const updatePremium = async (status, expiryDate) => {
//   setIsPremium(status);

//   await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');

//   if (status && expiryDate) {
//     await AsyncStorage.setItem('prfemiumExpiry', expiryDate);
//     setPremiumExpiry(expiryDate);
//   } else {
//     await AsyncStorage.removeItem('prfemiumExpiry');
//     setPremiumExpiry(null);
//   }
// };


//   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       visibleChats,
//       typingUser,
//       onlineUsers,
//       deletedUsers,
//       sendMessage,
//       markChatAsRead,
//       addToDeletedUsers,
//       setMyUsername,
//       clearAll,
//       isPremium, 
//       updatePremium,
//       PremiumExpiry
      
//       // ✅ EXPOSE premium state
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };





// // today





import { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import socket from './socket'; // ✅ Socket.IO client instance

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [myUsername, setMyUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [chatList, setChatList] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [deletedUsers, setDeletedUsers] = useState([]);
  const [isPremium, setIsPremium] = useState(false); 
  const [PremiumExpiry, setPremiumExpiry] = useState();

  // ✅ UUID
  const uuidv4 = () =>
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });

  // ✅ First time: Connect + Get username
  useEffect(() => {
    const init = async () => {
      if (!socket.connected) socket.connect();
      const name = await AsyncStorage.getItem('username');
      if (name) setMyUsername(name);
    };
    init();
  }, []);

  // ✅ On username available: Register & Load local storage
  useEffect(() => {
    if (!myUsername) return;

    if (!socket.connected) socket.connect();
    socket.emit('setUsername', myUsername);

    const loadLocal = async () => {
      const [savedList, savedMsgs, savedDeleted] = await Promise.all([
        AsyncStorage.getItem(`chatlist_${myUsername}`),
        AsyncStorage.getItem(`messages_${myUsername}`),
        AsyncStorage.getItem(`deleted_${myUsername}`)
      ]);
      if (savedList) setChatList(JSON.parse(savedList));
      if (savedMsgs) setMessages(JSON.parse(savedMsgs));
      if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
    };
    loadLocal();
  }, [myUsername]);

  // ✅ Handle app state
  useEffect(() => {
    const handleState = (state) => {
      if (state === 'active') {
        if (!socket.connected) socket.connect();
        if (myUsername) {
          socket.emit('setUsername', myUsername);
        }
      }
    };
    const sub = AppState.addEventListener('change', handleState);
    return () => sub.remove();
  }, [myUsername]);

  // ✅ Typing event
  useEffect(() => {
    socket.on('typing', ({ from }) => {
      setTypingUser(from);
      setTimeout(() => setTypingUser(null), 2000);
    });
    return () => socket.off('typing');
  }, []);

  // ✅ Online/offline
  useEffect(() => {
    socket.on('userStatus', ({ username, online }) => {
      setOnlineUsers(prev => {
        const filtered = prev.filter(u => u !== username);
        return online ? [...filtered, username] : filtered;
      });
    });
    return () => socket.off('userStatus');
  }, []);

  // ✅ Handle incoming message
  const handleIncomingMessage = useCallback((msg) => {
    if (!msg.id) return;

    const { from, to, message, type } = msg;
    const otherUser = from === myUsername ? to : from;

    if (deletedUsers.includes(otherUser)) return;

    // 👉 Save in messages
    setMessages(prev => {
      if (prev.some(m => m.id === msg.id)) return prev;
      const updated = [...prev, msg];
      AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
      return updated;
    });

    // 👉 Update chatlist
    setChatList(prev => {
      const index = prev.findIndex(c => c.adduser === otherUser);
      let updated;
      if (index !== -1) {
        updated = [...prev];
        updated[index] = {
          ...updated[index],
          lastMessage: type === "image" ? "📷 Photo" : message,  // <<<<<< show preview
          unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
        };
        const [moved] = updated.splice(index, 1);
        updated.unshift(moved);
      } else {
        updated = [
          { adduser: otherUser, lastMessage: type === "image" ? "📷 Photo" : message, unreadCount: from === myUsername ? 0 : 1 },
          ...prev,
        ];
      }
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  }, [myUsername, deletedUsers]);

  // ✅ Listen
  useEffect(() => {
    if (!myUsername) return;
    socket.on('privateMessage', handleIncomingMessage);
    return () => socket.off('privateMessage', handleIncomingMessage);
  }, [myUsername, handleIncomingMessage]);

  // ✅ Seen event
  useEffect(() => {
    socket.on('messageSeen', ({ ids }) => {
      setMessages(prev => {
        const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
        AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
        return updated;
      });
    });
    return () => socket.off('messageSeen');
  }, [myUsername]);

  // ✅ Send message
  const sendMessage = (to, message, type = "text") => {
    const payload = {
      id: uuidv4(),
      from: myUsername,
      to,
      message,
      type,        // <<<<<< added
      timestamp: new Date().toISOString(),
      seen: false,
    };
    socket.emit('sendMessage', payload);
    handleIncomingMessage(payload); // <<<<<< add local instantly
  };

  // ✅ Mark as read
  const markChatAsRead = async (otherUser) => {
    setChatList(prev => {
      const updated = prev.map(item =>
        item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
      );
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  };

  // ✅ Delete chat
  const addToDeletedUsers = async (user) => {
    setDeletedUsers(prev => {
      const updated = prev.includes(user) ? prev : [...prev, user];
      AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  };

  // ✅ Logout
  const clearAll = async() => {
    setMyUsername('');
    setMessages([]);
    setChatList([]);
    setTypingUser(null);
    setOnlineUsers([]);
    setDeletedUsers([]);
    setIsPremium(false); 
    await AsyncStorage.removeItem('isPremium');
  };

  const updatePremium = async (status, expiryDate) => {
    setIsPremium(status);
    await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
    if (status && expiryDate) {
      await AsyncStorage.setItem('prfemiumExpiry', expiryDate);
      setPremiumExpiry(expiryDate);
    } else {
      await AsyncStorage.removeItem('prfemiumExpiry');
      setPremiumExpiry(null);
    }
  };

  const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

  return (
    <ChatContext.Provider value={{
      socket,
      myUsername,
      messages,
      visibleChats,
      typingUser,
      onlineUsers,
      deletedUsers,
      sendMessage,       // <<<<<< supports image now
      markChatAsRead,
      addToDeletedUsers,
      setMyUsername,
      clearAll,
      isPremium, 
      updatePremium,
      PremiumExpiry
    }}>
      {children}
    </ChatContext.Provider>
  );
};
