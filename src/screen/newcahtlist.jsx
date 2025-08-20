// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const chatlistnew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // // //   const { socket, messagess, chatlistUpdated } = useContext(ChatContext); // ✅ नया flag भी लिया

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('loging');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // ✅ Local से उठा
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // ✅ Fresh list
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));

// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // ✅ Socket से नया msg आए → storage से उठा ले
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username) return;

// // // // // // // // // // // // //     const updateFromStorage = async () => {
// // // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     updateFromStorage();
// // // // // // // // // // // // //   }, [chatlistUpdated]);

// // // // // // // // // // // // //   // ✅ Msg आया → storage भी सही कर
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messagess.length === 0) return;

// // // // // // // // // // // // //     const latest = messagess[messagess.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // अगर वही chat खुला है → unread count 0 ही रहे
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );

// // // // // // // // // // // // //         // Top पर लाओ
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];

// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messagess]);

// // // // // // // // // // // // //   // ✅ Back from ChatRoom → clear unread
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (route?.params?.item && route?.params?.lastMessage) {
// // // // // // // // // // // // //       const { item, lastMessage } = route.params;

// // // // // // // // // // // // //       setUsers(prev => {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === item
// // // // // // // // // // // // //             ? { ...u, lastMessage, unreadCount: 0 }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //         return updated;
// // // // // // // // // // // // //       });
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   }, [route?.params?.item, route?.params?.lastMessage]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     // Alert.alert(JSON.stringify(username))
// // // // // // // // // // // // //     // unread count reset
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       lastMessage: item.lastMessage,

// // // // // // // // // // // // //      username:username
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.77.54.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default chatlistnew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });










// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();

// // // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // // //     console.log('this is cahtlist',messages)
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // Local list
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // Fresh list from server
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // 👉 Whenever new message arrives — update chat list
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // Same chat room open => skip unread
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       username: username,
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });





















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused(); // ✅ hook le

// // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };
// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   const loadChatList = async () => {
// // // // // // // // // // // //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     setChatlistUpdated(false);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //     loadChatList();
// // // // // // // // // // // //   }
// // // // // // // // // // // // }, [isFocused, chatlistUpdated]);
// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Jab bhi screen focused ho — local chatlist reload karo
// // // // // // // // // // // //   // useEffect(() => {
// // // // // // // // // // // //   //   const refresh = async () => {
// // // // // // // // // // // //   //     if (!username) return;
// // // // // // // // // // // //   //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //   //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //   //   };
// // // // // // // // // // // //   //   if (isFocused) {
// // // // // // // // // // // //   //     refresh();
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // }, [isFocused, username]);
// // // // // // // // // // // //  useEffect(() => {
// // // // // // // // // // // //     const refresh = async () => {
// // // // // // // // // // // //       if (!username) return;

// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false); // ✅ reset
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       refresh();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);
// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //           : u
// // // // // // // // // // // //       )
// // // // // // // // // // // //     );

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // 🔥 B










// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const {
// // // // // // // // // // // //     socket,
// // // // // // // // // // // //     messages,
// // // // // // // // // // // //     chatlistUpdated,
// // // // // // // // // // // //     setChatlistUpdated
// // // // // // // // // // // //   } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   // ✅ Screen focus hone par chatlist refresh
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       loadChatList();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);

// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser
// // // // // // // // // // // //         ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //         : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // styles same as tere wale













// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // });






















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Alert
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {

// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     // item.unreadCount=null
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: item.avatar || `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && <Text numberOfLines={1}>{item.lastMessage}</Text>}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>

// // // // // // // // // // // // <TouchableOpacity onPress={()=>navigation.navigate('search')}>

// // // // // // // // // // // //         <Text>serach</Text>
// // // // // // // // // // // // </TouchableOpacity>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, padding: 20 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontWeight: 'bold' },
// // // // // // // // // // // //   badge: { backgroundColor: 'red', borderRadius: 10, padding: 5 },
// // // // // // // // // // // //   badgeText: { color: 'white' },
// // // // // // // // // // // //   logoutBtn: { backgroundColor: 'black', padding: 10, alignItems: 'center' },
// // // // // // // // // // // // });





































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('')
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext();

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsername(''); // username भी खाली कर दो
// // // // // // // // // // // //     setUsers([]);    // users list भी empty कर दो
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }], // navigate & reset stack
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };


// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     // यहां अपनी search screen navigate करो
// // // // // // // // // // // // navigation.navigate("search")
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //           let userna= await AsyncStorage.getItem("username")
// // // // // // // // // // // //           setnamea(userna)  
// // // // // // // // // // // //     if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



















// // // // // // // // // // // // // ChatListNew.js
// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator, StyleSheet, Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from './ChatContext';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Login' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate('Search');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     navigation.navigate('ChatRoom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });

























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // // const { messages, chatlistUpdated, setChatlistUpdated, clearAll } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll(); // ✅ context memory bhi clean
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // //   // const logout = async () => {
// // // // // // // // // // // //   //   try {
// // // // // // // // // // // //   //     await AsyncStorage.clear();
// // // // // // // // // // // //   //     setUsername('');
// // // // // // // // // // // //   //     setUsers([]);
// // // // // // // // // // // //   //     navigation.reset({
// // // // // // // // // // // //   //       index: 0,
// // // // // // // // // // // //   //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //   //     });
// // // // // // // // // // // //   //   } catch (error) {
// // // // // // // // // // // //   //     console.log('Logout Error:', error);
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate("search");
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       let userna = await AsyncStorage.getItem("username");
// // // // // // // // // // // //       setnamea(userna);
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';
// // // // // // // // // // // // import socket from '../component/socket';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll ,myUsername } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll();
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };


// // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // //     let user= async()=>{
// // // // // // // // // // // //       let na= await AsyncStorage.getItem("username")
// // // // // // // // // // // //       // Alert.alert("username",JSON.stringify(na))

  
// // // // // // // // // // // //       socket.emit("setUsername",na)
// // // // // // // // // // // //     }
// // // // // // // // // // // // user()
// // // // // // // // // // // // // Alert.alert("username",JSON.stringify(myUsername))

// // // // // // // // // // // //   }, [])
  



// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   const checkUsername = async () => {
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       // const username = await AsyncStorage.getItem("username"); // सही spelling
// // // // // // // // // // // //       // Alert.alert("username", JSON.stringify(username)); // Debug
// // // // // // // // // // // //        myUsername
// // // // // // // // // // // //       if (myUsername !== null) {
          
// // // // // // // // // // // //         Alert.alert("Yes", "Username found",JSON.stringify(myUsername));
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //    socket.emit('setUsername', username);
// // // // // // // // // // // //           // Alert.alert("Yes", "Username found: " + username);

// // // // // // // // // // // //   }
// // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // //       console.log(error);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };

// // // // // // // // // // // //   checkUsername();
// // // // // // // // // // // // }, []);


// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={{ flex: 1 }}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) return (
// // // // // // // // // // // //     <View style={styles.loader}>
// // // // // // // // // // // //       <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>
// // // // // // // // // // // //          <Text style={styles.title}>{JSON.stringify(myUsername)}</Text>

// // // // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("search")} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 70 }} />}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },

// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },

// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });









// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';


// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();
// // // // // // // // // // // //   const { chatList, myUsername, clearAll } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll();
// // // // // // // // // // // //     navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //       <Text style={styles.lastMessage}>{item.lastMessage}</Text>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //             <TouchableOpacity onPress={()=>navigation.navigate("search")}><Text>Logout</Text></TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={logout}><Text>serach</Text></TouchableOpacity>
// // // // // // // // // // // //       <Text style={styles.title}>Chats - {myUsername}</Text>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item) => item.adduser}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, padding: 20 },
// // // // // // // // // // // //   title: { fontSize: 18, marginVertical: 10 },
// // // // // // // // // // // //   item: { padding: 15, backgroundColor: '#eee', marginVertical: 5 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: 'bold' },
// // // // // // // // // // // //   lastMessage: { fontSize: 14 },
// // // // // // // // // // // //   badge: { backgroundColor: 'red', borderRadius: 12, padding: 4 },
// // // // // // // // // // // //   badgeText: { color: '#fff' },
// // // // // // // // // // // // });



















// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const chatlistnew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // // //   const { socket, messagess, chatlistUpdated } = useContext(ChatContext); // ✅ नया flag भी लिया

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('loging');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // ✅ Local से उठा
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // ✅ Fresh list
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));

// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // ✅ Socket से नया msg आए → storage से उठा ले
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username) return;

// // // // // // // // // // // // //     const updateFromStorage = async () => {
// // // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     updateFromStorage();
// // // // // // // // // // // // //   }, [chatlistUpdated]);

// // // // // // // // // // // // //   // ✅ Msg आया → storage भी सही कर
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messagess.length === 0) return;

// // // // // // // // // // // // //     const latest = messagess[messagess.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // अगर वही chat खुला है → unread count 0 ही रहे
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );

// // // // // // // // // // // // //         // Top पर लाओ
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];

// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messagess]);

// // // // // // // // // // // // //   // ✅ Back from ChatRoom → clear unread
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (route?.params?.item && route?.params?.lastMessage) {
// // // // // // // // // // // // //       const { item, lastMessage } = route.params;

// // // // // // // // // // // // //       setUsers(prev => {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === item
// // // // // // // // // // // // //             ? { ...u, lastMessage, unreadCount: 0 }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //         return updated;
// // // // // // // // // // // // //       });
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   }, [route?.params?.item, route?.params?.lastMessage]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     // Alert.alert(JSON.stringify(username))
// // // // // // // // // // // // //     // unread count reset
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       lastMessage: item.lastMessage,

// // // // // // // // // // // // //      username:username
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.77.54.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default chatlistnew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });










// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();

// // // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // // //     console.log('this is cahtlist',messages)
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // Local list
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // Fresh list from server
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // 👉 Whenever new message arrives — update chat list
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // Same chat room open => skip unread
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       username: username,
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });





















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused(); // ✅ hook le

// // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };
// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   const loadChatList = async () => {
// // // // // // // // // // // //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     setChatlistUpdated(false);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //     loadChatList();
// // // // // // // // // // // //   }
// // // // // // // // // // // // }, [isFocused, chatlistUpdated]);
// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Jab bhi screen focused ho — local chatlist reload karo
// // // // // // // // // // // //   // useEffect(() => {
// // // // // // // // // // // //   //   const refresh = async () => {
// // // // // // // // // // // //   //     if (!username) return;
// // // // // // // // // // // //   //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //   //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //   //   };
// // // // // // // // // // // //   //   if (isFocused) {
// // // // // // // // // // // //   //     refresh();
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // }, [isFocused, username]);
// // // // // // // // // // // //  useEffect(() => {
// // // // // // // // // // // //     const refresh = async () => {
// // // // // // // // // // // //       if (!username) return;

// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false); // ✅ reset
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       refresh();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);
// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //           : u
// // // // // // // // // // // //       )
// // // // // // // // // // // //     );

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // 🔥 B










// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const {
// // // // // // // // // // // //     socket,
// // // // // // // // // // // //     messages,
// // // // // // // // // // // //     chatlistUpdated,
// // // // // // // // // // // //     setChatlistUpdated
// // // // // // // // // // // //   } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   // ✅ Screen focus hone par chatlist refresh
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       loadChatList();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);

// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser
// // // // // // // // // // // //         ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //         : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // styles same as tere wale













// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // });






















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Alert
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {

// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     // item.unreadCount=null
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: item.avatar || `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && <Text numberOfLines={1}>{item.lastMessage}</Text>}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>

// // // // // // // // // // // // <TouchableOpacity onPress={()=>navigation.navigate('search')}>

// // // // // // // // // // // //         <Text>serach</Text>
// // // // // // // // // // // // </TouchableOpacity>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, padding: 20 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontWeight: 'bold' },
// // // // // // // // // // // //   badge: { backgroundColor: 'red', borderRadius: 10, padding: 5 },
// // // // // // // // // // // //   badgeText: { color: 'white' },
// // // // // // // // // // // //   logoutBtn: { backgroundColor: 'black', padding: 10, alignItems: 'center' },
// // // // // // // // // // // // });





































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('')
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext();

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsername(''); // username भी खाली कर दो
// // // // // // // // // // // //     setUsers([]);    // users list भी empty कर दो
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }], // navigate & reset stack
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };


// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     // यहां अपनी search screen navigate करो
// // // // // // // // // // // // navigation.navigate("search")
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //           let userna= await AsyncStorage.getItem("username")
// // // // // // // // // // // //           setnamea(userna)  
// // // // // // // // // // // //     if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



















// // // // // // // // // // // // // ChatListNew.js
// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator, StyleSheet, Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from './ChatContext';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Login' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate('Search');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     navigation.navigate('ChatRoom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });

























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // // const { messages, chatlistUpdated, setChatlistUpdated, clearAll } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll(); // ✅ context memory bhi clean
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // //   // const logout = async () => {
// // // // // // // // // // // //   //   try {
// // // // // // // // // // // //   //     await AsyncStorage.clear();
// // // // // // // // // // // //   //     setUsername('');
// // // // // // // // // // // //   //     setUsers([]);
// // // // // // // // // // // //   //     navigation.reset({
// // // // // // // // // // // //   //       index: 0,
// // // // // // // // // // // //   //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //   //     });
// // // // // // // // // // // //   //   } catch (error) {
// // // // // // // // // // // //   //     console.log('Logout Error:', error);
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate("search");
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       let userna = await AsyncStorage.getItem("username");
// // // // // // // // // // // //       setnamea(userna);
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll();
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'singup' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={{ flex: 1 }}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) return (
// // // // // // // // // // // //     <View style={styles.loader}>
// // // // // // // // // // // //       <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>

// // // // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("search")} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 70 }} />}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },

// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },

// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });
























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll, myUsername, socket } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll();
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'singup' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName && !socket.connected) {
// // // // // // // // // // // //         socket.connect();
// // // // // // // // // // // //         socket.emit('setUsername', savedName);
// // // // // // // // // // // //       }

// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={{ flex: 1 }}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //           {item.lastMessage}
// // // // // // // // // // // //         </Text>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading)
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>

// // // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //           style={styles.iconBtn}
// // // // // // // // // // // //         >
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // // //           <View
// // // // // // // // // // // //             style={{
// // // // // // // // // // // //               height: 1,
// // // // // // // // // // // //               backgroundColor: '#eee',
// // // // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // // // //             }}
// // // // // // // // // // // //           />
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });


















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll, myUsername, socket } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     // ✅ सब keys remove करो
// // // // // // // // // // // //     const keys = await AsyncStorage.getAllKeys();
// // // // // // // // // // // //     await AsyncStorage.multiRemove(keys);

// // // // // // // // // // // //     // ✅ Local state भी reset करो
// // // // // // // // // // // //     clearAll();

// // // // // // // // // // // //     // ✅ Navigation reset
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'singup' }],
// // // // // // // // // // // //     });

// // // // // // // // // // // //     console.log('🔑 Local storage & context cleared!');
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.warn('❌ Error clearing AsyncStorage:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };


// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName && !socket.connected) {
// // // // // // // // // // // //         socket.connect();
// // // // // // // // // // // //         socket.emit('setUsername', savedName);
// // // // // // // // // // // //       }

// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={{ flex: 1 }}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //           {item.lastMessage}
// // // // // // // // // // // //         </Text>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading)
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>

// // // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //           style={styles.iconBtn}
// // // // // // // // // // // //         >
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // // //           <View
// // // // // // // // // // // //             style={{
// // // // // // // // // // // //               height: 1,
// // // // // // // // // // // //               backgroundColor: '#eee',
// // // // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // // // //             }}
// // // // // // // // // // // //           />
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });












// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const chatlistnew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // // //   const { socket, messagess, chatlistUpdated } = useContext(ChatContext); // ✅ नया flag भी लिया

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('loging');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // ✅ Local से उठा
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // ✅ Fresh list
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));

// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // ✅ Socket से नया msg आए → storage से उठा ले
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username) return;

// // // // // // // // // // // // //     const updateFromStorage = async () => {
// // // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     updateFromStorage();
// // // // // // // // // // // // //   }, [chatlistUpdated]);

// // // // // // // // // // // // //   // ✅ Msg आया → storage भी सही कर
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messagess.length === 0) return;

// // // // // // // // // // // // //     const latest = messagess[messagess.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // अगर वही chat खुला है → unread count 0 ही रहे
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );

// // // // // // // // // // // // //         // Top पर लाओ
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];

// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messagess]);

// // // // // // // // // // // // //   // ✅ Back from ChatRoom → clear unread
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (route?.params?.item && route?.params?.lastMessage) {
// // // // // // // // // // // // //       const { item, lastMessage } = route.params;

// // // // // // // // // // // // //       setUsers(prev => {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === item
// // // // // // // // // // // // //             ? { ...u, lastMessage, unreadCount: 0 }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //         return updated;
// // // // // // // // // // // // //       });
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   }, [route?.params?.item, route?.params?.lastMessage]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     // Alert.alert(JSON.stringify(username))
// // // // // // // // // // // // //     // unread count reset
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       lastMessage: item.lastMessage,

// // // // // // // // // // // // //      username:username
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.77.54.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default chatlistnew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });










// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();

// // // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // // //     console.log('this is cahtlist',messages)
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // Local list
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // Fresh list from server
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // 👉 Whenever new message arrives — update chat list
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // Same chat room open => skip unread
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       username: username,
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });





















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused(); // ✅ hook le

// // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };
// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   const loadChatList = async () => {
// // // // // // // // // // // //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     setChatlistUpdated(false);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //     loadChatList();
// // // // // // // // // // // //   }
// // // // // // // // // // // // }, [isFocused, chatlistUpdated]);
// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Jab bhi screen focused ho — local chatlist reload karo
// // // // // // // // // // // //   // useEffect(() => {
// // // // // // // // // // // //   //   const refresh = async () => {
// // // // // // // // // // // //   //     if (!username) return;
// // // // // // // // // // // //   //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //   //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //   //   };
// // // // // // // // // // // //   //   if (isFocused) {
// // // // // // // // // // // //   //     refresh();
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // }, [isFocused, username]);
// // // // // // // // // // // //  useEffect(() => {
// // // // // // // // // // // //     const refresh = async () => {
// // // // // // // // // // // //       if (!username) return;

// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false); // ✅ reset
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       refresh();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);
// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //           : u
// // // // // // // // // // // //       )
// // // // // // // // // // // //     );

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // 🔥 B










// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const {
// // // // // // // // // // // //     socket,
// // // // // // // // // // // //     messages,
// // // // // // // // // // // //     chatlistUpdated,
// // // // // // // // // // // //     setChatlistUpdated
// // // // // // // // // // // //   } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   // ✅ Screen focus hone par chatlist refresh
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       loadChatList();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);

// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser
// // // // // // // // // // // //         ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //         : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // styles same as tere wale













// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // });






















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Alert
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {

// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     // item.unreadCount=null
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: item.avatar || `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && <Text numberOfLines={1}>{item.lastMessage}</Text>}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>

// // // // // // // // // // // // <TouchableOpacity onPress={()=>navigation.navigate('search')}>

// // // // // // // // // // // //         <Text>serach</Text>
// // // // // // // // // // // // </TouchableOpacity>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, padding: 20 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontWeight: 'bold' },
// // // // // // // // // // // //   badge: { backgroundColor: 'red', borderRadius: 10, padding: 5 },
// // // // // // // // // // // //   badgeText: { color: 'white' },
// // // // // // // // // // // //   logoutBtn: { backgroundColor: 'black', padding: 10, alignItems: 'center' },
// // // // // // // // // // // // });





































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('')
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext();

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsername(''); // username भी खाली कर दो
// // // // // // // // // // // //     setUsers([]);    // users list भी empty कर दो
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }], // navigate & reset stack
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };


// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     // यहां अपनी search screen navigate करो
// // // // // // // // // // // // navigation.navigate("search")
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //           let userna= await AsyncStorage.getItem("username")
// // // // // // // // // // // //           setnamea(userna)  
// // // // // // // // // // // //     if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



















// // // // // // // // // // // // // ChatListNew.js
// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator, StyleSheet, Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from './ChatContext';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Login' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate('Search');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     navigation.navigate('ChatRoom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });

























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // // const { messages, chatlistUpdated, setChatlistUpdated, clearAll } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll(); // ✅ context memory bhi clean
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // //   // const logout = async () => {
// // // // // // // // // // // //   //   try {
// // // // // // // // // // // //   //     await AsyncStorage.clear();
// // // // // // // // // // // //   //     setUsername('');
// // // // // // // // // // // //   //     setUsers([]);
// // // // // // // // // // // //   //     navigation.reset({
// // // // // // // // // // // //   //       index: 0,
// // // // // // // // // // // //   //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //   //     });
// // // // // // // // // // // //   //   } catch (error) {
// // // // // // // // // // // //   //     console.log('Logout Error:', error);
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate("search");
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       let userna = await AsyncStorage.getItem("username");
// // // // // // // // // // // //       setnamea(userna);
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });
































// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const chatlistnew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // // //   const { socket, messagess, chatlistUpdated } = useContext(ChatContext); // ✅ नया flag भी लिया

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('loging');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // ✅ Local से उठा
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // ✅ Fresh list
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));

// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // ✅ Socket से नया msg आए → storage से उठा ले
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username) return;

// // // // // // // // // // // // //     const updateFromStorage = async () => {
// // // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     updateFromStorage();
// // // // // // // // // // // // //   }, [chatlistUpdated]);

// // // // // // // // // // // // //   // ✅ Msg आया → storage भी सही कर
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messagess.length === 0) return;

// // // // // // // // // // // // //     const latest = messagess[messagess.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // अगर वही chat खुला है → unread count 0 ही रहे
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );

// // // // // // // // // // // // //         // Top पर लाओ
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];

// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messagess]);

// // // // // // // // // // // // //   // ✅ Back from ChatRoom → clear unread
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (route?.params?.item && route?.params?.lastMessage) {
// // // // // // // // // // // // //       const { item, lastMessage } = route.params;

// // // // // // // // // // // // //       setUsers(prev => {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === item
// // // // // // // // // // // // //             ? { ...u, lastMessage, unreadCount: 0 }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //         return updated;
// // // // // // // // // // // // //       });
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   }, [route?.params?.item, route?.params?.lastMessage]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     // Alert.alert(JSON.stringify(username))
// // // // // // // // // // // // //     // unread count reset
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       lastMessage: item.lastMessage,

// // // // // // // // // // // // //      username:username
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.77.54.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default chatlistnew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });










// // // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // // import {
// // // // // // // // // // // // //   View,
// // // // // // // // // // // // //   Text,
// // // // // // // // // // // // //   FlatList,
// // // // // // // // // // // // //   Image,
// // // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // // //   Alert,
// // // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // // import { useNavigation, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // // //   const route = useRoute();

// // // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // // //     console.log('this is cahtlist',messages)
// // // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // // //       try {
// // // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // // //           return;
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // // //         // Local list
// // // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // // //         // Fresh list from server
// // // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // // //           username: lower,
// // // // // // // // // // // // //         });

// // // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // // //         }));

// // // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     };
// // // // // // // // // // // // //     init();
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   // 👉 Whenever new message arrives — update chat list
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // // //     // Same chat room open => skip unread
// // // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // // //             ? {
// // // // // // // // // // // // //                 ...u,
// // // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // // //               }
// // // // // // // // // // // // //             : u
// // // // // // // // // // // // //         );
// // // // // // // // // // // // //         const moved = [
// // // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // // //         ];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // // //         return moved;
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // // //         };
// // // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // // //         return list;
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // // //           : u
// // // // // // // // // // // // //       )
// // // // // // // // // // // // //     );

// // // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // // //       username: username,
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // // //       username,
// // // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Image
// // // // // // // // // // // // //           source={{
// // // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // // //             </Text>
// // // // // // // // // // // // //           ) : null}
// // // // // // // // // // // // //         </View>
// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // // //       </View>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // // //       <FlatList
// // // // // // // // // // // // //         data={users}
// // // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // // //       />
// // // // // // // // // // // // //     </View>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   avatar: {
// // // // // // // // // // // // //     width: 50,
// // // // // // // // // // // // //     height: 50,
// // // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // // //   badge: {
// // // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // // });





















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused(); // ✅ hook le

// // // // // // // // // // // //   const { socket, messages } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };
// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   const loadChatList = async () => {
// // // // // // // // // // // //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     setChatlistUpdated(false);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //     loadChatList();
// // // // // // // // // // // //   }
// // // // // // // // // // // // }, [isFocused, chatlistUpdated]);
// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Jab bhi screen focused ho — local chatlist reload karo
// // // // // // // // // // // //   // useEffect(() => {
// // // // // // // // // // // //   //   const refresh = async () => {
// // // // // // // // // // // //   //     if (!username) return;
// // // // // // // // // // // //   //     const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //   //     if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //   //   };
// // // // // // // // // // // //   //   if (isFocused) {
// // // // // // // // // // // //   //     refresh();
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // }, [isFocused, username]);
// // // // // // // // // // // //  useEffect(() => {
// // // // // // // // // // // //     const refresh = async () => {
// // // // // // // // // // // //       if (!username) return;

// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false); // ✅ reset
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       refresh();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);
// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     setUsers(prev =>
// // // // // // // // // // // //       prev.map(u =>
// // // // // // // // // // // //         u.adduser === item.adduser
// // // // // // // // // // // //           ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //           : u
// // // // // // // // // // // //       )
// // // // // // // // // // // //     );

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // 🔥 B










// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const route = useRoute();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const {
// // // // // // // // // // // //     socket,
// // // // // // // // // // // //     messages,
// // // // // // // // // // // //     chatlistUpdated,
// // // // // // // // // // // //     setChatlistUpdated
// // // // // // // // // // // //   } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Login');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   // ✅ Screen focus hone par chatlist refresh
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };

// // // // // // // // // // // //     if (isFocused && chatlistUpdated) {
// // // // // // // // // // // //       loadChatList();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [isFocused, chatlistUpdated, username]);

// // // // // // // // // // // //   // ✅ Init on mount
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       try {
// // // // // // // // // // // //         const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //         if (!storedUsername) {
// // // // // // // // // // // //           Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //           return;
// // // // // // // // // // // //         }
// // // // // // // // // // // //         const lower = storedUsername.toLowerCase();
// // // // // // // // // // // //         setUsername(lower);

// // // // // // // // // // // //         socket.emit('join', lower);

// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${lower}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));

// // // // // // // // // // // //         const res = await axios.post('http://10.68.142.92:4000/alluser', {
// // // // // // // // // // // //           username: lower,
// // // // // // // // // // // //         });

// // // // // // // // // // // //         const list = res.data?.datatt?.addusername || [];
// // // // // // // // // // // //         const initial = list.map(u => ({
// // // // // // // // // // // //           adduser: u.adduser,
// // // // // // // // // // // //           avatar: u.avatar || '',
// // // // // // // // // // // //           lastMessage: '',
// // // // // // // // // // // //           unreadCount: 0,
// // // // // // // // // // // //         }));

// // // // // // // // // // // //         setUsers(initial);
// // // // // // // // // // // //         await AsyncStorage.setItem(`chatlist_${lower}`, JSON.stringify(initial));
// // // // // // // // // // // //       } catch (e) {
// // // // // // // // // // // //         console.log(e);
// // // // // // // // // // // //       } finally {
// // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   // ✅ Socket se live update
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (!username || messages.length === 0) return;

// // // // // // // // // // // //     const latest = messages[messages.length - 1];
// // // // // // // // // // // //     const { from, to, message } = latest;

// // // // // // // // // // // //     const isSelf = from === username;
// // // // // // // // // // // //     const otherUser = isSelf ? to : from;

// // // // // // // // // // // //     if (route?.params?.otherUser === otherUser) return;

// // // // // // // // // // // //     setUsers(prev => {
// // // // // // // // // // // //       const exists = prev.find(u => u.adduser === otherUser);

// // // // // // // // // // // //       if (exists) {
// // // // // // // // // // // //         const updated = prev.map(u =>
// // // // // // // // // // // //           u.adduser === otherUser
// // // // // // // // // // // //             ? {
// // // // // // // // // // // //                 ...u,
// // // // // // // // // // // //                 lastMessage: message,
// // // // // // // // // // // //                 unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
// // // // // // // // // // // //               }
// // // // // // // // // // // //             : u
// // // // // // // // // // // //         );
// // // // // // // // // // // //         const moved = [
// // // // // // // // // // // //           updated.find(u => u.adduser === otherUser),
// // // // // // // // // // // //           ...updated.filter(u => u.adduser !== otherUser),
// // // // // // // // // // // //         ];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(moved));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return moved;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         const newUser = {
// // // // // // // // // // // //           adduser: otherUser,
// // // // // // // // // // // //           avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
// // // // // // // // // // // //           lastMessage: message,
// // // // // // // // // // // //           unreadCount: isSelf ? 0 : 1,
// // // // // // // // // // // //         };
// // // // // // // // // // // //         const list = [newUser, ...prev];
// // // // // // // // // // // //         AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(list));
// // // // // // // // // // // //         setChatlistUpdated(true);
// // // // // // // // // // // //         return list;
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }, [messages]);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser
// // // // // // // // // // // //         ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //         : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     await axios.post('http://10.68.142.92:4000/adduser', {
// // // // // // // // // // // //       username,
// // // // // // // // // // // //       adduser: item.adduser,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const deleteUser = async (user) => {
// // // // // // // // // // // //     const { adduser } = user;

// // // // // // // // // // // //     const updated = users.filter(u => u.adduser !== adduser);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     await AsyncStorage.removeItem(`messages_${adduser}`);
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <View style={styles.chatItem}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
// // // // // // // // // // // //         onPress={() => openUser(item)}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           source={{
// // // // // // // // // // // //             uri: item.avatar ||
// // // // // // // // // // // //               `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //           }}
// // // // // // // // // // // //           style={styles.avatar}
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <View style={styles.chatInfo}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           {item.lastMessage ? (
// // // // // // // // // // // //             <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           ) : null}
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => deleteUser(item)}>
// // // // // // // // // // // //         <Icon name="delete" size={22} color="#ff3b30" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity
// // // // // // // // // // // //         style={styles.addUserBtn}
// // // // // // // // // // // //         onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //       >
// // // // // // // // // // // //         <Text style={styles.addUserText}>Add User</Text>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>{username}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Icon name="adduser" size={22} color="white" />
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         ListEmptyComponent={
// // // // // // // // // // // //           <Text style={styles.emptyText}>No users found</Text>
// // // // // // // // // // // //         }
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // // styles same as tere wale













// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   emptyText: {
// // // // // // // // // // // //     textAlign: 'center',
// // // // // // // // // // // //     marginTop: 40,
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     color: '#888',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserBtn: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     alignSelf: 'center',
// // // // // // // // // // // //     backgroundColor: '#28a745',
// // // // // // // // // // // //     paddingVertical: 10,
// // // // // // // // // // // //     paddingHorizontal: 18,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 16,
// // // // // // // // // // // //     elevation: 3,
// // // // // // // // // // // //     gap: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// // // // // // // // // // // // });






















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Alert
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {

// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });

// // // // // // // // // // // //     // item.unreadCount=null
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: item.avatar || `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && <Text numberOfLines={1}>{item.lastMessage}</Text>}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>

// // // // // // // // // // // // <TouchableOpacity onPress={()=>navigation.navigate('search')}>

// // // // // // // // // // // //         <Text>serach</Text>
// // // // // // // // // // // // </TouchableOpacity>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, padding: 20 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   chatItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
// // // // // // // // // // // //   chatInfo: { flex: 1 },
// // // // // // // // // // // //   name: { fontWeight: 'bold' },
// // // // // // // // // // // //   badge: { backgroundColor: 'red', borderRadius: 10, padding: 5 },
// // // // // // // // // // // //   badgeText: { color: 'white' },
// // // // // // // // // // // //   logoutBtn: { backgroundColor: 'black', padding: 10, alignItems: 'center' },
// // // // // // // // // // // // });





































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     navigation.navigate('Loging');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //         <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('')
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } =
// // // // // // // // // // // //     useContext();

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsername(''); // username भी खाली कर दो
// // // // // // // // // // // //     setUsers([]);    // users list भी empty कर दो
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }], // navigate & reset stack
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };


// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     // यहां अपनी search screen navigate करो
// // // // // // // // // // // // navigation.navigate("search")
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {

// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //           let userna= await AsyncStorage.getItem("username")
// // // // // // // // // // // //           setnamea(userna)  
// // // // // // // // // // // //     if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



















// // // // // // // // // // // // // ChatListNew.js
// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View, Text, FlatList, Image, TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator, StyleSheet, Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from './ChatContext';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { messages, chatlistUpdated, setChatlistUpdated } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Login' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate('Search');
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //     navigation.navigate('ChatRoom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });

























// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');
// // // // // // // // // // // //   const [namea, setnamea] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // // const { messages, chatlistUpdated, setChatlistUpdated, clearAll } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll(); // ✅ context memory bhi clean
// // // // // // // // // // // //     setUsername('');
// // // // // // // // // // // //     setUsers([]);
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.log('Logout Error:', error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // //   // const logout = async () => {
// // // // // // // // // // // //   //   try {
// // // // // // // // // // // //   //     await AsyncStorage.clear();
// // // // // // // // // // // //   //     setUsername('');
// // // // // // // // // // // //   //     setUsers([]);
// // // // // // // // // // // //   //     navigation.reset({
// // // // // // // // // // // //   //       index: 0,
// // // // // // // // // // // //   //       routes: [{ name: 'Loging' }],
// // // // // // // // // // // //   //     });
// // // // // // // // // // // //   //   } catch (error) {
// // // // // // // // // // // //   //     console.log('Logout Error:', error);
// // // // // // // // // // // //   //   }
// // // // // // // // // // // //   // };

// // // // // // // // // // // //   const goToSearch = () => {
// // // // // // // // // // // //     navigation.navigate("search");
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setChatlistUpdated(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (isFocused) loadChatList();
// // // // // // // // // // // //   }, [isFocused, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const loadChatList = async () => {
// // // // // // // // // // // //       let userna = await AsyncStorage.getItem("username");
// // // // // // // // // // // //       setnamea(userna);
// // // // // // // // // // // //       if (!username) return;
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${username}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //     };
// // // // // // // // // // // //     if (messages.length > 0) loadChatList();
// // // // // // // // // // // //   }, [messages, username]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const init = async () => {
// // // // // // // // // // // //       const storedUsername = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (!storedUsername) {
// // // // // // // // // // // //         Alert.alert('Error', 'Username not found');
// // // // // // // // // // // //         return;
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setUsername(storedUsername.toLowerCase());
// // // // // // // // // // // //       const saved = await AsyncStorage.getItem(`chatlist_${storedUsername}`);
// // // // // // // // // // // //       if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     init();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const openUser = async (item) => {
// // // // // // // // // // // //     const updated = users.map((u) =>
// // // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //     );
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // // //     navigation.navigate('chatroom', {
// // // // // // // // // // // //       otherUser: item.adduser,
// // // // // // // // // // // //       username: username,
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openUser(item)} style={styles.chatItem}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri:
// // // // // // // // // // // //             item.avatar ||
// // // // // // // // // // // //             `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={styles.chatInfo}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         {item.lastMessage && (
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
// // // // // // // // // // // //           <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //         <Text>{namea}</Text>
// // // // // // // // // // // //         <TouchableOpacity style={styles.searchIcon} onPress={goToSearch}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         keyExtractor={(item, i) => i.toString()}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     backgroundColor: '#f9fafd',
// // // // // // // // // // // //     paddingTop: 12,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     marginBottom: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   loader: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatItem: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     marginHorizontal: 16,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: {
// // // // // // // // // // // //     width: 50,
// // // // // // // // // // // //     height: 50,
// // // // // // // // // // // //     borderRadius: 25,
// // // // // // // // // // // //     backgroundColor: '#ddd',
// // // // // // // // // // // //     marginRight: 12,
// // // // // // // // // // // //     borderWidth: 1.2,
// // // // // // // // // // // //     borderColor: '#075E54',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   chatInfo: {
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: {
// // // // // // // // // // // //     fontSize: 16,
// // // // // // // // // // // //     fontWeight: '600',
// // // // // // // // // // // //     color: '#333',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   lastMessage: {
// // // // // // // // // // // //     fontSize: 13,
// // // // // // // // // // // //     color: '#666',
// // // // // // // // // // // //     marginTop: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: {
// // // // // // // // // // // //     color: 'white',
// // // // // // // // // // // //     fontSize: 12,
// // // // // // // // // // // //     fontWeight: 'bold',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   logoutBtn: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     flex: 1,
// // // // // // // // // // // //     marginRight: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   searchIcon: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     padding: 10,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //   },
// // // // // // // // // // // // });



































// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {

// // // // // // // // // // // //      Alert.alert('ff')
// // // // // // // // // // // //     await AsyncStorage.clear();
// // // // // // // // // // // //     clearAll();
// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'singup' }],
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => (
// // // // // // // // // // // //     <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //       <Image
// // // // // // // // // // // //         source={{
// // // // // // // // // // // //           uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //         }}
// // // // // // // // // // // //         style={styles.avatar}
// // // // // // // // // // // //       />
// // // // // // // // // // // //       <View style={{ flex: 1 }}>
// // // // // // // // // // // //         <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //         <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //       {item.unreadCount > 0 && (
// // // // // // // // // // // //         <View style={styles.badge}>
// // // // // // // // // // // //           <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //         </View>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </TouchableOpacity>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   if (loading) return (
// // // // // // // // // // // //     <View style={styles.loader}>
// // // // // // // // // // // //       <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>

// // // // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("search")} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 70 }} />}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },

// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },

// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });
















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';
// // // // // // // // // // // // import socket from '../component/socket';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll,markChatAsRead , onlineUsers } = useContext(ChatContext);

// // // // // // // // // // // // const logout = async () => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     console.log("👉 Logout function called");

// // // // // // // // // // // //     await AsyncStorage.clear();

// // // // // // // // // // // //     if (socket && socket.connected) {
// // // // // // // // // // // //       socket.disconnect();
// // // // // // // // // // // //       console.log("👉 Socket disconnected");
// // // // // // // // // // // //     }

// // // // // // // // // // // //     clearAll?.();
// // // // // // // // // // // //     console.log("👉 Context cleared");

// // // // // // // // // // // //     navigation.reset({
// // // // // // // // // // // //       index: 0,
// // // // // // // // // // // //       routes: [{ name: 'singup' }], // ✅ your auth screen name
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.log('❌ Logout error:', err);
// // // // // // // // // // // //     Alert.alert("Logout Error", err.message);
// // // // // // // // // // // //   }
// // // // // // // // // // // // };



// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // // //   const openChat = (item) => {
// // // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // // //   };
// // // // // // // // // // // // const openChat = async (item) => {
// // // // // // // // // // // //   // ✅ context wala unreadCount bhi clear karo:
// // // // // // // // // // // //   await markChatAsRead(item.adduser);

// // // // // // // // // // // //   // ✅ Local state bhi sync karo (safety):
// // // // // // // // // // // //   const updated = users.map(u =>
// // // // // // // // // // // //     u.adduser === item.adduser
// // // // // // // // // // // //       ? { ...u, unreadCount: 0 }
// // // // // // // // // // // //       : u
// // // // // // // // // // // //   );
// // // // // // // // // // // //   setUsers(updated);

// // // // // // // // // // // //   // ✅ Navigate:
// // // // // // // // // // // //   navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // // };

// // // // // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // //         <View style={{ position: 'relative' }}>
// // // // // // // // // // // //           <Image
// // // // // // // // // // // //             source={{
// // // // // // // // // // // //               uri: `https://ui-avatars.com/api/?name=${item.adduser}`,
// // // // // // // // // // // //             }}
// // // // // // // // // // // //             style={styles.avatar}
// // // // // // // // // // // //           />
// // // // // // // // // // // //           <View
// // // // // // // // // // // //             style={[
// // // // // // // // // // // //               styles.statusDot,
// // // // // // // // // // // //               { backgroundColor: isOnline ? '#25D366' : '#ccc' },
// // // // // // // // // // // //             ]}
// // // // // // // // // // // //           />
// // // // // // // // // // // //         </View>

// // // // // // // // // // // //         <View style={{ flex: 1 }}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={0}>
// // // // // // // // // // // //             {item.lastMessage}
// // // // // // // // // // // //           </Text>
// // // // // // // // // // // //         </View>

// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (loading)
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={()=>logout()} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <Text style={styles.title}>My Chats</Text>

// // // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // // // // //           style={styles.iconBtn}
// // // // // // // // // // // //         >
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // // //           <View
// // // // // // // // // // // //             style={{
// // // // // // // // // // // //               height: 1,
// // // // // // // // // // // //               backgroundColor: '#eee',
// // // // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // // // //             }}
// // // // // // // // // // // //           />
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: {
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     backgroundColor: '#128C7E',
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //   },

// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   statusDot: {
// // // // // // // // // // // //     position: 'absolute',
// // // // // // // // // // // //     bottom: 2,
// // // // // // // // // // // //     right: 2,
// // // // // // // // // // // //     width: 12,
// // // // // // // // // // // //     height: 12,
// // // // // // // // // // // //     borderRadius: 6,
// // // // // // // // // // // //     borderWidth: 2,
// // // // // // // // // // // //     borderColor: '#fff',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },

// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });






















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';
// // // // // // // // // // // // import socket from '../component/socket';
// // // // // // // // // // // // import { Modal } from 'react-native';
// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // // // // //       clearAll?.();
// // // // // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // // // // //     } catch (err) {
// // // // // // // // // // // //       console.log(err);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   deletuser 

// // // // // // // // // // // // const handleDelete = async (userToDelete) => {
// // // // // // // // // // // //   Alert.alert(
// // // // // // // // // // // //     "Delete Chat",
// // // // // // // // // // // //     `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // // // // //     [
// // // // // // // // // // // //       { text: "Cancel", style: "cancel" },
// // // // // // // // // // // //       {
// // // // // // // // // // // //         text: "Delete",
// // // // // // // // // // // //         style: "destructive",
// // // // // // // // // // // //         onPress: async () => {
// // // // // // // // // // // //           const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // // // // //           setUsers(updated);
// // // // // // // // // // // //           await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //         }
// // // // // // // // // // // //       }
// // // // // // // // // // // //     ]
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // //   deletuser 

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = async (item) => {

// // // // // // // // // // // //  try {
// // // // // // // // // // // //         await markChatAsRead(item.adduser);
// // // // // // // // // // // //     const updated = users.map(u => u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u);
// // // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //  } catch (error) {
// // // // // // // // // // // //     console.log(error)
// // // // // // // // // // // //      Alert.alert("erro",JSON.stringify(error))
// // // // // // // // // // // //  }

// // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <TouchableOpacity onPress={() => openChat(item)} style={styles.item}>
// // // // // // // // // // // // //         <View style={{ position: 'relative' }}>
// // // // // // // // // // // // //           <Image source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }} style={styles.avatar} />
// // // // // // // // // // // // //           <View style={[styles.statusDot, { backgroundColor: isOnline ? '#25D366' : '#ccc' }]} />
// // // // // // // // // // // // //         </View>

// // // // // // // // // // // // //         <View style={{ flex: 1 }}>
// // // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={0}>{item.lastMessage}</Text>
// // // // // // // // // // // // //         </View>

// // // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // // //           </View>
// // // // // // // // // // // // //         )}
// // // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   };
// // // // // // // // // // // // const renderItem = ({ item }) => {
// // // // // // // // // // // //   const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.item}>
// // // // // // // // // // // //       <TouchableOpacity onPress={() => openChat(item)} style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}>
// // // // // // // // // // // //         <View style={{ position: 'relative' }}>
// // // // // // // // // // // //           <Image source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }} style={styles.avatar} />
// // // // // // // // // // // //           <View style={[styles.statusDot, { backgroundColor: isOnline ? '#25D366' : null }]} />
// // // // // // // // // // // //         </View>

// // // // // // // // // // // //         <View style={{ flex: 1 }}>
// // // // // // // // // // // //           <Text style={styles.name}>{item.adduser}</Text>
// // // // // // // // // // // //           <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
// // // // // // // // // // // //         </View>

// // // // // // // // // // // //         {item.unreadCount > 0 && (
// // // // // // // // // // // //           <View style={styles.badge}>
// // // // // // // // // // // //             <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //           </View>
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       </TouchableOpacity>

// // // // // // // // // // // //       <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // // // // //         <Icon name="delete" size={20} color="#fff" />
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };
// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return <View style={styles.loader}><ActivityIndicator size="large" color="#075E54" /></View>;
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={styles.container}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}><Icon name="logout" size={22} color="white" /></TouchableOpacity>
// // // // // // // // // // // //         <Text style={styles.title}>My Chats {`Hii  👏${username}`}</Text>
// // // // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate('search')} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // // //           <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 70 }} />
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1, backgroundColor: '#f0f0f0' },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     backgroundColor: '#fff',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   statusDot: {
// // // // // // // // // // // //     position: 'absolute',
// // // // // // // // // // // //     bottom: 2,
// // // // // // // // // // // //     right: 2,
// // // // // // // // // // // //     width: 12,
// // // // // // // // // // // //     height: 12,
// // // // // // // // // // // //     borderRadius: 6,
// // // // // // // // // // // //     borderWidth: 2,
// // // // // // // // // // // //     borderColor: '#fff',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   deleteBtn: {
// // // // // // // // // // // //   backgroundColor: 'red',
// // // // // // // // // // // //   padding: 8,
// // // // // // // // // // // //   borderRadius: 20,
// // // // // // // // // // // //   marginLeft: 10,
// // // // // // // // // // // // },

// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600', color: '#333' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, color: '#666', marginTop: 4 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });


















// // // // // // // // // // // // // ho gya sab kuc















// // // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // // import {
// // // // // // // // // // // //   View,
// // // // // // // // // // // //   Text,
// // // // // // // // // // // //   FlatList,
// // // // // // // // // // // //   Image,
// // // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // // //   StyleSheet,
// // // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // // //   Alert,
// // // // // // // // // // // //   useColorScheme,
// // // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // // import { useNavigation, useIsFocused, useRoute } from '@react-navigation/native';
// // // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // // import { ChatContext } from '../component/chatscreen';
// // // // // // // // // // // // import socket from '../component/socket';
// // // // // // // // // // // // import api from '../component/basaxiosapi';

// // // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // // //   const isFocused = useIsFocused();

// // // // // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // // // // // //   let apicall=async()=>{
// // // // // // // // // // // // // try {
// // // // // // // // // // // // //     let data= await  api.get('/apitest')
// // // // // // // // // // // // //     Alert.alert(JSON.stringify(data.data.status))
// // // // // // // // // // // // // } catch (error) {
// // // // // // // // // // // // //      Alert.alert(JSON.stringify(error.message))
// // // // // // // // // // // // // }
// // // // // // // // // // // // //   }

// // // // // // // // // // // //   let route= useRoute()


// // // // // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // // // // //       clearAll?.();
// // // // // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // // // // //     } catch (err) {
// // // // // // // // // // // //       console.log(err);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };


// // // // // // // // // // // // useEffect(() => {
// // // // // // // // // // // //   if (isFocused && route.params?.updated) {
// // // // // // // // // // // //     console.log('ChatRoom se data mila:', route.params.user);
// // // // // // // // // // // //     Alert.alert("hii")
// // // // // // // // // // // //   }
// // // // // // // // // // // // }, [isFocused, route.params?.updated]);

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const load = async () => {
// // // // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // // //       if (savedName) {
// // // // // // // // // // // //         setUsername(savedName);
// // // // // // // // // // // //         const saved = await AsyncStorage.getItem(`chatlist_${savedName}`);
// // // // // // // // // // // //         if (saved) setUsers(JSON.parse(saved));
// // // // // // // // // // // //       }
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     };
// // // // // // // // // // // //     load();
// // // // // // // // // // // //   }, []);

// // // // // // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // // // // // //     Alert.alert(
// // // // // // // // // // // //       "Delete Chat",
// // // // // // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // // // // //       [
// // // // // // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // // // // // //         {
// // // // // // // // // // // //           text: "Delete",
// // // // // // // // // // // //           style: "destructive",
// // // // // // // // // // // //           onPress: async () => {
// // // // // // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // // // // //             setUsers(updated);
// // // // // // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));
// // // // // // // // // // // //           }
// // // // // // // // // // // //         }
// // // // // // // // // // // //       ]
// // // // // // // // // // // //     );
// // // // // // // // // // // //   };

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (isFocused) {
// // // // // // // // // // // //       setUsers(chatList);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // // // //   const openChat = async (item) => {
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       await markChatAsRead(item.adduser);
// // // // // // // // // // // //       const updated = users.map(u =>
// // // // // // // // // // // //         u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // // //       );
// // // // // // // // // // // //       setUsers(updated);
// // // // // // // // // // // //       navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // //       console.log(error);
// // // // // // // // // // // //       Alert.alert("Error", JSON.stringify(error));
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // // //           onPress={() => openChat(item)}
// // // // // // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}>
// // // // // // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // // // // // //             <Image
// // // // // // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // // //               style={styles.avatar}
// // // // // // // // // // // //             />
// // // // // // // // // // // //             <View style={[
// // // // // // // // // // // //               styles.statusDot,
// // // // // // // // // // // //               { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') }
// // // // // // // // // // // //             ]} />
// // // // // // // // // // // //           </View>

// // // // // // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>{item.adduser}</Text>
// // // // // // // // // // // //             <Text style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]} numberOfLines={1}>
// // // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // // //             </Text>
// // // // // // // // // // // //           </View>

// // // // // // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // // // // // //             <View style={styles.badge}>
// // // // // // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // // //             </View>
// // // // // // // // // // // //           )}
// // // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // // //         <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   };

// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // // //       </View>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       <TouchableOpacity >
// // // // // // // // // // // //           <Text style={styles.title}>My Chats {`Hi 👏 ${username}`}</Text>
// // // // // // // // // // // //       </TouchableOpacity>
// // // // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate('search')} style={styles.iconBtn}>
// // // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // // //       </View>

// // // // // // // // // // // //       <FlatList
// // // // // // // // // // // //         data={users}
// // // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // // //           <View
// // // // // // // // // // // //             style={{
// // // // // // // // // // // //               height: 1,
// // // // // // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // // // //             }}
// // // // // // // // // // // //           />
// // // // // // // // // // // //         )}
// // // // // // // // // // // //       />
// // // // // // // // // // // //     </View>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // // //   container: { flex: 1 },
// // // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // // //   header: {
// // // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // // // // //   item: {
// // // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // // //     padding: 12,
// // // // // // // // // // // //     elevation: 2,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // // //   statusDot: {
// // // // // // // // // // // //     position: 'absolute',
// // // // // // // // // // // //     bottom: 2,
// // // // // // // // // // // //     right: 2,
// // // // // // // // // // // //     width: 12,
// // // // // // // // // // // //     height: 12,
// // // // // // // // // // // //     borderRadius: 6,
// // // // // // // // // // // //     borderWidth: 2,
// // // // // // // // // // // //     borderColor: '#fff',
// // // // // // // // // // // //   },
// // // // // // // // // // // //   deleteBtn: {
// // // // // // // // // // // //     backgroundColor: 'red',
// // // // // // // // // // // //     padding: 8,
// // // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // // //     marginLeft: 10,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // // // // // //   badge: {
// // // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // // //   },
// // // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // // });








// // // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // // import {
// // // // // // // // // // //   View,
// // // // // // // // // // //   Text,
// // // // // // // // // // //   FlatList,
// // // // // // // // // // //   Image,
// // // // // // // // // // //   TouchableOpacity,
// // // // // // // // // // //   StyleSheet,
// // // // // // // // // // //   ActivityIndicator,
// // // // // // // // // // //   Alert,
// // // // // // // // // // //   useColorScheme,
// // // // // // // // // // // } from 'react-native';
// // // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // // import { ChatContext } from '../component/chatscreen';
// // // // // // // // // // // import socket from '../component/socket';

// // // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // // //   const isFocused = useIsFocused();
// // // // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // // // // // //   const logout = async () => {
// // // // // // // // // // //     try {
// // // // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // // // //       clearAll?.();
// // // // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // // // //     } catch (err) {
// // // // // // // // // // //       console.log(err);
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // // // // //     Alert.alert(
// // // // // // // // // // //       "Delete Chat",
// // // // // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // // // //       [
// // // // // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // // // // //         {
// // // // // // // // // // //           text: "Delete",
// // // // // // // // // // //           style: "destructive",
// // // // // // // // // // //           onPress: async () => {
// // // // // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // // // //             setUsers(updated);

// // // // // // // // // // //             // ✅ Local chatlist save karo
// // // // // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // // //             // ✅ Deleted list update karo
// // // // // // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // // // // // //               oldDeleted.push(userToDelete);
// // // // // // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // // // // // //             }
// // // // // // // // // // //           }
// // // // // // // // // // //         }
// // // // // // // // // // //       ]
// // // // // // // // // // //     );
// // // // // // // // // // //   };

// // // // // // // // // // //   const openChat = async (item) => {
// // // // // // // // // // //     await markChatAsRead(item.adduser);
// // // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // // //     );
// // // // // // // // // // //     setUsers(updated);
// // // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // // //   };

// // // // // // // // // // //   // ✅ Filter chats everytime chatList or focus changes
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //   const filterChats = async () => {
// // // // // // // // // // //     const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // // //     if (!savedName) return;
// // // // // // // // // // //     setUsername(savedName);

// // // // // // // // // // //     let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // // // // // // // // //     // ✅ Agar kisi deleted user ka naya message hai to deleted se hata do
// // // // // // // // // // //     const activeUsers = chatList.filter(u =>
// // // // // // // // // // //       deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // // // // // // // // //     ).map(u => u.adduser);

// // // // // // // // // // //     if (activeUsers.length > 0) {
// // // // // // // // // // //       deleted = deleted.filter(u => !activeUsers.includes(u));
// // // // // // // // // // //       await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // // // // // // // // //     }

// // // // // // // // // // //     const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // // // // // // // // //     await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // // // // // // // // //     setUsers(filtered);
// // // // // // // // // // //     setLoading(false);
// // // // // // // // // // //   };

// // // // // // // // // // //   if (isFocused) {
// // // // // // // // // // //     filterChats();
// // // // // // // // // // //   }
// // // // // // // // // // // }, [chatList, isFocused]);


// // // // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // // //     return (
// // // // // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // //           onPress={() => openChat(item)}
// // // // // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // // // // // //         >
// // // // // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // // // // //             <Image
// // // // // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // // //               style={styles.avatar}
// // // // // // // // // // //             />
// // // // // // // // // // //             <View
// // // // // // // // // // //               style={[
// // // // // // // // // // //                 styles.statusDot,
// // // // // // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // // // // // //               ]}
// // // // // // // // // // //             />
// // // // // // // // // // //           </View>

// // // // // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // // // // // //               {item.adduser}
// // // // // // // // // // //             </Text>
// // // // // // // // // // //             <Text
// // // // // // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // // // // // //               numberOfLines={1}
// // // // // // // // // // //             >
// // // // // // // // // // //               {item.lastMessage}
// // // // // // // // // // //             </Text>
// // // // // // // // // // //           </View>

// // // // // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // // // // //             <View style={styles.badge}>
// // // // // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // // //             </View>
// // // // // // // // // // //           )}
// // // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // // //         {/* <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // // // // //         </TouchableOpacity> */}
// // // // // // // // // // //       </View>
// // // // // // // // // // //     );
// // // // // // // // // // //   };

// // // // // // // // // // //   if (loading) {
// // // // // // // // // // //     return (
// // // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // // //       </View>
// // // // // // // // // // //     );
// // // // // // // // // // //   }

// // // // // // // // // // //   return (
// // // // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //         <TouchableOpacity  onPress={()=>navigation.navigate("ads")}>
// // // // // // // // // // //           <Text style={styles.title}>My Chats {`Hi 👏 ${username}`}</Text>
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //         <TouchableOpacity
// // // // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // // // //           style={styles.iconBtn}
// // // // // // // // // // //         >
// // // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // // //       </View>

// // // // // // // // // // //       <FlatList
// // // // // // // // // // //         data={users}
// // // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // // //           <View
// // // // // // // // // // //             style={{
// // // // // // // // // // //               height: 1,
// // // // // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // // //             }}
// // // // // // // // // // //           />
// // // // // // // // // // //         )}
// // // // // // // // // // //       />
// // // // // // // // // // //     </View>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export default ChatListNew;

// // // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // // //   container: { flex: 1 },
// // // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // // //   header: {
// // // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // // //   },
// // // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // // // //   item: {
// // // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // // //     marginVertical: 6,
// // // // // // // // // // //     borderRadius: 10,
// // // // // // // // // // //     padding: 12,
// // // // // // // // // // //     elevation: 2,
// // // // // // // // // // //   },
// // // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // // //   statusDot: {
// // // // // // // // // // //     position: 'absolute',
// // // // // // // // // // //     bottom: 2,
// // // // // // // // // // //     right: 2,
// // // // // // // // // // //     width: 12,
// // // // // // // // // // //     height: 12,
// // // // // // // // // // //     borderRadius: 6,
// // // // // // // // // // //     borderWidth: 2,
// // // // // // // // // // //     borderColor: '#fff',
// // // // // // // // // // //   },
// // // // // // // // // // //   deleteBtn: {
// // // // // // // // // // //     backgroundColor: 'red',
// // // // // // // // // // //     padding: 8,
// // // // // // // // // // //     borderRadius: 20,
// // // // // // // // // // //     marginLeft: 10,
// // // // // // // // // // //   },
// // // // // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // // // // //   badge: {
// // // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // // //     borderRadius: 12,
// // // // // // // // // // //     minWidth: 24,
// // // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // // //     alignItems: 'center',
// // // // // // // // // // //     marginLeft: 8,
// // // // // // // // // // //   },
// // // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // // });











// // // // // // // // // // // // v-8.0


















// // // // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // // // import {
// // // // // // // // // //   View,
// // // // // // // // // //   Text,
// // // // // // // // // //   FlatList,
// // // // // // // // // //   Image,
// // // // // // // // // //   TouchableOpacity,
// // // // // // // // // //   StyleSheet,
// // // // // // // // // //   ActivityIndicator,
// // // // // // // // // //   Alert,
// // // // // // // // // //   useColorScheme,
// // // // // // // // // // } from 'react-native';
// // // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // // import socket from '../component/socket';
// // // // // // // // // // import { ChatContext } from '../component/contexapi.jsx';

// // // // // // // // // // const ChatListNew = () => {
// // // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // // //   const navigation = useNavigation();
// // // // // // // // // //   const isFocused = useIsFocused();
// // // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // // // // //   const logout = async () => {
// // // // // // // // // //     try {
// // // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // // //       clearAll?.();
// // // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // // //     } catch (err) {
// // // // // // // // // //       console.log(err);
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // // // //     Alert.alert(
// // // // // // // // // //       "Delete Chat",
// // // // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // // //       [
// // // // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // // // //         {
// // // // // // // // // //           text: "Delete",
// // // // // // // // // //           style: "destructive",
// // // // // // // // // //           onPress: async () => {
// // // // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // // //             setUsers(updated);

// // // // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // // // // //               oldDeleted.push(userToDelete);
// // // // // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // // // // //             }
// // // // // // // // // //           }
// // // // // // // // // //         }
// // // // // // // // // //       ]
// // // // // // // // // //     );
// // // // // // // // // //   };

// // // // // // // // // //   const openChat = async (item) => {
// // // // // // // // // //     await markChatAsRead(item.adduser);
// // // // // // // // // //     const updated = users.map(u =>
// // // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // // //     );
// // // // // // // // // //     setUsers(updated);
// // // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // // //   };

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const filterChats = async () => {
// // // // // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // // // // //       if (!savedName) return;
// // // // // // // // // //       setUsername(savedName);

// // // // // // // // // //       let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // // // // // // // //       const activeUsers = chatList.filter(u =>
// // // // // // // // // //         deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // // // // // // // //       ).map(u => u.adduser);

// // // // // // // // // //       if (activeUsers.length > 0) {
// // // // // // // // // //         deleted = deleted.filter(u => !activeUsers.includes(u));
// // // // // // // // // //         await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // // // // // // // //       }

// // // // // // // // // //       const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // // // // // // // //       await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // // // // // // // //       setUsers(filtered);
// // // // // // // // // //       setLoading(false);
// // // // // // // // // //     };

// // // // // // // // // //     if (isFocused) {
// // // // // // // // // //       filterChats();
// // // // // // // // // //     }
// // // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // // //     return (
// // // // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // // // //         <TouchableOpacity
// // // // // // // // // //           onPress={() => openChat(item)}
// // // // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // // // // //         >
// // // // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // // // //             <Image
// // // // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // // //               style={styles.avatar}
// // // // // // // // // //             />
// // // // // // // // // //             <View
// // // // // // // // // //               style={[
// // // // // // // // // //                 styles.statusDot,
// // // // // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // // // // //               ]}
// // // // // // // // // //             />
// // // // // // // // // //           </View>

// // // // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // // // // //               {item.adduser}
// // // // // // // // // //             </Text>
// // // // // // // // // //             <Text
// // // // // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // // // // //               numberOfLines={1}
// // // // // // // // // //             >
// // // // // // // // // //               {item.lastMessage}
// // // // // // // // // //             </Text>
// // // // // // // // // //           </View>

// // // // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // // // //             <View style={styles.badge}>
// // // // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // // //             </View>
// // // // // // // // // //           )}
// // // // // // // // // //         </TouchableOpacity>

// // // // // // // // // //         <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // //       </View>
// // // // // // // // // //     );
// // // // // // // // // //   };

// // // // // // // // // //   if (loading) {
// // // // // // // // // //     return (
// // // // // // // // // //       <View style={styles.loader}>
// // // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // // //       </View>
// // // // // // // // // //     );
// // // // // // // // // //   }

// // // // // // // // // //   return (
// // // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // // // //       <View style={styles.header}>
// // // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("ads")}>
// // // // // // // // // //           <Text style={styles.title}>My Chats {`Hi 👏 ${username}`}</Text>
// // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // //         <TouchableOpacity
// // // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // // //           style={styles.iconBtn}
// // // // // // // // // //         >
// // // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // // //         </TouchableOpacity>
// // // // // // // // // //       </View>

// // // // // // // // // //       <FlatList
// // // // // // // // // //         data={users}
// // // // // // // // // //         renderItem={renderItem}
// // // // // // // // // //         keyExtractor={(item) => item.adduser}
// // // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // // //           <View
// // // // // // // // // //             style={{
// // // // // // // // // //               height: 1,
// // // // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // // // //               marginHorizontal: 70,
// // // // // // // // // //             }}
// // // // // // // // // //           />
// // // // // // // // // //         )}
// // // // // // // // // //       />
// // // // // // // // // //     </View>
// // // // // // // // // //   );
// // // // // // // // // // };

// // // // // // // // // // export default ChatListNew;

// // // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // // //   container: { flex: 1 },
// // // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // // //   header: {
// // // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // //     alignItems: 'center',
// // // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // // //     paddingVertical: 14,
// // // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // // //   },
// // // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // // //   item: {
// // // // // // // // // //     flexDirection: 'row',
// // // // // // // // // //     alignItems: 'center',
// // // // // // // // // //     marginHorizontal: 12,
// // // // // // // // // //     marginVertical: 6,
// // // // // // // // // //     borderRadius: 10,
// // // // // // // // // //     padding: 12,
// // // // // // // // // //     elevation: 2,
// // // // // // // // // //   },
// // // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // // //   statusDot: {
// // // // // // // // // //     position: 'absolute',
// // // // // // // // // //     bottom: 2,
// // // // // // // // // //     right: 2,
// // // // // // // // // //     width: 12,
// // // // // // // // // //     height: 12,
// // // // // // // // // //     borderRadius: 6,
// // // // // // // // // //     borderWidth: 2,
// // // // // // // // // //     borderColor: '#fff',
// // // // // // // // // //   },
// // // // // // // // // //   deleteBtn: {
// // // // // // // // // //     backgroundColor: 'red',
// // // // // // // // // //     padding: 8,
// // // // // // // // // //     borderRadius: 20,
// // // // // // // // // //     marginLeft: 10,
// // // // // // // // // //   },
// // // // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // // // //   badge: {
// // // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // // //     borderRadius: 12,
// // // // // // // // // //     minWidth: 24,
// // // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // // //     paddingVertical: 2,
// // // // // // // // // //     justifyContent: 'center',
// // // // // // // // // //     alignItems: 'center',
// // // // // // // // // //     marginLeft: 8,
// // // // // // // // // //   },
// // // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // // });















































// // // // // // // // // import React, { useEffect, useState, useContext, useCallback, useLayoutEffect } from 'react';
// // // // // // // // // import {
// // // // // // // // //   View,
// // // // // // // // //   Text,
// // // // // // // // //   FlatList,
// // // // // // // // //   Image,
// // // // // // // // //   TouchableOpacity,
// // // // // // // // //   StyleSheet,
// // // // // // // // //   ActivityIndicator,
// // // // // // // // //   Alert,
// // // // // // // // //   useColorScheme,
// // // // // // // // //   AppState,
// // // // // // // // //   BackHandler,
// // // // // // // // // } from 'react-native';
// // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // import { useNavigation, useIsFocused, useFocusEffect } from '@react-navigation/native';
// // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // import socket from '../component/socket';
// // // // // // // // // import { ChatContext } from '../component/contexapi.jsx';

// // // // // // // // // const ChatListNew = () => {
// // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // //   const navigation = useNavigation();
// // // // // // // // //   const isFocused = useIsFocused();
// // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers, myUsername } = useContext(ChatContext);







// // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // //     navigation.setOptions({
// // // // // // // // //       headerLeft: () => (
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           style={{ marginLeft: 15 }}
// // // // // // // // //           onPress={() => {
// // // // // // // // //             console.log('👈 Custom Header Back!');
// // // // // // // // //             navigation.reset({
// // // // // // // // //               index: 0,
// // // // // // // // //               routes: [{ name: 'call' }],
// // // // // // // // //             });
// // // // // // // // //           }}
// // // // // // // // //         >
// // // // // // // // //           <Icon name="arrowleft" size={24} color="#000" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //       ),
// // // // // // // // //     });
// // // // // // // // //   }, [navigation]);









// // // // // // // // //   // 🔑 Logout
// // // // // // // // //   const logout = async () => {
// // // // // // // // //     try {
// // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // //       clearAll?.();
// // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.log(err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // 🔑 Delete user chat
// // // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // // //     Alert.alert(
// // // // // // // // //       "Delete Chat",
// // // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // //       [
// // // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // // //         {
// // // // // // // // //           text: "Delete",
// // // // // // // // //           style: "destructive",
// // // // // // // // //           onPress: async () => {
// // // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // //             setUsers(updated);

// // // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // // // //               oldDeleted.push(userToDelete);
// // // // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // // // //             }
// // // // // // // // //           }
// // // // // // // // //         }
// // // // // // // // //       ]
// // // // // // // // //     );
// // // // // // // // //   };

// // // // // // // // //   // 🔑 Open chat room
// // // // // // // // //   const openChat = async (item) => {
// // // // // // // // //     await markChatAsRead(item.adduser);
// // // // // // // // //     const updated = users.map(u =>
// // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // //     );
// // // // // // // // //     setUsers(updated);
// // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // //   };

// // // // // // // // //   // 🔑 Filter chats + handle deleted
// // // // // // // // //   const filterChats = async () => {
// // // // // // // // //     const savedName = myUsername || await AsyncStorage.getItem('username');
// // // // // // // // //     if (!savedName) return;
// // // // // // // // //     setUsername(savedName);

// // // // // // // // //     let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // // // // // // //     const activeUsers = chatList.filter(u =>
// // // // // // // // //       deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // // // // // // //     ).map(u => u.adduser);

// // // // // // // // //     if (activeUsers.length > 0) {
// // // // // // // // //       deleted = deleted.filter(u => !activeUsers.includes(u));
// // // // // // // // //       await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // // // // // // //     }

// // // // // // // // //     const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // // // // // // //     await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // // // // // // //     setUsers(filtered);
// // // // // // // // //     setLoading(false);
// // // // // // // // //   };

// // // // // // // // //   // 🔑 Focus or socket reconnect
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (isFocused) {
// // // // // // // // //       filterChats();
// // // // // // // // //     }
// // // // // // // // //   }, [chatList, isFocused]);

// // // // // // // // //   // ✅ AppState for reconnect
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const sub = AppState.addEventListener('change', (state) => {
// // // // // // // // //       console.log('📲 AppState:', state);
// // // // // // // // //       if (state === 'active') {
// // // // // // // // //         if (!socket.connected) {
// // // // // // // // //           console.log('✅ ChatList reconnecting socket...');
// // // // // // // // //           socket.connect();
// // // // // // // // //         }
// // // // // // // // //         if (myUsername) {
// // // // // // // // //           socket.emit('setUsername', myUsername);
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });

// // // // // // // // //     return () => sub.remove();
// // // // // // // // //   }, [myUsername]);

// // // // // // // // //   // 🔑 Render each chat row
// // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // //     return (
// // // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           onPress={() => openChat(item)}
// // // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // // // //         >
// // // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // // //             <Image
// // // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // //               style={styles.avatar}
// // // // // // // // //             />
// // // // // // // // //             <View
// // // // // // // // //               style={[
// // // // // // // // //                 styles.statusDot,
// // // // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // // // //               ]}
// // // // // // // // //             />
// // // // // // // // //           </View>

// // // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // // // //               {item.adduser}
// // // // // // // // //             </Text>
// // // // // // // // //             <Text
// // // // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // // // //               numberOfLines={1}
// // // // // // // // //             >
// // // // // // // // //               {item.lastMessage}
// // // // // // // // //             </Text>
// // // // // // // // //           </View>

// // // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // // //             <View style={styles.badge}>
// // // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // //             </View>
// // // // // // // // //           )}
// // // // // // // // //         </TouchableOpacity>

// // // // // // // // //         <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //       </View>
// // // // // // // // //     );
// // // // // // // // //   };

// // // // // // // // //   if (loading) {
// // // // // // // // //     return (
// // // // // // // // //       <View style={styles.loader}>
// // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // //       </View>
// // // // // // // // //     );
// // // // // // // // //   }

// // // // // // // // //   return (
// // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // // //       <View style={styles.header}>
// // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("test")}>
// // // // // // // // //           <Text style={styles.title}>My Chats 👋 {username}</Text>
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // //           style={styles.iconBtn}
// // // // // // // // //         >
// // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //       </View>

// // // // // // // // //       <FlatList
// // // // // // // // //         data={users}
// // // // // // // // //         renderItem={renderItem}
// // // // // // // // //         keyExtractor={(item) => item.adduser}
// // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // //           <View
// // // // // // // // //             style={{
// // // // // // // // //               height: 1,
// // // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // // //               marginHorizontal: 70,
// // // // // // // // //             }}
// // // // // // // // //           />
// // // // // // // // //         )}
// // // // // // // // //       />
// // // // // // // // //     </View>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default ChatListNew;

// // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // //   container: { flex: 1 },
// // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // //   header: {
// // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // //     flexDirection: 'row',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // //     paddingVertical: 14,
// // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // //   },
// // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // //   item: {
// // // // // // // // //     flexDirection: 'row',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     marginHorizontal: 12,
// // // // // // // // //     marginVertical: 6,
// // // // // // // // //     borderRadius: 10,
// // // // // // // // //     padding: 12,
// // // // // // // // //     elevation: 2,
// // // // // // // // //   },
// // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // //   statusDot: {
// // // // // // // // //     position: 'absolute',
// // // // // // // // //     bottom: 2,
// // // // // // // // //     right: 2,
// // // // // // // // //     width: 12,
// // // // // // // // //     height: 12,
// // // // // // // // //     borderRadius: 6,
// // // // // // // // //     borderWidth: 2,
// // // // // // // // //     borderColor: '#fff',
// // // // // // // // //   },
// // // // // // // // //   deleteBtn: {
// // // // // // // // //     backgroundColor: 'red',
// // // // // // // // //     padding: 8,
// // // // // // // // //     borderRadius: 20,
// // // // // // // // //     marginLeft: 10,
// // // // // // // // //   },
// // // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // // //   badge: {
// // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // //     borderRadius: 12,
// // // // // // // // //     minWidth: 24,
// // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // //     paddingVertical: 2,
// // // // // // // // //     justifyContent: 'center',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     marginLeft: 8,
// // // // // // // // //   },
// // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // });



















// // // // // // // // // import React, { useEffect, useState, useContext, useLayoutEffect } from 'react';
// // // // // // // // // import {
// // // // // // // // //   View,
// // // // // // // // //   Text,
// // // // // // // // //   FlatList,
// // // // // // // // //   Image,
// // // // // // // // //   TouchableOpacity,
// // // // // // // // //   StyleSheet,
// // // // // // // // //   ActivityIndicator,
// // // // // // // // //   Alert,
// // // // // // // // //   useColorScheme,
// // // // // // // // //   AppState,
// // // // // // // // // } from 'react-native';
// // // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // // import socket from '../component/socket';
// // // // // // // // // import { ChatContext } from '../component/contexapi.jsx';

// // // // // // // // // const ChatListNew = () => {
// // // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // // //   const navigation = useNavigation();
// // // // // // // // //   const isFocused = useIsFocused();
// // // // // // // // //   const scheme = useColorScheme();
// // // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers, myUsername } = useContext(ChatContext);

// // // // // // // // //   useLayoutEffect(() => {
// // // // // // // // //     navigation.setOptions({
// // // // // // // // //       headerLeft: () => (
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           style={{ marginLeft: 15 }}
// // // // // // // // //           onPress={() => {
// // // // // // // // //             console.log('👈 Custom Header Back!');
// // // // // // // // //             navigation.reset({
// // // // // // // // //               index: 0,
// // // // // // // // //               routes: [{ name: 'call' }],
// // // // // // // // //             });
// // // // // // // // //           }}
// // // // // // // // //         >
// // // // // // // // //           <Icon name="arrowleft" size={24} color="#000" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //       ),
// // // // // // // // //     });
// // // // // // // // //   }, [navigation]);

// // // // // // // // //   const logout = async () => {
// // // // // // // // //     try {
// // // // // // // // //       await AsyncStorage.clear();
// // // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // // //       clearAll?.();
// // // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.log(err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // // //     Alert.alert(
// // // // // // // // //       "Delete Chat",
// // // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // // //       [
// // // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // // //         {
// // // // // // // // //           text: "Delete",
// // // // // // // // //           style: "destructive",
// // // // // // // // //           onPress: async () => {
// // // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // // //             setUsers(updated);
// // // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // // // //               oldDeleted.push(userToDelete);
// // // // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // // // //             }
// // // // // // // // //           }
// // // // // // // // //         }
// // // // // // // // //       ]
// // // // // // // // //     );
// // // // // // // // //   };

// // // // // // // // //   const openChat = async (item) => {
// // // // // // // // //     await markChatAsRead(item.adduser);
// // // // // // // // //     const updated = users.map(u =>
// // // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // // //     );
// // // // // // // // //     setUsers(updated);
// // // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // // //   };

// // // // // // // // //   // ✅ FIXED: Sync whenever chatList changes
// // // // // // // // // // SAME as before — bas deletedUsers context se use karo:
// // // // // // // // // useEffect(() => {
// // // // // // // // //   const syncUsers = async () => {
// // // // // // // // //     const savedName = myUsername || await AsyncStorage.getItem('username');
// // // // // // // // //     if (!savedName) return;
// // // // // // // // //     setUsername(savedName);

// // // // // // // // //     let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // // // // // // //     const activeUsers = chatList.filter(u =>
// // // // // // // // //       deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // // // // // // //     ).map(u => u.adduser);

// // // // // // // // //     if (activeUsers.length > 0) {
// // // // // // // // //       deleted = deleted.filter(u => !activeUsers.includes(u));
// // // // // // // // //       await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // // // // // // //     }

// // // // // // // // //     const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // // // // // // //     await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // // // // // // //     setUsers(filtered);
// // // // // // // // //     setLoading(false);
// // // // // // // // //   };

// // // // // // // // //   syncUsers();
// // // // // // // // // }, [chatList]);


// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const sub = AppState.addEventListener('change', (state) => {
// // // // // // // // //       console.log('📲 AppState:', state);
// // // // // // // // //       if (state === 'active') {
// // // // // // // // //         if (!socket.connected) {
// // // // // // // // //           console.log('✅ ChatList reconnecting socket...');
// // // // // // // // //           socket.connect();
// // // // // // // // //         }
// // // // // // // // //         if (myUsername) {
// // // // // // // // //           socket.emit('setUsername', myUsername);
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });

// // // // // // // // //     return () => sub.remove();
// // // // // // // // //   }, [myUsername]);

// // // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // // //     return (
// // // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           onPress={() => openChat(item)}
// // // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // // // //         >
// // // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // // //             <Image
// // // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // // //               style={styles.avatar}
// // // // // // // // //             />
// // // // // // // // //             <View
// // // // // // // // //               style={[
// // // // // // // // //                 styles.statusDot,
// // // // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // // // //               ]}
// // // // // // // // //             />
// // // // // // // // //           </View>

// // // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // // // //               {item.adduser}
// // // // // // // // //             </Text>
// // // // // // // // //             <Text
// // // // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // // // //               numberOfLines={1}
// // // // // // // // //             >
// // // // // // // // //               {item.lastMessage}
// // // // // // // // //             </Text>
// // // // // // // // //           </View>

// // // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // // //             <View style={styles.badge}>
// // // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // // //             </View>
// // // // // // // // //           )}
// // // // // // // // //         </TouchableOpacity>

// // // // // // // // //         {/* <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // // //         </TouchableOpacity> */}
// // // // // // // // //       </View>
// // // // // // // // //     );
// // // // // // // // //   };

// // // // // // // // //   if (loading) {
// // // // // // // // //     return (
// // // // // // // // //       <View style={styles.loader}>
// // // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // // //       </View>
// // // // // // // // //     );
// // // // // // // // //   }

// // // // // // // // //   return (
// // // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // // //       <View style={styles.header}>
// // // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //         <TouchableOpacity onPress={() => navigation.navigate("test")}>
// // // // // // // // //           <Text style={styles.title}>My Chats 👋 {username}</Text>
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //         <TouchableOpacity
// // // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // // //           style={styles.iconBtn}
// // // // // // // // //         >
// // // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // // //         </TouchableOpacity>
// // // // // // // // //       </View>

// // // // // // // // //       <FlatList
// // // // // // // // //         data={users}
// // // // // // // // //         renderItem={renderItem}
// // // // // // // // //         keyExtractor={(item) => item.adduser}
// // // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // // //           <View
// // // // // // // // //             style={{
// // // // // // // // //               height: 1,
// // // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // // //               marginHorizontal: 70,
// // // // // // // // //             }}
// // // // // // // // //           />
// // // // // // // // //         )}
// // // // // // // // //       />
// // // // // // // // //     </View>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default ChatListNew;

// // // // // // // // // const styles = StyleSheet.create({
// // // // // // // // //   container: { flex: 1 },
// // // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // // //   header: {
// // // // // // // // //     backgroundColor: '#075E54',
// // // // // // // // //     flexDirection: 'row',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     paddingHorizontal: 16,
// // // // // // // // //     paddingVertical: 14,
// // // // // // // // //     justifyContent: 'space-between',
// // // // // // // // //   },
// // // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // // //   item: {
// // // // // // // // //     flexDirection: 'row',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     marginHorizontal: 12,
// // // // // // // // //     marginVertical: 6,
// // // // // // // // //     borderRadius: 10,
// // // // // // // // //     padding: 12,
// // // // // // // // //     elevation: 2,
// // // // // // // // //   },
// // // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // // //   statusDot: {
// // // // // // // // //     position: 'absolute',
// // // // // // // // //     bottom: 2,
// // // // // // // // //     right: 2,
// // // // // // // // //     width: 12,
// // // // // // // // //     height: 12,
// // // // // // // // //     borderRadius: 6,
// // // // // // // // //     borderWidth: 2,
// // // // // // // // //     borderColor: '#fff',
// // // // // // // // //   },
// // // // // // // // //   deleteBtn: {
// // // // // // // // //     backgroundColor: 'red',
// // // // // // // // //     padding: 8,
// // // // // // // // //     borderRadius: 20,
// // // // // // // // //     marginLeft: 10,
// // // // // // // // //   },
// // // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // // //   badge: {
// // // // // // // // //     backgroundColor: '#25D366',
// // // // // // // // //     borderRadius: 12,
// // // // // // // // //     minWidth: 24,
// // // // // // // // //     paddingHorizontal: 6,
// // // // // // // // //     paddingVertical: 2,
// // // // // // // // //     justifyContent: 'center',
// // // // // // // // //     alignItems: 'center',
// // // // // // // // //     marginLeft: 8,
// // // // // // // // //   },
// // // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // // });

























// // // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // // import {
// // // // // // // //   View,
// // // // // // // //   Text,
// // // // // // // //   FlatList,
// // // // // // // //   Image,
// // // // // // // //   TouchableOpacity,
// // // // // // // //   StyleSheet,
// // // // // // // //   ActivityIndicator,
// // // // // // // //   Alert,
// // // // // // // //   useColorScheme,
// // // // // // // // } from 'react-native';
// // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // // // const ChatListNew = () => {
// // // // // // // //   const [users, setUsers] = useState([]);
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [username, setUsername] = useState('');

// // // // // // // //   const navigation = useNavigation();
// // // // // // // //   const isFocused = useIsFocused();
// // // // // // // //   const scheme = useColorScheme();
// // // // // // // //   const isDark = scheme === 'dark';

// // // // // // // //   const { chatList, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // // //   const logout = async () => {
// // // // // // // //     try {
// // // // // // // //       await AsyncStorage.clear();
// // // // // // // //       if (socket && socket.connected) socket.disconnect();
// // // // // // // //       clearAll?.();
// // // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // // //     } catch (err) {
// // // // // // // //       console.log(err);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // // //     Alert.alert(
// // // // // // // //       "Delete Chat",
// // // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // // //       [
// // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // //         {
// // // // // // // //           text: "Delete",
// // // // // // // //           style: "destructive",
// // // // // // // //           onPress: async () => {
// // // // // // // //             const updated = users.filter(u => u.adduser !== userToDelete);
// // // // // // // //             setUsers(updated);

// // // // // // // //             // ✅ Local chatlist save karo
// // // // // // // //             await AsyncStorage.setItem(`chatlist_${username}`, JSON.stringify(updated));

// // // // // // // //             // ✅ Deleted list update karo
// // // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // // //               oldDeleted.push(userToDelete);
// // // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // // //             }
// // // // // // // //           }
// // // // // // // //         }
// // // // // // // //       ]
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   const openChat = async (item) => {
// // // // // // // //     await markChatAsRead(item.adduser);
// // // // // // // //     const updated = users.map(u =>
// // // // // // // //       u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
// // // // // // // //     );
// // // // // // // //     setUsers(updated);
// // // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // // //   };

// // // // // // // //   // ✅ Filter chats everytime chatList or focus changes
// // // // // // // //   useEffect(() => {
// // // // // // // //   const filterChats = async () => {
// // // // // // // //     const savedName = await AsyncStorage.getItem('username');
// // // // // // // //     if (!savedName) return;
// // // // // // // //     setUsername(savedName);

// // // // // // // //     let deleted = JSON.parse(await AsyncStorage.getItem(`deleted_${savedName}`)) || [];

// // // // // // // //     // ✅ Agar kisi deleted user ka naya message hai to deleted se hata do
// // // // // // // //     const activeUsers = chatList.filter(u =>
// // // // // // // //       deleted.includes(u.adduser) && (u.lastMessage || u.unreadCount > 0)
// // // // // // // //     ).map(u => u.adduser);

// // // // // // // //     if (activeUsers.length > 0) {
// // // // // // // //       deleted = deleted.filter(u => !activeUsers.includes(u));
// // // // // // // //       await AsyncStorage.setItem(`deleted_${savedName}`, JSON.stringify(deleted));
// // // // // // // //     }

// // // // // // // //     const filtered = chatList.filter(u => !deleted.includes(u.adduser));
// // // // // // // //     await AsyncStorage.setItem(`chatlist_${savedName}`, JSON.stringify(filtered));

// // // // // // // //     setUsers(filtered);
// // // // // // // //     setLoading(false);
// // // // // // // //   };

// // // // // // // //   if (isFocused) {
// // // // // // // //     filterChats();
// // // // // // // //   }
// // // // // // // // }, [chatList, isFocused]);


// // // // // // // //   const renderItem = ({ item }) => {
// // // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // // //     return (
// // // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // // //         <TouchableOpacity
// // // // // // // //           onPress={() => openChat(item)}
// // // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // // //         >
// // // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // // //             <Image
// // // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // // //               style={styles.avatar}
// // // // // // // //             />
// // // // // // // //             <View
// // // // // // // //               style={[
// // // // // // // //                 styles.statusDot,
// // // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // // //               ]}
// // // // // // // //             />
// // // // // // // //           </View>

// // // // // // // //           <View style={{ flex: 1 }}>
// // // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // // //               {item.adduser}
// // // // // // // //             </Text>
// // // // // // // //             <Text
// // // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // // //               numberOfLines={1}
// // // // // // // //             >
// // // // // // // //               {item.lastMessage}
// // // // // // // //             </Text>
// // // // // // // //           </View>

// // // // // // // //           {item.unreadCount > 0 && (
// // // // // // // //             <View style={styles.badge}>
// // // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // // //             </View>
// // // // // // // //           )}
// // // // // // // //         </TouchableOpacity>

// // // // // // // //         <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // // //         </TouchableOpacity>
// // // // // // // //       </View>
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   if (loading) {
// // // // // // // //     return (
// // // // // // // //       <View style={styles.loader}>
// // // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // // //       </View>
// // // // // // // //     );
// // // // // // // //   }

// // // // // // // //   return (
// // // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // // //       <View style={styles.header}>
// // // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // // //         </TouchableOpacity>
// // // // // // // //         <TouchableOpacity>
// // // // // // // //           <Text style={styles.title}>My Chats {`Hi 👏 ${username}`}</Text>
// // // // // // // //         </TouchableOpacity>
// // // // // // // //         <TouchableOpacity
// // // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // // //           style={styles.iconBtn}
// // // // // // // //         >
// // // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // // //         </TouchableOpacity>
// // // // // // // //       </View>

// // // // // // // //       <FlatList
// // // // // // // //         data={users}
// // // // // // // //         renderItem={renderItem}
// // // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // // //         ItemSeparatorComponent={() => (
// // // // // // // //           <View
// // // // // // // //             style={{
// // // // // // // //               height: 1,
// // // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // // //               marginHorizontal: 70,
// // // // // // // //             }}
// // // // // // // //           />
// // // // // // // //         )}
// // // // // // // //       />
// // // // // // // //     </View>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default ChatListNew;

// // // // // // // // const styles = StyleSheet.create({
// // // // // // // //   container: { flex: 1 },
// // // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // // //   header: {
// // // // // // // //     backgroundColor: '#075E54',
// // // // // // // //     flexDirection: 'row',
// // // // // // // //     alignItems: 'center',
// // // // // // // //     paddingHorizontal: 16,
// // // // // // // //     paddingVertical: 14,
// // // // // // // //     justifyContent: 'space-between',
// // // // // // // //   },
// // // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // // //   item: {
// // // // // // // //     flexDirection: 'row',
// // // // // // // //     alignItems: 'center',
// // // // // // // //     marginHorizontal: 12,
// // // // // // // //     marginVertical: 6,
// // // // // // // //     borderRadius: 10,
// // // // // // // //     padding: 12,
// // // // // // // //     elevation: 2,
// // // // // // // //   },
// // // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // // //   statusDot: {
// // // // // // // //     position: 'absolute',
// // // // // // // //     bottom: 2,
// // // // // // // //     right: 2,
// // // // // // // //     width: 12,
// // // // // // // //     height: 12,
// // // // // // // //     borderRadius: 6,
// // // // // // // //     borderWidth: 2,
// // // // // // // //     borderColor: '#fff',
// // // // // // // //   },
// // // // // // // //   deleteBtn: {
// // // // // // // //     backgroundColor: 'red',
// // // // // // // //     padding: 8,
// // // // // // // //     borderRadius: 20,
// // // // // // // //     marginLeft: 10,
// // // // // // // //   },
// // // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // // //   badge: {
// // // // // // // //     backgroundColor: '#25D366',
// // // // // // // //     borderRadius: 12,
// // // // // // // //     minWidth: 24,
// // // // // // // //     paddingHorizontal: 6,
// // // // // // // //     paddingVertical: 2,
// // // // // // // //     justifyContent: 'center',
// // // // // // // //     alignItems: 'center',
// // // // // // // //     marginLeft: 8,
// // // // // // // //   },
// // // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // // });




// // // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // // import {
// // // // // // //   View,
// // // // // // //   Text,
// // // // // // //   FlatList,
// // // // // // //   Image,
// // // // // // //   TouchableOpacity,
// // // // // // //   StyleSheet,
// // // // // // //   ActivityIndicator,
// // // // // // //   Alert,
// // // // // // //   useColorScheme,
// // // // // // // } from 'react-native';
// // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // // const ChatListNew = () => {
// // // // // // //   const [username, setUsername] = useState('');
// // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // //   const navigation = useNavigation();
// // // // // // //   const isFocused = useIsFocused();
// // // // // // //   const scheme = useColorScheme();
// // // // // // //   const isDark = scheme === 'dark';

// // // // // // //   // ✅ visibleChats lo, galat nahi!
// // // // // // //   const { visibleChats, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // // //   const logout = async () => {
// // // // // // //     try {
// // // // // // //       await AsyncStorage.clear();
// // // // // // //       clearAll?.();
// // // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // // //     } catch (err) {
// // // // // // //       console.log(err);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleDelete = async (userToDelete) => {
// // // // // // //     Alert.alert(
// // // // // // //       "Delete Chat",
// // // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // // //       [
// // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // //         {
// // // // // // //           text: "Delete",
// // // // // // //           style: "destructive",
// // // // // // //           onPress: async () => {
// // // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // // //               oldDeleted.push(userToDelete);
// // // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // // //             }
// // // // // // //           }
// // // // // // //         }
// // // // // // //       ]
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const openChat = async (item) => {
// // // // // // //     await markChatAsRead(item.adduser);
// // // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // // //   };

// // // // // // //   useEffect(() => {
// // // // // // //     const loadName = async () => {
// // // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // // //         const isprimun = await AsyncStorage.getItem('isPremium');
// // // // // // //           const priexdate = await AsyncStorage.getItem('premiumExpiry');

// // // // // // //         //   if (isprimun && priexdate) {
// // // // // // //         //      Alert.alert("ads not shwoing")
// // // // // // //         //   }
// // // // // // //         //   else{
// // // // // // //         //     Alert.alert("plse play now ")
// // // // // // //         //   }

// // // // // // //           console.log(isprimun,priexdate)
// // // // // // //       if (savedName) setUsername(savedName);
// // // // // // //     };
// // // // // // //     loadName();
// // // // // // //     setLoading(false);
// // // // // // //   }, [isFocused]);

// // // // // // //   const renderItem = ({ item }) => {
// // // // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // // // //     return (
// // // // // // //       <View style={[styles.item, { backgroundColor: isDark ? '#1c1c1c' : '#fff' }]}>
// // // // // // //         <TouchableOpacity
// // // // // // //           onPress={() => openChat(item)}
// // // // // // //           style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}
// // // // // // //         >
// // // // // // //           <View style={{ position: 'relative' }}>
// // // // // // //             <Image
// // // // // // //               source={{ uri: `https://ui-avatars.com/api/?name=${item.adduser}` }}
// // // // // // //               style={styles.avatar}
// // // // // // //             />
// // // // // // //             <View
// // // // // // //               style={[
// // // // // // //                 styles.statusDot,
// // // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // // //               ]}
// // // // // // //             />
// // // // // // //           </View>

// // // // // // //           <View style={{ flex: 1 }}>
// // // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // // //               {item.adduser}
// // // // // // //             </Text>
// // // // // // //             <Text
// // // // // // //               style={[styles.lastMessage, { color: isDark ? '#bbb' : '#666' }]}
// // // // // // //               numberOfLines={1}
// // // // // // //             >
// // // // // // //               {item.lastMessage}
// // // // // // //             </Text>
// // // // // // //           </View>

// // // // // // //           {item.unreadCount > 0 && (
// // // // // // //             <View style={styles.badge}>
// // // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // // //             </View>
// // // // // // //           )}
// // // // // // //         </TouchableOpacity>

// // // // // // //         {/* <TouchableOpacity onPress={() => handleDelete(item.adduser)} style={styles.deleteBtn}>
// // // // // // //           <Icon name="delete" size={20} color="#fff" />
// // // // // // //         </TouchableOpacity> */}
// // // // // // //       </View>
// // // // // // //     );
// // // // // // //   };

// // // // // // //   if (loading) {
// // // // // // //     return (
// // // // // // //       <View style={styles.loader}>
// // // // // // //         <ActivityIndicator size="large" color="#075E54" />
// // // // // // //       </View>
// // // // // // //     );
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f0f0f0' }]}>
// // // // // // //       <View style={styles.header}>
// // // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // // //           <Icon name="logout" size={22} color="white" />
// // // // // // //         </TouchableOpacity>
// // // // // // //         <TouchableOpacity onPress={()=>navigation.navigate("pyment",{username:username})}>
// // // // // // //           <Text style={styles.title}>My Chats {`Hi 👏 ${username}`}</Text>
// // // // // // //         </TouchableOpacity>
// // // // // // //         <TouchableOpacity
// // // // // // //           onPress={() => navigation.navigate('search')}
// // // // // // //           style={styles.iconBtn}
// // // // // // //         >
// // // // // // //           <Icon name="search1" size={22} color="white" />
// // // // // // //         </TouchableOpacity>
// // // // // // //       </View>

// // // // // // //       <FlatList
// // // // // // //         data={visibleChats}
// // // // // // //         renderItem={renderItem}
// // // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // // //         ItemSeparatorComponent={() => (
// // // // // // //           <View
// // // // // // //             style={{
// // // // // // //               height: 1,
// // // // // // //               backgroundColor: isDark ? '#333' : '#eee',
// // // // // // //               marginHorizontal: 70,
// // // // // // //             }}
// // // // // // //           />
// // // // // // //         )}
// // // // // // //       />
// // // // // // //     </View>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default ChatListNew;

// // // // // // // const styles = StyleSheet.create({
// // // // // // //   container: { flex: 1 },
// // // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // // //   header: {
// // // // // // //     backgroundColor: '#075E54',
// // // // // // //     flexDirection: 'row',
// // // // // // //     alignItems: 'center',
// // // // // // //     paddingHorizontal: 16,
// // // // // // //     paddingVertical: 14,
// // // // // // //     justifyContent: 'space-between',
// // // // // // //   },
// // // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // // //   iconBtn: { padding: 8, backgroundColor: '#128C7E', borderRadius: 20 },
// // // // // // //   item: {
// // // // // // //     flexDirection: 'row',
// // // // // // //     alignItems: 'center',
// // // // // // //     marginHorizontal: 12,
// // // // // // //     marginVertical: 6,
// // // // // // //     borderRadius: 10,
// // // // // // //     padding: 12,
// // // // // // //     elevation: 2,
// // // // // // //   },
// // // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // // //   statusDot: {
// // // // // // //     position: 'absolute',
// // // // // // //     bottom: 2,
// // // // // // //     right: 2,
// // // // // // //     width: 12,
// // // // // // //     height: 12,
// // // // // // //     borderRadius: 6,
// // // // // // //     borderWidth: 2,
// // // // // // //     borderColor: '#fff',
// // // // // // //   },
// // // // // // //   deleteBtn: {
// // // // // // //     backgroundColor: 'red',
// // // // // // //     padding: 8,
// // // // // // //     borderRadius: 20,
// // // // // // //     marginLeft: 10,
// // // // // // //   },
// // // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // // //   badge: {
// // // // // // //     backgroundColor: '#25D366',
// // // // // // //     borderRadius: 12,
// // // // // // //     minWidth: 24,
// // // // // // //     paddingHorizontal: 6,
// // // // // // //     paddingVertical: 2,
// // // // // // //     justifyContent: 'center',
// // // // // // //     alignItems: 'center',
// // // // // // //     marginLeft: 8,
// // // // // // //   },
// // // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // // // });



























// // // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // // import {
// // // // // //   View,
// // // // // //   Text,
// // // // // //   FlatList,
// // // // // //   Image,
// // // // // //   TouchableOpacity,
// // // // // //   StyleSheet,
// // // // // //   ActivityIndicator,
// // // // // //   Alert,
// // // // // //   useColorScheme,
// // // // // // } from 'react-native';
// // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // // import LinearGradient from 'react-native-linear-gradient'; // ✅ Gradient background
// // // // // // import { ChatContext } from '../component/contexapi';

// // // // // // const ChatListNew = () => {
// // // // // //   const [username, setUsername] = useState('');
// // // // // //   const [loading, setLoading] = useState(true);

// // // // // //   const navigation = useNavigation();
// // // // // //   const isFocused = useIsFocused();
// // // // // //   const scheme = useColorScheme();
// // // // // //   const isDark = scheme === 'dark';

// // // // // //   const { visibleChats, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // // //   const logout = async () => {
// // // // // //     try {
// // // // // //       await AsyncStorage.clear();
// // // // // //       clearAll?.();
// // // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // // //     } catch (err) {
// // // // // //       console.log(err);
// // // // // //     }
// // // // // //   };

// // // // // //   const handleDelete = async (userToDelete) => {
// // // // // //     Alert.alert(
// // // // // //       "Delete Chat",
// // // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // // //       [
// // // // // //         { text: "Cancel", style: "cancel" },
// // // // // //         {
// // // // // //           text: "Delete",
// // // // // //           style: "destructive",
// // // // // //           onPress: async () => {
// // // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // // //               oldDeleted.push(userToDelete);
// // // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // // //             }
// // // // // //           }
// // // // // //         }
// // // // // //       ]
// // // // // //     );
// // // // // //   };

// // // // // //   const openChat = async (item) => {
// // // // // //     await markChatAsRead(item.adduser);
// // // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     const loadName = async () => {
// // // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // // //       const isprimun = await AsyncStorage.getItem('isPremium');
// // // // // //       const priexdate = await AsyncStorage.getItem('premiumExpiry');

// // // // // //       console.log(isprimun, priexdate);

// // // // // //       if (savedName) setUsername(savedName);
// // // // // //     };
// // // // // //     loadName();
// // // // // //     setLoading(false);
// // // // // //   }, [isFocused]);
// // // // // // const renderItem = ({ item }) => {
// // // // // //   const isOnline = onlineUsers.includes(item.adduser);

// // // // // //   return (
// // // // // //     <TouchableOpacity
// // // // // //       onPress={() => openChat(item)}
// // // // // //       activeOpacity={0.8}
// // // // // //     >
// // // // // //       <LinearGradient
// // // // // //         colors={isDark ? ['#333', '#222'] : ['#ffffff', '#f1f1f1']}
// // // // // //         style={styles.item}
// // // // // //       >
// // // // // //         <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
// // // // // //           <View style={{ position: 'relative' }}>
// // // // // //             {/* ✅ Replace Image with Icon */}
// // // // // //             <Icon
// // // // // //               name="user" // or "account-circle"
// // // // // //               size={50}
// // // // // //               color={isDark ? '#bbb' : '#555'}
// // // // // //               style={styles.avatarIcon}
// // // // // //             />

// // // // // //             <View
// // // // // //               style={[
// // // // // //                 styles.statusDot,
// // // // // //                 { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // // //               ]}
// // // // // //             />
// // // // // //           </View>

// // // // // //           <View style={{ flex: 1 }}>
// // // // // //             <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // // //               {item.adduser}
// // // // // //             </Text>
// // // // // //             <Text
// // // // // //               style={[styles.lastMessage, { color: isDark ? '#ccc' : '#666' }]}
// // // // // //               numberOfLines={1}
// // // // // //             >
// // // // // //               {item.lastMessage}
// // // // // //             </Text>
// // // // // //           </View>

// // // // // //           {item.unreadCount > 0 && (
// // // // // //             <View style={styles.badge}>
// // // // // //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // // //             </View>
// // // // // //           )}
// // // // // //         </View>
// // // // // //       </LinearGradient>
// // // // // //     </TouchableOpacity>
// // // // // //   );
// // // // // // };


// // // // // //   if (loading) {
// // // // // //     return (
// // // // // //       <View style={styles.loader}>
// // // // // //         <ActivityIndicator size="large" color="#FF6F61" />
// // // // // //       </View>
// // // // // //     );
// // // // // //   }

// // // // // //   return (
// // // // // //     <LinearGradient
// // // // // //       colors={isDark ? ['#0f0f0f', '#1c1c1c'] : ['#FF6F61', '#DE4313']}
// // // // // //       style={styles.container}
// // // // // //     >
// // // // // //       <View style={styles.header}>
// // // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // // //           <Icon name="logout" size={22} color="#fff" />
// // // // // //         </TouchableOpacity>
// // // // // //         <Text style={styles.title}>Hi 👋 {username}</Text>
// // // // // //         <TouchableOpacity
// // // // // //           onPress={() => navigation.navigate('search')}
// // // // // //           style={styles.iconBtn}
// // // // // //         >
// // // // // //           <Icon name="search1" size={22} color="#fff" />
// // // // // //         </TouchableOpacity>
// // // // // //       </View>

// // // // // //       <FlatList
// // // // // //         data={visibleChats}
// // // // // //         renderItem={renderItem}
// // // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // // //         ListEmptyComponent={
// // // // // //           <View style={styles.empty}>
// // // // // //             <Text style={{ color: '#fff', fontSize: 16 }}>No chats yet. Search and start!</Text>
// // // // // //           </View>
// // // // // //         }
// // // // // //       />

// // // // // //       <TouchableOpacity
// // // // // //         style={styles.paymentBtn}
// // // // // //         onPress={() => navigation.navigate("pyment", { username })}
// // // // // //       >
// // // // // //         <Text style={styles.paymentBtnText}>Go Premium</Text>
// // // // // //       </TouchableOpacity>
// // // // // //     </LinearGradient>
// // // // // //   );
// // // // // // };

// // // // // // export default ChatListNew;

// // // // // // const styles = StyleSheet.create({
// // // // // //   container: { flex: 1 },
// // // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // // //   header: {
// // // // // //     flexDirection: 'row',
// // // // // //     alignItems: 'center',
// // // // // //     justifyContent: 'space-between',
// // // // // //     paddingHorizontal: 16,
// // // // // //     paddingVertical: 20,
// // // // // //   },
// // // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // // //   iconBtn: {
// // // // // //     backgroundColor: 'rgba(255,255,255,0.2)',
// // // // // //     padding: 8,
// // // // // //     borderRadius: 20,
// // // // // //   },
// // // // // //   item: {
// // // // // //     flexDirection: 'row',
// // // // // //     alignItems: 'center',
// // // // // //     marginHorizontal: 16,
// // // // // //     marginVertical: 8,
// // // // // //     borderRadius: 12,
// // // // // //     padding: 12,
// // // // // //     elevation: 2,
// // // // // //   },
// // // // // //   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
// // // // // //   statusDot: {
// // // // // //     position: 'absolute',
// // // // // //     bottom: 2,
// // // // // //     right: 2,
// // // // // //     width: 12,
// // // // // //     height: 12,
// // // // // //     borderRadius: 6,
// // // // // //     borderWidth: 2,
// // // // // //     borderColor: '#fff',
// // // // // //   },
// // // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // // //   badge: {
// // // // // //     backgroundColor: '#25D366',
// // // // // //     borderRadius: 12,
// // // // // //     minWidth: 24,
// // // // // //     paddingHorizontal: 6,
// // // // // //     paddingVertical: 2,
// // // // // //     justifyContent: 'center',
// // // // // //     alignItems: 'center',
// // // // // //     marginLeft: 8,
// // // // // //   },
// // // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // // //   paymentBtn: {
// // // // // //     position: 'absolute',
// // // // // //     bottom: 30,
// // // // // //     right: 20,
// // // // // //     backgroundColor: '#fff',
// // // // // //     paddingVertical: 12,
// // // // // //     paddingHorizontal: 20,
// // // // // //     borderRadius: 30,
// // // // // //     elevation: 3,
// // // // // //   },
// // // // // //   paymentBtnText: {
// // // // // //     color: '#FF6F61',
// // // // // //     fontWeight: '700',
// // // // // //     fontSize: 15,
// // // // // //   },
// // // // // //   empty: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
// // // // // // });






















// // // // // import React, { useEffect, useState, useContext } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   Text,
// // // // //   FlatList,
// // // // //   TouchableOpacity,
// // // // //   StyleSheet,
// // // // //   ActivityIndicator,
// // // // //   Alert,
// // // // //   useColorScheme,
// // // // // } from 'react-native';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // // import LinearGradient from 'react-native-linear-gradient'; // ✅ Gradient background
// // // // // import { ChatContext } from '../component/contexapi';

// // // // // const ChatListNew = () => {
// // // // //   const [username, setUsername] = useState('');
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   const navigation = useNavigation();
// // // // //   const isFocused = useIsFocused();
// // // // //   const isDark = useColorScheme() === 'dark';

// // // // //   const { visibleChats, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // // //   const logout = async () => {
// // // // //     try {
// // // // //       await AsyncStorage.clear();
// // // // //       clearAll?.();
// // // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // // //     } catch (err) {
// // // // //       console.log(err);
// // // // //     }
// // // // //   };

// // // // //   const handleDelete = async (userToDelete) => {
// // // // //     Alert.alert(
// // // // //       "Delete Chat",
// // // // //       `Are you sure you want to delete chat with ${userToDelete}?`,
// // // // //       [
// // // // //         { text: "Cancel", style: "cancel" },
// // // // //         {
// // // // //           text: "Delete",
// // // // //           style: "destructive",
// // // // //           onPress: async () => {
// // // // //             const oldDeleted = JSON.parse(await AsyncStorage.getItem(`deleted_${username}`)) || [];
// // // // //             if (!oldDeleted.includes(userToDelete)) {
// // // // //               oldDeleted.push(userToDelete);
// // // // //               await AsyncStorage.setItem(`deleted_${username}`, JSON.stringify(oldDeleted));
// // // // //             }
// // // // //           }
// // // // //         }
// // // // //       ]
// // // // //     );
// // // // //   };

// // // // //   const openChat = async (item) => {
// // // // //     await markChatAsRead(item.adduser);
// // // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     const loadName = async () => {
// // // // //       const savedName = await AsyncStorage.getItem('username');
// // // // //       if (savedName) setUsername(savedName);
// // // // //     };
// // // // //     loadName();
// // // // //     setLoading(false);
// // // // //   }, [isFocused]);

// // // // //   const renderItem = ({ item }) => {
// // // // //     const isOnline = onlineUsers.includes(item.adduser);

// // // // //     return (
// // // // //       <TouchableOpacity
// // // // //         onPress={() => openChat(item)}
// // // // //         activeOpacity={0.8}
// // // // //       >
// // // // //         <LinearGradient
// // // // //           colors={isDark ? ['#333', '#222'] : ['#ffffff', '#f1f1f1']}
// // // // //           style={styles.item}
// // // // //         >
// // // // //           <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
// // // // //             {/* ✅ WhatsApp style round icon */}
// // // // //             <View style={styles.avatarWrapper}>
// // // // //               <Icon
// // // // //                 name="user"
// // // // //                 size={28}
// // // // //                 color="#fff"
// // // // //               />
// // // // //               <View
// // // // //                 style={[
// // // // //                   styles.statusDot,
// // // // //                   { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // // //                 ]}
// // // // //               />
// // // // //             </View>

// // // // //             <View style={{ flex: 1 }}>
// // // // //               <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // // //                 {item.adduser}
// // // // //               </Text>
// // // // //               <Text
// // // // //                 style={[styles.lastMessage, { color: isDark ? '#ccc' : '#666' }]}
// // // // //                 numberOfLines={1}
// // // // //               >
// // // // //                 {item.lastMessage}
// // // // //               </Text>
// // // // //             </View>

// // // // //             {item.unreadCount > 0 && (
// // // // //               <View style={styles.badge}>
// // // // //                 <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // // //               </View>
// // // // //             )}
// // // // //           </View>
// // // // //         </LinearGradient>
// // // // //       </TouchableOpacity>
// // // // //     );
// // // // //   };

// // // // //   if (loading) {
// // // // //     return (
// // // // //       <View style={styles.loader}>
// // // // //         <ActivityIndicator size="large" color="#FF6F61" />
// // // // //       </View>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <LinearGradient
// // // // //       colors={isDark ? ['#0f0f0f', '#1c1c1c'] : ['#FF6F61', '#DE4313']}
// // // // //       style={styles.container}
// // // // //     >
// // // // //       <View style={styles.header}>
// // // // //         <TouchableOpacity onPress={logout} style={styles.iconBtn}>
// // // // //           <Icon name="logout" size={22} color="#fff" />
// // // // //         </TouchableOpacity>
// // // // //         <Text style={styles.title}>Hi 👋 {username}</Text>
// // // // //         <TouchableOpacity
// // // // //           onPress={() => navigation.navigate('search')}
// // // // //           style={styles.iconBtn}
// // // // //         >
// // // // //           <Icon name="search1" size={22} color="#fff" />
// // // // //         </TouchableOpacity>
// // // // //       </View>

// // // // //       <FlatList
// // // // //         data={visibleChats}
// // // // //         renderItem={renderItem}
// // // // //         keyExtractor={(item, idx) => idx.toString()}
// // // // //         contentContainerStyle={{ paddingBottom: 16 }}
// // // // //         ListEmptyComponent={
// // // // //           <View style={styles.empty}>
// // // // //             <Text style={{ color: '#fff', fontSize: 16 }}>No chats yet. Search and start!</Text>
// // // // //           </View>
// // // // //         }
// // // // //       />

// // // // //       <TouchableOpacity
// // // // //         style={styles.paymentBtn}
// // // // //         onPress={() => navigation.navigate("pyment", { username })}
// // // // //       >
// // // // //         <Text style={styles.paymentBtnText}>Go Premium</Text>
// // // // //       </TouchableOpacity>
// // // // //     </LinearGradient>
// // // // //   );
// // // // // };

// // // // // export default ChatListNew;

// // // // // const styles = StyleSheet.create({
// // // // //   container: { flex: 1 },
// // // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // // //   header: {
// // // // //     flexDirection: 'row',
// // // // //     alignItems: 'center',
// // // // //     justifyContent: 'space-between',
// // // // //     paddingHorizontal: 16,
// // // // //     paddingVertical: 20,
// // // // //   },
// // // // //   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
// // // // //   iconBtn: {
// // // // //     backgroundColor: 'rgba(255,255,255,0.2)',
// // // // //     padding: 8,
// // // // //     borderRadius: 20,
// // // // //   },
// // // // //   item: {
// // // // //     flexDirection: 'row',
// // // // //     alignItems: 'center',
// // // // //     marginHorizontal: 16,
// // // // //     marginVertical: 8,
// // // // //     borderRadius: 12,
// // // // //     padding: 12,
// // // // //     elevation: 2,
// // // // //   },
// // // // //   avatarWrapper: {
// // // // //     width: 50,
// // // // //     height: 50,
// // // // //     borderRadius: 25,
// // // // //     backgroundColor: '#888',
// // // // //     justifyContent: 'center',
// // // // //     alignItems: 'center',
// // // // //     marginRight: 12,
// // // // //   },
// // // // //   statusDot: {
// // // // //     position: 'absolute',
// // // // //     bottom: 2,
// // // // //     right: 2,
// // // // //     width: 12,
// // // // //     height: 12,
// // // // //     borderRadius: 6,
// // // // //     borderWidth: 2,
// // // // //     borderColor: '#fff',
// // // // //   },
// // // // //   name: { fontSize: 16, fontWeight: '600' },
// // // // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // // // //   badge: {
// // // // //     backgroundColor: '#25D366',
// // // // //     borderRadius: 12,
// // // // //     minWidth: 24,
// // // // //     paddingHorizontal: 6,
// // // // //     paddingVertical: 2,
// // // // //     justifyContent: 'center',
// // // // //     alignItems: 'center',
// // // // //     marginLeft: 8,
// // // // //   },
// // // // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // // // //   paymentBtn: {
// // // // //     position: 'absolute',
// // // // //     bottom: 30,
// // // // //     right: 20,
// // // // //     backgroundColor: '#fff',
// // // // //     paddingVertical: 12,
// // // // //     paddingHorizontal: 20,
// // // // //     borderRadius: 30,
// // // // //     elevation: 3,
// // // // //   },
// // // // //   paymentBtnText: {
// // // // //     color: '#FF6F61',
// // // // //     fontWeight: '700',
// // // // //     fontSize: 15,
// // // // //   },
// // // // //   empty: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
// // // // // });













































// // // // import React, { useEffect, useState, useContext } from 'react';
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   FlatList,
// // // //   TouchableOpacity,
// // // //   StyleSheet,
// // // //   ActivityIndicator,
// // // //   Alert,
// // // //   useColorScheme,
// // // //   StatusBar,
// // // // } from 'react-native';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // // import Icon from 'react-native-vector-icons/AntDesign';
// // // // import LinearGradient from 'react-native-linear-gradient';
// // // // import { ChatContext } from '../component/contexapi';

// // // // // ✅ ✅ ✅ Custom Header Component
// // // // const CustomHeader = ({ username, onLogout, onSearch, isDark }) => {
// // // //   return (
// // // //     <LinearGradient
// // // //       colors={isDark ? ['#0f0f0f', '#1c1c1c'] : ['#FF6F61', '#DE4313']}
// // // //       style={styles.headerContainer}
// // // //     >
// // // //       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
// // // //       <TouchableOpacity onPress={onLogout} style={styles.iconBtn}>
// // // //         <Icon name="logout" size={22} color="#fff" />
// // // //       </TouchableOpacity>
// // // //       <Text style={styles.headerTitle}>Hi 👋 {username}</Text>
// // // //       <TouchableOpacity onPress={onSearch} style={styles.iconBtn}>
// // // //         <Icon name="search1" size={22} color="#fff" />
// // // //       </TouchableOpacity>
// // // //     </LinearGradient>
// // // //   );
// // // // };

// // // // const ChatListNew = () => {
// // // //   const [username, setUsername] = useState('');
// // // //   const [loading, setLoading] = useState(true);

// // // //   const navigation = useNavigation();
// // // //   const isFocused = useIsFocused();
// // // //   const isDark = useColorScheme() === 'dark';

// // // //   const { visibleChats, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // // //   const logout = async () => {
// // // //     try {
// // // //       await AsyncStorage.clear();
// // // //       clearAll?.();
// // // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // // //     } catch (err) {
// // // //       console.log(err);
// // // //     }
// // // //   };

// // // //   const openChat = async (item) => {
// // // //     await markChatAsRead(item.adduser);
// // // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // // //   };

// // // //   useEffect(() => {
// // // //     const loadName = async () => {
// // // //       const savedName = await AsyncStorage.getItem('username');
// // // //       if (savedName) setUsername(savedName);
// // // //     };
// // // //     loadName();
// // // //     setLoading(false);
// // // //   }, [isFocused]);

// // // //   const renderItem = ({ item }) => {
// // // //     const isOnline = onlineUsers.includes(item.adduser);
// // // //     const firstLetter = item.adduser.charAt(0).toUpperCase();

// // // //     return (
// // // //       <TouchableOpacity onPress={() => openChat(item)} activeOpacity={0.8}>
// // // //         <LinearGradient
// // // //           colors={isDark ? ['#333', '#222'] : ['#ffffff', '#f1f1f1']}
// // // //           style={styles.item}
// // // //         >
// // // //           <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
// // // //             <View style={styles.avatarWrapper}>
// // // //               <Text style={styles.avatarText}>{firstLetter}</Text>
// // // //               <View
// // // //                 style={[
// // // //                   styles.statusDot,
// // // //                   { backgroundColor: isOnline ? '#25D366' : (isDark ? '#555' : '#ccc') },
// // // //                 ]}
// // // //               />
// // // //             </View>

// // // //             <View style={{ flex: 1 }}>
// // // //               <Text style={[styles.name, { color: isDark ? '#fff' : '#333' }]}>
// // // //                 {item.adduser}
// // // //               </Text>
// // // //               <Text
// // // //                 style={[styles.lastMessage, { color: isDark ? '#ccc' : '#666' }]}
// // // //                 numberOfLines={1}
// // // //               >
// // // //                 {item.lastMessage}
// // // //               </Text>
// // // //             </View>

// // // //             {item.unreadCount > 0 && (
// // // //               <View style={styles.badge}>
// // // //                 <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // // //               </View>
// // // //             )}
// // // //           </View>
// // // //         </LinearGradient>
// // // //       </TouchableOpacity>
// // // //     );
// // // //   };

// // // //   if (loading) {
// // // //     return (
// // // //       <View style={styles.loader}>
// // // //         <ActivityIndicator size="large" color="#FF6F61" />
// // // //       </View>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <CustomHeader
// // // //         username={username}
// // // //         onLogout={logout}
// // // //         onSearch={() => navigation.navigate('search')}
// // // //         isDark={isDark}
// // // //       />

// // // //       <FlatList
// // // //         data={visibleChats}
// // // //         renderItem={renderItem}
// // // //         keyExtractor={(item, idx) => idx.toString()}
// // // //         contentContainerStyle={{ paddingBottom: 80, paddingTop: 10 }}
// // // //         ListEmptyComponent={
// // // //           <View style={styles.empty}>
// // // //             <Text style={{ color: '#666', fontSize: 16 }}>No chats yet. Search and start!</Text>
// // // //           </View>
// // // //         }
// // // //       />

// // // //       <TouchableOpacity
// // // //         style={styles.paymentBtn}
// // // //         onPress={() => navigation.navigate("pyment", { username })}
// // // //       >
// // // //         <Text style={styles.paymentBtnText}>Go Premium</Text>
// // // //       </TouchableOpacity>
// // // //     </View>
// // // //   );
// // // // };

// // // // export default ChatListNew;

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1, backgroundColor: '#f8f8f8' },
// // // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // // //   // ✅ Custom Header styles
// // // //   headerContainer: {
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     justifyContent: 'space-between',
// // // //     paddingHorizontal: 16,
// // // //     paddingVertical: 14,
// // // //     elevation: 4,
// // // //     shadowColor: '#000',
// // // //     shadowOpacity: 0.1,
// // // //     shadowOffset: { width: 0, height: 2 },
// // // //     shadowRadius: 3,
// // // //   },
// // // //   headerTitle: {
// // // //     color: '#fff',
// // // //     fontSize: 18,
// // // //     fontWeight: 'bold',
// // // //   },
// // // //   iconBtn: {
// // // //     backgroundColor: 'rgba(255,255,255,0.2)',
// // // //     padding: 8,
// // // //     borderRadius: 20,
// // // //   },

// // // //   item: {
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     marginHorizontal: 16,
// // // //     marginVertical: 8,
// // // //     borderRadius: 12,
// // // //     padding: 12,
// // // //     elevation: 2,
// // // //   },
// // // //   avatarWrapper: {
// // // //     width: 50,
// // // //     height: 50,
// // // //     borderRadius: 25,
// // // //     backgroundColor: '#888',
// // // //     justifyContent: 'center',
// // // //     alignItems: 'center',
// // // //     marginRight: 12,
// // // //     position: 'relative',
// // // //   },
// // // //   avatarText: {
// // // //     color: '#fff',
// // // //     fontSize: 22,
// // // //     fontWeight: 'bold',
// // // //   },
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
// // // //   paymentBtn: {
// // // //     position: 'absolute',
// // // //     bottom: 30,
// // // //     right: 20,
// // // //     backgroundColor: '#FF6F61',
// // // //     paddingVertical: 12,
// // // //     paddingHorizontal: 20,
// // // //     borderRadius: 30,
// // // //     elevation: 3,
// // // //   },
// // // //   paymentBtnText: {
// // // //     color: '#fff',
// // // //     fontWeight: '700',
// // // //     fontSize: 15,
// // // //   },
// // // //   empty: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
// // // // });




















// // // // ⏬ NO CHANGE IN IMPORTS

// // // import React, { useEffect, useState, useContext } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   FlatList,
// // //   TouchableOpacity,
// // //   StyleSheet,
// // //   ActivityIndicator,
// // //   Alert,
// // //   useColorScheme,
// // //   StatusBar,
// // // } from 'react-native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // // import Icon from 'react-native-vector-icons/AntDesign';
// // // import LinearGradient from 'react-native-linear-gradient';
// // // import { ChatContext } from '../component/contexapi';

// // // // ✅ Custom Header (same)
// // // const CustomHeader = ({ username, onLogout, onSearch, isDark }) => {
// // //   return (
// // //     <LinearGradient
// // //       colors={['#000', '#000']} // FULL BLACK
// // //       style={styles.headerContainer}
// // //     >
// // //       <StatusBar barStyle="light-content" />
// // //       <TouchableOpacity onPress={onLogout} style={styles.iconBtn}>
// // //         <Icon name="logout" size={22} color="#fff" />
// // //       </TouchableOpacity>
// // //       <Text style={styles.headerTitle}>Hi 👋 {username}</Text>
// // //       <TouchableOpacity onPress={onSearch} style={styles.iconBtn}>
// // //         <Icon name="search1" size={22} color="#fff" />
// // //       </TouchableOpacity>
// // //     </LinearGradient>
// // //   );
// // // };

// // // const ChatListNew = () => {
// // //   const [username, setUsername] = useState('');
// // //   const [loading, setLoading] = useState(true);

// // //   const navigation = useNavigation();
// // //   const isFocused = useIsFocused();
// // //   const isDark = true; // ✅ FORCE DARK ALWAYS

// // //   const { visibleChats, clearAll, markChatAsRead, onlineUsers } = useContext(ChatContext);

// // //   const logout = async () => {
// // //     try {
// // //       await AsyncStorage.clear();
// // //       clearAll?.();
// // //       navigation.reset({ index: 0, routes: [{ name: 'singup' }] });
// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   const openChat = async (item) => {
// // //     await markChatAsRead(item.adduser);
// // //     navigation.navigate('chatroom', { otherUser: item.adduser });
// // //   };

// // //   useEffect(() => {
// // //     const loadName = async () => {
// // //       const savedName = await AsyncStorage.getItem('username');
// // //       if (savedName) setUsername(savedName);
// // //     };
// // //     loadName();
// // //     setLoading(false);
// // //   }, [isFocused]);

// // //   const renderItem = ({ item }) => {
// // //     const isOnline = onlineUsers.includes(item.adduser);
// // //     const firstLetter = item.adduser.charAt(0).toUpperCase();

// // //     return (
// // //       <TouchableOpacity onPress={() => openChat(item)} activeOpacity={0.8}>
// // //         <LinearGradient
// // //           colors={['#111', '#000']} // ✅ BLACK CHAT CARD
// // //           style={styles.item}
// // //         >
// // //           <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
// // //             <View style={styles.avatarWrapper}>
// // //               <Text style={styles.avatarText}>{firstLetter}</Text>
// // //               <View
// // //                 style={[
// // //                   styles.statusDot,
// // //                   { backgroundColor: isOnline ? '#25D366' : '#555' },
// // //                 ]}
// // //               />
// // //             </View>

// // //             <View style={{ flex: 1 }}>
// // //               <Text style={[styles.name, { color: '#fff' }]}>
// // //                 {item.adduser}
// // //               </Text>
// // //               <Text
// // //                 style={[styles.lastMessage, { color: '#ccc' }]}
// // //                 numberOfLines={1}
// // //               >
// // //                 {item.lastMessage}
// // //               </Text>
// // //             </View>

// // //             {item.unreadCount > 0 && (
// // //               <View style={styles.badge}>
// // //                 <Text style={styles.badgeText}>{item.unreadCount}</Text>
// // //               </View>
// // //             )}
// // //           </View>
// // //         </LinearGradient>
// // //       </TouchableOpacity>
// // //     );
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <View style={[styles.loader, { backgroundColor: '#000' }]}>
// // //         <ActivityIndicator size="large" color="#FF6F61" />
// // //       </View>
// // //     );
// // //   }

// // //   return (
// // //     <View style={[styles.container, { backgroundColor: '#000' }]}>
// // //       <CustomHeader
// // //         username={username}
// // //         onLogout={logout}
// // //         onSearch={() => navigation.navigate('search')}
// // //         isDark={isDark}
// // //       />

// // //       <FlatList
// // //         data={visibleChats}
// // //         renderItem={renderItem}
// // //         keyExtractor={(item, idx) => idx.toString()}
// // //         contentContainerStyle={{ paddingBottom: 80, paddingTop: 10 }}
// // //         ListEmptyComponent={
// // //           <View style={styles.empty}>
// // //             <Text style={{ color: '#999', fontSize: 16 }}>No chats yet. Search and start!</Text>
// // //           </View>
// // //         }
// // //       />

// // //       <TouchableOpacity
// // //         style={styles.paymentBtn}
// // //         onPress={() => navigation.navigate("pyment", { username })}
// // //       >
// // //         <Text style={styles.paymentBtnText}>Go Premium</Text>
// // //       </TouchableOpacity>
// // //     </View>
// // //   );
// // // };

// // // export default ChatListNew;

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1 },
// // //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

// // //   headerContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     justifyContent: 'space-between',
// // //     paddingHorizontal: 16,
// // //     paddingVertical: 14,
// // //     elevation: 4,
// // //   },
// // //   headerTitle: {
// // //     color: '#fff',
// // //     fontSize: 18,
// // //     fontWeight: 'bold',
// // //   },
// // //   iconBtn: {
// // //     backgroundColor: 'rgba(255,255,255,0.1)',
// // //     padding: 8,
// // //     borderRadius: 20,
// // //   },

// // //   item: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     marginHorizontal: 16,
// // //     marginVertical: 8,
// // //     borderRadius: 12,
// // //     padding: 12,
// // //     elevation: 2,
// // //   },
// // //   avatarWrapper: {
// // //     width: 50,
// // //     height: 50,
// // //     borderRadius: 25,
// // //     backgroundColor: '#444',
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //     marginRight: 12,
// // //     position: 'relative',
// // //   },
// // //   avatarText: {
// // //     color: '#fff',
// // //     fontSize: 22,
// // //     fontWeight: 'bold',
// // //   },
// // //   statusDot: {
// // //     position: 'absolute',
// // //     bottom: 2,
// // //     right: 2,
// // //     width: 12,
// // //     height: 12,
// // //     borderRadius: 6,
// // //     borderWidth: 2,
// // //     borderColor: '#000',
// // //   },
// // //   name: { fontSize: 16, fontWeight: '600' },
// // //   lastMessage: { fontSize: 13, marginTop: 4 },
// // //   badge: {
// // //     backgroundColor: '#25D366',
// // //     borderRadius: 12,
// // //     minWidth: 24,
// // //     paddingHorizontal: 6,
// // //     paddingVertical: 2,
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //     marginLeft: 8,
// // //   },
// // //   badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
// // //   paymentBtn: {
// // //     position: 'absolute',
// // //     bottom: 30,
// // //     right: 20,
// // //     backgroundColor: '#FF6F61',
// // //     paddingVertical: 12,
// // //     paddingHorizontal: 20,
// // //     borderRadius: 30,
// // //     elevation: 3,
// // //   },
// // //   paymentBtnText: {
// // //     color: '#fff',
// // //     fontWeight: '700',
// // //     fontSize: 15,
// // //   },
// // //   empty: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
// // // });






























// // import React, { useEffect, useState, useContext } from 'react';
// // import {
// //   View,
// //   Text,
// //   FlatList,
// //   TouchableOpacity,
// //   StyleSheet,
// //   ActivityIndicator,
// //   StatusBar,
// //   Alert,
// // } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation, useIsFocused } from '@react-navigation/native';
// // import Icon from 'react-native-vector-icons/AntDesign';
// // import LinearGradient from 'react-native-linear-gradient';
// // import { ChatContext } from '../component/contexapi';
// // import { openaddlink } from '../component/addbanner';
// // import PremiumCheckModal from '../component/pymentmoda';
// // import Toast from 'react-native-simple-toast';
// // import socket from '../component/socket';


// // const CustomHeader = ({ username, onLogout, onSearch }) => {

// //       const navigation = useNavigation();



 
      
// //   return (
// //     <LinearGradient
// //       colors={['#0f0f0f', '#000']}
// //       start={{ x: 0, y: 0 }}
// //       end={{ x: 1, y: 0 }}
// //       style={styles.headerContainer}
// //     >
// //       <StatusBar backgroundColor="#000" barStyle="light-content" />
// //       <TouchableOpacity onPress={onLogout} style={styles.iconBtn}>
// //         <Icon name="logout" size={20} color="#fff" />
// //       </TouchableOpacity >
// //      <TouchableOpacity onPress={()=>navigation.navigate("ads")}>
// //          <Text style={styles.headerTitle}>Hi 👋 {username}</Text>
// //      </TouchableOpacity>
// //       <TouchableOpacity onPress={()=>navigation.navigate("search")} style={styles.iconBtn}>
// //         <Icon name="search1" size={20} color="#fff" />
// //       </TouchableOpacity>
// //     </LinearGradient>
// //   );
// // };

// // const ChatListNew = () => {
// //   const [username, setUsername] = useState('');
// //   const [loading, setLoading] = useState(true);
// //       const navigation = useNavigation();


// //   const isFocused = useIsFocused();
// //   const { visibleChats, clearAll, markChatAsRead,    isPremium, 
// //    PremiumExpiry,   updatePremium, onlineUsers } = useContext(ChatContext);















// // // यह बाहर ही define रहना चाहिए, जैसे तुम्हारे में है
// // const logout = () => {
// //   Alert.alert(
// //     'Logout',
// //     'Are you sure you want to logout?',
// //     [
// //       {
// //         text: 'Cancel',
// //         style: 'cancel',
// //       },
// //       {
// //         text: 'Logout',
// //         style: 'destructive',
// //         onPress: async () => {
// //           try {
// //             // 1️⃣ Storage clear करो
// //             await AsyncStorage.clear();

// //             // 2️⃣ Context cleanup call करो
// //             if (clearAll) {
// //               clearAll();
// //               console.log('✅ clearAll() called');
// //             }

// //             // 3️⃣ Socket को भी disconnect करो, अगर direct pass किया है
// //             if (socket) {
// //               socket.disconnect();
// //               console.log('✅ Socket disconnected!');
// //             }

// //             // 4️⃣ Navigation reset करो — ताकि पीछे न जा सके
// //             navigation.reset({
// //               index: 0,
// //               routes: [{ name: 'singup' }],
// //             });

// //           } catch (error) {
// //             console.log('❌ Logout error:', error);
// //           }
// //         },
// //       },
// //     ],
// //     { cancelable: true }
// //   );
// // };


// // // useEffect(() => {
// // // Alert.alert(JSON.stringify(`istru====${isPremium} is dadteexpre${PremiumExpiry}`))
// // // }, [])

  

// //   const openChat = async (item) => {
// //     await markChatAsRead(item.adduser);
// //     navigation.navigate('chatroom', { otherUser: item.adduser });
// //   };

// //   useEffect(() => {
// //     const loadName = async () => {
// //       const savedName = await AsyncStorage.getItem('username');
// //       if (savedName) setUsername(savedName);
// //     };
// //     loadName();
// //     setLoading(false);
// //   }, [isFocused]);

// //   const renderItem = ({ item }) => {
// //     const isOnline = onlineUsers.includes(item.adduser);
// //     const firstLetter = item.adduser.charAt(0).toUpperCase();

// //     return (
// //       <TouchableOpacity onPress={() => openChat(item)} activeOpacity={0.85}>
// //         <LinearGradient
// //           colors={['#1c1c1c', '#000']}
// //           style={styles.item}
// //         >

         
// //           <View style={styles.avatarWrapper}>
// //             <Text style={styles.avatarText}>{firstLetter}</Text>
// //             <View
// //               style={[
// //                 styles.statusDot,
// //                 { backgroundColor: isOnline ? '#25D366' : '#555' },
// //               ]}
// //             />
// //           </View>

// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.name}>{item.adduser}</Text>
// //             <Text style={styles.lastMessage} numberOfLines={1}>
// //               {item.lastMessage}
// //             </Text>
// //           </View>

// //           {item.unreadCount > 0 && (
// //             <View style={styles.badge}>
// //               <Text style={styles.badgeText}>{item.unreadCount}</Text>
// //             </View>
// //           )}
// //         </LinearGradient>
// //       </TouchableOpacity>
// //     );
// //   };

// //   if (loading) {
// //     return (
// //       <View style={styles.loader}>
// //         <ActivityIndicator size="large" color="#FF6F61" />
// //       </View>
// //     );
// //   }

// //   return (
// //     <View style={styles.container}>
// //       <CustomHeader
// //         username={username}
// //         onLogout={logout}
// //         onSearch={() => navigation.navigate('search')}
// //       />

// //       <FlatList
// //         data={visibleChats}
// //         renderItem={renderItem}
// //         keyExtractor={(item, idx) => idx.toString()}
// //         contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
// //         ListEmptyComponent={
// //           <View style={styles.empty}>
// //             <Text style={styles.emptyText}>No chats yet. Search and start!</Text>
// //           </View>
// //         }
// //       />
// // <PremiumCheckModal/>
// //       <TouchableOpacity
// //         style={styles.paymentBtn}

// //         onPress={() => navigation.navigate("pyment", { username })}
// //       >
// //         <Text style={styles.paymentBtnText}>Go Premium</Text>
// //       </TouchableOpacity>

// //     </View>
// //   );
// // };

// // export default ChatListNew;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#000' },
// //   loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },

// //   headerContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'space-between',
// //     paddingHorizontal: 16,
// //     paddingVertical: 16,
// //     elevation: 8,
// //   },
// //   headerTitle: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   iconBtn: {
// //     backgroundColor: 'rgba(255,255,255,0.1)',
// //     padding: 10,
// //     borderRadius: 50,
// //   },

// //   item: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginHorizontal: 16,
// //     marginVertical: 8,
// //     borderRadius: 14,
// //     padding: 12,
// //     elevation: 2,
// //   },
// //   avatarWrapper: {
// //     width: 50,
// //     height: 50,
// //     borderRadius: 25,
// //     backgroundColor: '#444',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginRight: 12,
// //     position: 'relative',
// //   },
// //   avatarText: {
// //     color: '#fff',
// //     fontSize: 20,
// //     fontWeight: 'bold',
// //   },
// //   statusDot: {
// //     position: 'absolute',
// //     bottom: 2,
// //     right: 2,
// //     width: 10,
// //     height: 10,
// //     borderRadius: 5,
// //     borderWidth: 1.5,
// //     borderColor: '#000',
// //   },
// //   name: { fontSize: 15, fontWeight: '600', color: '#fff' },
// //   lastMessage: { fontSize: 12, color: '#aaa', marginTop: 2 },
// //   badge: {
// //     backgroundColor: '#25D366',
// //     borderRadius: 12,
// //     minWidth: 24,
// //     paddingHorizontal: 6,
// //     paddingVertical: 2,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginLeft: 8,
// //   },
// //   badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
// //   paymentBtn: {
// //     position: 'absolute',
// //     bottom: 30,
// //     right: 20,
// //     backgroundColor: '#FF6F61',
// //     paddingVertical: 12,
// //     paddingHorizontal: 22,
// //     borderRadius: 40,
// //     elevation: 5,
// //   },
// //   paymentBtnText: {
// //     color: '#fff',
// //     fontWeight: '700',
// //     fontSize: 15,
// //   },
// //   empty: {
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 50,
// //   },
// //   emptyText: {
// //     color: '#888',
// //     fontSize: 15,
// //   },
// // });





















// current coding









// import React, { useEffect, useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   StatusBar,
//   Alert,
//   SafeAreaView,
//   Platform,
//   Dimensions,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation, useIsFocused } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import LinearGradient from 'react-native-linear-gradient';
// import { ChatContext } from '../component/contexapi';
// import PremiumCheckModal from '../component/pymentmoda';
// import socket from '../component/socket';

// const { width, height } = Dimensions.get('window');

// const CustomHeader = ({ username, onLogout }) => {
//   const navigation = useNavigation();

//   return (
//     <LinearGradient
//       colors={['#0f0f0f', '#000']}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.headerContainer}
//     >
//       <StatusBar backgroundColor="#000" barStyle="light-content" />
//       <TouchableOpacity onPress={onLogout} style={styles.iconBtn}>
//         <Icon name="logout" size={20} color="#fff" />
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('ads')}>
//         <Text style={styles.headerTitle} numberOfLines={1}>
//           Hi 👋 {username}
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         onPress={() => navigation.navigate('search')}
//         style={styles.iconBtn}
//       >
//         <Icon name="search1" size={20} color="#fff" />
//       </TouchableOpacity>
//     </LinearGradient>
//   );
// };

// const ChatListNew = () => {
//   const [username, setUsername] = useState('');
//   const [loading, setLoading] = useState(true);
//   const navigation = useNavigation();
//   const isFocused = useIsFocused();

//   const {
//     visibleChats,
//     clearAll,
//     markChatAsRead,
//     onlineUsers,
//   } = useContext(ChatContext);

//   const logout = () => {
//     Alert.alert(
//       'Logout',
//       'Are you sure you want to logout?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Logout',
//           style: 'destructive',
//           onPress: async () => {
//             await AsyncStorage.clear();
//             if (clearAll) clearAll();
//             if (socket) socket.disconnect();
//             navigation.reset({
//               index: 0,
//               routes: [{ name: 'singup' }],
//             });
//           },
//         },
//       ],
//       { cancelable: true }
//     );
//   };

//   const openChat = async (item) => {
//     await markChatAsRead(item.adduser);
//     navigation.navigate('chatroom', { otherUser: item.adduser });
//   };

//   useEffect(() => {
//     const loadName = async () => {
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) setUsername(savedName);
//     };
//     loadName();
//     setLoading(false);
//   }, [isFocused]);

//   const renderItem = ({ item }) => {
//     const isOnline = onlineUsers.includes(item.adduser);
//     const firstLetter = item.adduser.charAt(0).toUpperCase();

//     return (
//       <TouchableOpacity onPress={() => openChat(item)} activeOpacity={0.85}>
//         <LinearGradient colors={['#1c1c1c', '#000']} style={styles.item}>
//           <View style={styles.avatarWrapper}>
//             <Text style={styles.avatarText}>{firstLetter}</Text>
//             <View
//               style={[
//                 styles.statusDot,
//                 { backgroundColor: isOnline ? '#25D366' : '#555' },
//               ]}
//             />
//           </View>

//           <View style={{ flex: 1 }}>
//             <Text style={styles.name} numberOfLines={1}>
//               {item.adduser}
//             </Text>
//             <Text style={styles.lastMessage} numberOfLines={1}>
//               {item.lastMessage}
//             </Text>
//           </View>

//           {item.unreadCount > 0 && (
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>{item.unreadCount}</Text>
//             </View>
//           )}
//         </LinearGradient>
//       </TouchableOpacity>
//     );
//   };

//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color="#FF6F61" />
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safeContainer}>
//       <View style={styles.container}>
//         <CustomHeader username={username} onLogout={logout} />

//         <FlatList
//           data={visibleChats}
//           renderItem={renderItem}
//           keyExtractor={(item, idx) => idx.toString()}
//           contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
//           ListEmptyComponent={
//             <View style={styles.empty}>
//               <Text style={styles.emptyText}>No chats yet. Search and start!</Text>
//             </View>
//           }
//         />

//         <PremiumCheckModal />

//         <TouchableOpacity
//           style={styles.paymentBtn}
//           onPress={() => navigation.navigate('pyment', { username })}
//         >
//           <Text style={styles.paymentBtnText}>Go Premium</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default ChatListNew;

// const styles = StyleSheet.create({
//   safeContainer: {
//     flex: 1,
//     backgroundColor: '#000',
//     paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },
//   loader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#000',
//   },
//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     elevation: 8,
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: width < 380 ? 16 : 18,
//     fontWeight: 'bold',
//     maxWidth: width * 0.5,
//   },
//   iconBtn: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     padding: 10,
//     borderRadius: 50,
//   },
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginHorizontal: 16,
//     marginVertical: 6,
//     borderRadius: 14,
//     padding: 12,
//   },
//   avatarWrapper: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: '#444',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     position: 'relative',
//   },
//   avatarText: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   statusDot: {
//     position: 'absolute',
//     bottom: 2,
//     right: 2,
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     borderWidth: 1.5,
//     borderColor: '#000',
//   },
//   name: {
//     fontSize: width < 380 ? 14 : 15,
//     fontWeight: '600',
//     color: '#fff',
//   },
//   lastMessage: {
//     fontSize: width < 380 ? 11 : 12,
//     color: '#aaa',
//     marginTop: 2,
//   },
//   badge: {
//     backgroundColor: '#25D366',
//     borderRadius: 12,
//     minWidth: 24,
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: 8,
//   },
//   badgeText: {
//     color: '#fff',
//     fontSize: 11,
//     fontWeight: 'bold',
//   },
//   paymentBtn: {
//     position: 'absolute',
//     bottom: 30,
//     right: 20,
//     backgroundColor: '#FF6F61',
//     paddingVertical: 12,
//     paddingHorizontal: 22,
//     borderRadius: 40,
//     elevation: 5,
//   },
//   paymentBtnText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 15,
//   },
//   empty: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 50,
//   },
//   emptyText: {
//     color: '#888',
//     fontSize: 15,
//   },
// });













// current coding

















import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  Alert,
  SafeAreaView,
  Platform,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import { ChatContext } from '../component/contexapi';
import PremiumCheckModal from '../component/pymentmoda';
import socket from '../component/socket';

const { width, height } = Dimensions.get('window');

const CustomHeader = ({ username, onLogout }) => {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#0f0f0f', '#000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.headerContainer}
    >
      <StatusBar backgroundColor="#000" barStyle="light-content" />
      <TouchableOpacity onPress={onLogout} style={styles.iconBtn}>
        <Icon name="logout" size={20} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('ads')}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Hi 👋 {username}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('search')}
        style={styles.iconBtn}
      >
        <Icon name="search1" size={20} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
};

const ChatListNew = () => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const {
    visibleChats,
    clearAll,
    markChatAsRead,
    onlineUsers,
    addToDeletedUsers,
  } = useContext(ChatContext);

  const logout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            if (clearAll) clearAll();
            if (socket) socket.disconnect();
            navigation.reset({
              index: 0,
              routes: [{ name: 'singup' }],
            });
          },
        },
      ],
      { cancelable: true }
    );
  };

  const openChat = async (item) => {
    await markChatAsRead(item.adduser);
    navigation.navigate('chatroom', { otherUser: item.adduser });
  };

  const deleteChat = (user) => {
    Alert.alert(
      'Delete Chat',
      `Delete chat with ${user}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => addToDeletedUsers(user),
        },
      ]
    );
  };

  useEffect(() => {
    const loadName = async () => {
      const savedName = await AsyncStorage.getItem('username');
      if (savedName) setUsername(savedName);
    };
    loadName();
    setLoading(false);
  }, [isFocused]);

  const renderItem = ({ item }) => {
    const isOnline = onlineUsers.includes(item.adduser);
    const firstLetter = item.adduser.charAt(0).toUpperCase();

    return (
      <LinearGradient colors={['#1c1c1c', '#000']} style={styles.item}>
        <TouchableOpacity
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
          onPress={() => openChat(item)}
          activeOpacity={0.85}
        >
          <View style={styles.avatarWrapper}>
            <Text style={styles.avatarText}>{firstLetter}</Text>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isOnline ? '#25D366' : '#555' },
              ]}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.name} numberOfLines={1}>
              {item.adduser}
            </Text>
            <Text style={styles.lastMessage} numberOfLines={1}>
              {item.lastMessage}
            </Text>
          </View>

          {item.unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* ✅ Delete button */}
        <TouchableOpacity
          onPress={() => deleteChat(item.adduser)}
          style={styles.deleteBtn}
        >
          <Icon name="delete" size={20} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF6F61" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <CustomHeader username={username} onLogout={logout} />

        <FlatList
          data={visibleChats}
          renderItem={renderItem}
          keyExtractor={(item, idx) => idx.toString()}
          contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No chats yet. Search and start!</Text>
            </View>
          }
        />

        <PremiumCheckModal />

        <TouchableOpacity
          style={styles.paymentBtn}
          onPress={() => navigation.navigate('pyment', { username })}
        >
          <Text style={styles.paymentBtnText}>Go Premium</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ChatListNew;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: width < 380 ? 16 : 18,
    fontWeight: 'bold',
    maxWidth: width * 0.5,
  },
  iconBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 10,
    borderRadius: 50,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 14,
    padding: 12,
  },
  avatarWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#000',
  },
  name: {
    fontSize: width < 380 ? 14 : 15,
    fontWeight: '600',
    color: '#fff',
  },
  lastMessage: {
    fontSize: width < 380 ? 11 : 12,
    color: '#aaa',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#25D366',
    borderRadius: 12,
    minWidth: 24,
    paddingHorizontal: 6,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  deleteBtn: {
    marginLeft: 10,
    backgroundColor: '#ff3b30',
    padding: 8,
    borderRadius: 10,
  },
  paymentBtn: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#FF6F61',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 40,
    elevation: 5,
  },
  paymentBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  empty: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: '#888',
    fontSize: 15,
  },
});
