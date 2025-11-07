




// // // // // // import { createContext, useState, useEffect, useCallback } from 'react';
// // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // import { AppState } from 'react-native';
// // // // // // import socket from './socket'; // ✅ Socket.IO client instance

// // // // // // export const ChatContext = createContext();

// // // // // // export const ChatProvider = ({ children }) => {
// // // // // //   const [myUsername, setMyUsername] = useState('');
// // // // // //   const [messages, setMessages] = useState([]);
// // // // // //   const [chatList, setChatList] = useState([]);
// // // // // //   const [typingUser, setTypingUser] = useState(null);
// // // // // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // // // // //   const [deletedUsers, setDeletedUsers] = useState([]);
// // // // // //   const [isPremium, setIsPremium] = useState(false);
// // // // // //   const [PremiumExpiry, setPremiumExpiry] = useState();
// // // // // //   const [incomingCall, setIncomingCall] = useState(false);
// // // // // //   const [accpedted, setexxpetcall] = useState(false);
// // // // // //   const [incomingUser, setIncomingUser] = useState("");

// // // // // //   // ✅ UUID
// // // // // //   const uuidv4 = () =>
// // // // // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // // // // //       const r = Math.random() * 16 | 0;
// // // // // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // // // // //       return v.toString(16);
// // // // // //     });

// // // // // //   // ✅ First time: Connect + Get username
// // // // // //   useEffect(() => {
// // // // // //     const init = async () => {
// // // // // //       if (!socket.connected) socket.connect();
// // // // // //       const name = await AsyncStorage.getItem('username');
// // // // // //       if (name) setMyUsername(name);
// // // // // //     };
// // // // // //     init();
// // // // // //   }, []);

// // // // // //   // ✅ On username available: Register & Load local storage
// // // // // //   useEffect(() => {
// // // // // //     if (!myUsername) return;

// // // // // //     if (!socket.connected) socket.connect();
// // // // // //     socket.emit('setUsername', myUsername);

// // // // // //     const loadLocal = async () => {
// // // // // //       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
// // // // // //         AsyncStorage.getItem(`chatlist_${myUsername}`),
// // // // // //         AsyncStorage.getItem(`messages_${myUsername}`),
// // // // // //         AsyncStorage.getItem(`deleted_${myUsername}`)
// // // // // //       ]);
// // // // // //       if (savedList) setChatList(JSON.parse(savedList));
// // // // // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// // // // // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // // // // //     };
// // // // // //     loadLocal();
// // // // // //   }, [myUsername]);

// // // // // //   // ✅ Handle app state
// // // // // //   useEffect(() => {
// // // // // //     const handleState = (state) => {
// // // // // //       if (state === 'active') {
// // // // // //         if (!socket.connected) socket.connect();
// // // // // //         if (myUsername) {
// // // // // //           socket.emit('setUsername', myUsername);
// // // // // //         }
// // // // // //       }
// // // // // //     };
// // // // // //     const sub = AppState.addEventListener('change', handleState);
// // // // // //     return () => sub.remove();
// // // // // //   }, [myUsername]);

// // // // // //   // ✅ Typing event
// // // // // //   useEffect(() => {
// // // // // //     socket.on('typing', ({ from }) => {
// // // // // //       setTypingUser(from);
// // // // // //       setTimeout(() => setTypingUser(null), 2000);
// // // // // //     });
// // // // // //     return () => socket.off('typing');
// // // // // //   }, []);





// // // // // //   useEffect(() => {
// // // // // //     const handleIncomingCall = ({ from }) => {
// // // // // //       console.log("📞 Incoming call from:", from);
// // // // // //       setIncomingUser(from);
// // // // // //       setIncomingCall(prev => !prev);
// // // // // //       console.log(incomingCall)
// // // // // //     };

// // // // // //     const handleCallAccepted = ({ from }) => {
// // // // // //       console.log("✅ Call accepted by:", from);

// // // // // //       setexxpetcall(true)
// // // // // //     };

// // // // // //     const handleCallRejected = ({ from }) => {
// // // // // //       console.log("❌ Call rejected by:", from);
// // // // // //       setIncomingCall(false);
// // // // // //     };



// // // // // //     socket.on("incoming-call", handleIncomingCall);
// // // // // //     socket.on("call-accepted", handleCallAccepted);
// // // // // //     socket.on("call-rejected", handleCallRejected);

// // // // // //     // Cleanup
// // // // // //     return () => {
// // // // // //       socket.off("incoming-call", handleIncomingCall);
// // // // // //       socket.off("call-accepted", handleCallAccepted);
// // // // // //       socket.off("call-rejected", handleCallRejected);
// // // // // //     };
// // // // // //   }, []);














// // // // // //   // ✅ Online/offline
// // // // // //   useEffect(() => {
// // // // // //     socket.on('userStatus', ({ username, online }) => {
// // // // // //       setOnlineUsers(prev => {
// // // // // //         const filtered = prev.filter(u => u !== username);
// // // // // //         return online ? [...filtered, username] : filtered;
// // // // // //       });
// // // // // //     });
// // // // // //     return () => socket.off('userStatus');
// // // // // //   }, []);

// // // // // //   // ✅ Handle incoming message
// // // // // //   const handleIncomingMessage = useCallback((msg) => {
// // // // // //     if (!msg.id) return;

// // // // // //     const { from, to, message, type } = msg;
// // // // // //     const otherUser = from === myUsername ? to : from;

// // // // // //     if (deletedUsers.includes(otherUser)) return;

// // // // // //     // 👉 Save in messages
// // // // // //     setMessages(prev => {
// // // // // //       if (prev.some(m => m.id === msg.id)) return prev;
// // // // // //       const updated = [...prev, msg];
// // // // // //       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // // //       return updated;
// // // // // //     });
// // // // // //     const joinGroup = (groupId) => {
// // // // // //       socket.emit("joinGroup", { groupId, username: myUsername });
// // // // // //     };

// // // // // //     // 👉 Update chatlist
// // // // // //     setChatList(prev => {
// // // // // //       const index = prev.findIndex(c => c.adduser === otherUser);
// // // // // //       let updated;
// // // // // //       if (index !== -1) {
// // // // // //         updated = [...prev];
// // // // // //         updated[index] = {
// // // // // //           ...updated[index],
// // // // // //           lastMessage: type === "image" ? "📷 Photo" : message,  // <<<<<< show preview
// // // // // //           unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
// // // // // //         };
// // // // // //         const [moved] = updated.splice(index, 1);
// // // // // //         updated.unshift(moved);
// // // // // //       } else {
// // // // // //         updated = [
// // // // // //           { adduser: otherUser, lastMessage: type === "image" ? "📷 Photo" : message, unreadCount: from === myUsername ? 0 : 1 },
// // // // // //           ...prev,
// // // // // //         ];
// // // // // //       }
// // // // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // // // //       return updated;
// // // // // //     });
// // // // // //   }, [myUsername, deletedUsers]);

// // // // // //   // ✅ Listen
// // // // // //   useEffect(() => {
// // // // // //     if (!myUsername) return;
// // // // // //     socket.on('privateMessage', handleIncomingMessage);
// // // // // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // // // // //   }, [myUsername, handleIncomingMessage]);

// // // // // //   // ✅ Seen event
// // // // // //   useEffect(() => {
// // // // // //     socket.on('messageSeen', ({ ids }) => {
// // // // // //       setMessages(prev => {
// // // // // //         const updated = prev.map(m => ids.includes(m.id) ? { ...m, seen: true } : m);
// // // // // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // // // //         return updated;
// // // // // //       });
// // // // // //     });
// // // // // //     return () => socket.off('messageSeen');
// // // // // //   }, [myUsername]);

// // // // // //   // ✅ Send message
// // // // // //   const sendMessage = (to, message, type = "text") => {
// // // // // //     const payload = {
// // // // // //       id: uuidv4(),
// // // // // //       from: myUsername,
// // // // // //       to,
// // // // // //       message,
// // // // // //       type,        // <<<<<< added
// // // // // //       timestamp: new Date().toISOString(),
// // // // // //       seen: false,
// // // // // //     };
// // // // // //     socket.emit('sendMessage', payload);
// // // // // //     handleIncomingMessage(payload); // <<<<<< add local instantly
// // // // // //   };

// // // // // //   // ✅ Mark as read
// // // // // //   const markChatAsRead = async (otherUser) => {
// // // // // //     setChatList(prev => {
// // // // // //       const updated = prev.map(item =>
// // // // // //         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
// // // // // //       );
// // // // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // // // //       return updated;
// // // // // //     });
// // // // // //   };

// // // // // //   // ✅ Delete chat
// // // // // //   const addToDeletedUsers = async (user) => {
// // // // // //     setDeletedUsers(prev => {
// // // // // //       const updated = prev.includes(user) ? prev : [...prev, user];
// // // // // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // // // // //       return updated;
// // // // // //     });
// // // // // //   };

// // // // // //   // ✅ Logout
// // // // // //   const clearAll = async () => {
// // // // // //     setMyUsername('');
// // // // // //     setMessages([]);
// // // // // //     setChatList([]);
// // // // // //     setTypingUser(null);
// // // // // //     setOnlineUsers([]);
// // // // // //     setDeletedUsers([]);
// // // // // //     setIsPremium(false);
// // // // // //     await AsyncStorage.removeItem('isPremium');
// // // // // //   };

// // // // // //   const updatePremium = async (status, expiryDate) => {
// // // // // //     setIsPremium(status);
// // // // // //     await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
// // // // // //     if (status && expiryDate) {
// // // // // //       await AsyncStorage.setItem('prfemiumExpiry', expiryDate);
// // // // // //       setPremiumExpiry(expiryDate);
// // // // // //     } else {
// // // // // //       await AsyncStorage.removeItem('prfemiumExpiry');
// // // // // //       setPremiumExpiry(null);
// // // // // //     }
// // // // // //   };

// // // // // //   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

// // // // // //   return (
// // // // // //     <ChatContext.Provider value={{
// // // // // //       socket,
// // // // // //       myUsername,
// // // // // //       messages,
// // // // // //       visibleChats,
// // // // // //       typingUser,
// // // // // //       onlineUsers,
// // // // // //       deletedUsers,
// // // // // //       sendMessage,       // <<<<<< supports image now
// // // // // //       markChatAsRead,
// // // // // //       addToDeletedUsers,
// // // // // //       setMyUsername,
// // // // // //       clearAll,
// // // // // //       isPremium,
// // // // // //       setIncomingUser,
// // // // // //       setIncomingCall,
// // // // // //       updatePremium,
// // // // // //       incomingUser,
// // // // // //       incomingCall,
// // // // // //       accpedted,
// // // // // //       PremiumExpiry,
// // // // // //       joinGroup
// // // // // //     }}>
// // // // // //       {children}
// // // // // //     </ChatContext.Provider>
// // // // // //   );
// // // // // // };






// // // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import { AppState } from 'react-native';
// // // // import socket from './socket'; // Socket.IO client instance
// // // // import { showNotification } from './notification/Notification';

// // // // export const ChatContext = createContext();

// // // // export const ChatProvider = ({ children }) => {
// // // //   const [myUsername, setMyUsername] = useState('');
// // // //   const [messages, setMessages] = useState([]);
// // // //   const [chatList, setChatList] = useState([]);
// // // //   const [typingUser, setTypingUser] = useState(null);
// // // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // // //   const [deletedUsers, setDeletedUsers] = useState([]);
// // // //   const [isPremium, setIsPremium] = useState(false);
// // // //   const [premiumExpiry, setPremiumExpiry] = useState(null);
// // // //   const [logied, setlogied] = useState(false)
// // // //   const [incomingCall, setIncomingCall] = useState(false);
// // // //   const [acceptedCall, setAcceptedCall] = useState(false);
// // // //   const [incomingUser, setIncomingUser] = useState('');
// // // //   const [groupMessages, setGroupMessages] = useState({}); // groupId: [messages]

// // // //   const uuidv4 = () =>
// // // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // // //       const r = Math.random() * 16 | 0;
// // // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // // //       return v.toString(16);
// // // //     });

// // // //   // Initialize socket & restore username
// // // //   useEffect(() => {
// // // //     const init = async () => {
// // // //       if (!socket.connected) socket.connect();
// // // //       const name = await AsyncStorage.getItem('username');
// // // //       if (name) setMyUsername(name);
// // // //     };
// // // //     init();
// // // //   }, []);

// // // //   // Load user data when username is available
// // // //   useEffect(() => {
// // // //     if (!myUsername) return;

// // // //     if (!socket.connected) socket.connect();
// // // //     socket.emit('setUsername', myUsername);

// // // //     const loadLocal = async () => {
// // // //       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
// // // //         AsyncStorage.getItem(`chatlist_${myUsername}`),
// // // //         AsyncStorage.getItem(`messages_${myUsername}`),
// // // //         AsyncStorage.getItem(`deleted_${myUsername}`)
// // // //       ]);
// // // //       if (savedList) setChatList(JSON.parse(savedList));
// // // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// // // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // // //     };
// // // //     loadLocal();
// // // //   }, [myUsername]);

// // // //   // AppState handling
// // // //   useEffect(() => {
// // // //     const handleState = state => {
// // // //       if (state === 'active') {
// // // //         if (!socket.connected) socket.connect();
// // // //         if (myUsername) socket.emit('setUsername', myUsername);
// // // //       }
// // // //     };
// // // //     const sub = AppState.addEventListener('change', handleState);
// // // //     return () => sub.remove();
// // // //   }, [myUsername]);

// // // //   // Typing indicator
// // // //   useEffect(() => {
// // // //     socket.on('typing', ({ from }) => {
// // // //       setTypingUser(from);
// // // //       setTimeout(() => setTypingUser(null), 2000);
// // // //     });
// // // //     return () => socket.off('typing');
// // // //   }, []);

// // // //   // Online/offline status
// // // //   useEffect(() => {
// // // //     socket.on('userStatus', ({ username, online }) => {
// // // //       setOnlineUsers(prev => {
// // // //         const filtered = prev.filter(u => u !== username);
// // // //         return online ? [...filtered, username] : filtered;
// // // //       });
// // // //     });
// // // //     return () => socket.off('userStatus');
// // // //   }, []);

// // // //   // Incoming call events
// // // //   useEffect(() => {
// // // //     const handleIncomingCall = ({ from }) => {
// // // //       setIncomingUser(from);
// // // //       setIncomingCall(true);
// // // //     };
// // // //     const handleCallAccepted = () => setAcceptedCall(true);
// // // //     const handleCallRejected = () => setIncomingCall(false);

// // // //     socket.on('incoming-call', handleIncomingCall);
// // // //     socket.on('call-accepted', handleCallAccepted);
// // // //     socket.on('call-rejected', handleCallRejected);

// // // //     return () => {
// // // //       socket.off('incoming-call', handleIncomingCall);
// // // //       socket.off('call-accepted', handleCallAccepted);
// // // //       socket.off('call-rejected', handleCallRejected);
// // // //     };
// // // //   }, []);

// // // //   // Handle incoming private messages
// // // //   const handleIncomingMessage = useCallback(
// // // //     msg => {
// // // //       if (!msg.id) return;
// // // //       const { from, to, message, type } = msg;
// // // //       const otherUser = from === myUsername ? to : from;

// // // //       // If user was deleted, remove them so chat reappears
// // // //       setDeletedUsers(prev => {
// // // //         if (!prev.includes(otherUser)) return prev;
// // // //         const updated = prev.filter(u => u !== otherUser);
// // // //         AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // // //         return updated;
// // // //       });

// // // //       showNotification({
// // // //         name: otherUser,
// // // //         message: message || 'New message 💬',
// // // //         avatar: msg.avatar || 'https://i.pravatar.cc/150?img=5',
// // // //       });

// // // //       // Save messages
// // // //       setMessages(prev => {
// // // //         if (prev.some(m => m.id === msg.id)) return prev;
// // // //         const updated = [...prev, msg];
// // // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // // //         return updated;
// // // //       });

// // // //       // Update chat list
// // // //       setChatList(prev => {
// // // //         const index = prev.findIndex(c => c.adduser === otherUser);
// // // //         let updated;
// // // //         if (index !== -1) {
// // // //           updated = [...prev];
// // // //           updated[index] = {
// // // //             ...updated[index],
// // // //             lastMessage: type === 'image' ? '📷 Photo' : message,
// // // //             unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1
// // // //           };
// // // //           const [moved] = updated.splice(index, 1);
// // // //           updated.unshift(moved);
// // // //         } else {
// // // //           updated = [
// // // //             { adduser: otherUser, lastMessage: type === 'image' ? '📷 Photo' : message, unreadCount: from === myUsername ? 0 : 1 },
// // // //             ...prev
// // // //           ];
// // // //         }
// // // //         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // //         return updated;
// // // //       });
// // // //     },
// // // //     [myUsername]
// // // //   );

// // // //   useEffect(() => {
// // // //     if (!myUsername) return;
// // // //     socket.on('privateMessage', handleIncomingMessage);
// // // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // // //   }, [myUsername, handleIncomingMessage]);

// // // //   // Group messages
// // // //   useEffect(() => {
// // // //     const handleGroupMessage = msg => {
// // // //       const groupId = msg.groupId || 'default';
// // // //       setGroupMessages(prev => {
// // // //         const prevMsgs = prev[groupId] || [];
// // // //         return { ...prev, [groupId]: [...prevMsgs, msg] };
// // // //       });
// // // //     };
// // // //     socket.on('groupmessage', handleGroupMessage);
// // // //     return () => socket.off('groupmessage', handleGroupMessage);
// // // //   }, []);

// // // //   // Send private message
// // // //   const sendMessage = (to, message, type = 'text') => {
// // // //     const payload = {
// // // //       id: uuidv4(),
// // // //       from: myUsername,
// // // //       to,
// // // //       message,
// // // //       type,
// // // //       timestamp: new Date().toISOString(),
// // // //       seen: false
// // // //     };
// // // //     socket.emit('sendMessage', payload);
// // // //     handleIncomingMessage(payload);
// // // //   };

// // // //   // Send group message
// // // //   const sendGroupMessage = (groupId, username, text, type = 'text') => {
// // // //     const payload = { groupId, username, message: text, type, timestamp: new Date().toISOString() };
// // // //     socket.emit('groupMessage', payload);
// // // //     setGroupMessages(prev => {
// // // //       const prevMsgs = prev[groupId] || [];
// // // //       return { ...prev, [groupId]: [...prevMsgs, payload] };
// // // //     });
// // // //   };

// // // //   const joinGroup = groupId => socket.emit('joinGroup', { groupId, username: myUsername });
// // // //   const leaveGroup = groupId => {
// // // //     socket.emit('leaveGroup', { groupId, username: myUsername });
// // // //     setGroupMessages(prev => ({ ...prev, [groupId]: [] }));
// // // //   };

// // // //   const markChatAsRead = async otherUser => {
// // // //     setChatList(prev => {
// // // //       const updated = prev.map(item => item.adduser === otherUser ? { ...item, unreadCount: 0 } : item);
// // // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });
// // // //   };

// // // //   // Delete chat
// // // //   const addToDeletedUsers = async (user) => {
// // // //     setDeletedUsers(prev => {
// // // //       if (prev.includes(user)) return prev;
// // // //       const updated = [...prev, user];
// // // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // // //       return updated;
// // // //     });
// // // //   };

// // // //   // Logout / clear
// // // //   const clearAll = async () => {
// // // //     setMyUsername('');
// // // //     setMessages([]);
// // // //     setChatList([]);
// // // //     setTypingUser(null);
// // // //     setOnlineUsers([]);
// // // //     setDeletedUsers([]);
// // // //     setIsPremium(false);
// // // //     await AsyncStorage.clear();
// // // //   };

// // // //   // Premium
// // // //   const updatePremium = async (status, expiryDate) => {
// // // //     setIsPremium(status);
// // // //     await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
// // // //     if (status && expiryDate) {
// // // //       await AsyncStorage.setItem('premiumExpiry', expiryDate);
// // // //       setPremiumExpiry(expiryDate);
// // // //     } else {
// // // //       await AsyncStorage.removeItem('premiumExpiry');
// // // //       setPremiumExpiry(null);
// // // //     }
// // // //   };

// // // //   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

// // // //   return (
// // // //     <ChatContext.Provider value={{
// // // //       socket,
// // // //       myUsername,
// // // //       messages,
// // // //       visibleChats,
// // // //       typingUser,
// // // //       onlineUsers,
// // // //       deletedUsers,
// // // //       sendMessage,
// // // //       markChatAsRead,
// // // //       addToDeletedUsers,
// // // //       setMyUsername,
// // // //       clearAll,
// // // //       isPremium,
// // // //       setIncomingUser,
// // // //       setIncomingCall,
// // // //       updatePremium,
// // // //       incomingUser,
// // // //       incomingCall,
// // // //       acceptedCall,
// // // //       premiumExpiry,
// // // //       groupMessages,
// // // //       joinGroup,
// // // //       sendGroupMessage,
// // // //       logied, setlogied,
// // // //       leaveGroup
// // // //     }}>
// // // //       {children}
// // // //     </ChatContext.Provider>
// // // //   );
// // // // };



















// // // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { AppState } from 'react-native';
// // // import socket from './socket'; // ✅ Socket.IO client instance

// // // export const ChatContext = createContext();

// // // export const ChatProvider = ({ children }) => {
// // //   const [myUsername, setMyUsername] = useState('');
// // //   const [messages, setMessages] = useState([]);
// // //   const [chatList, setChatList] = useState([]);
// // //   const [typingUser, setTypingUser] = useState(null);
// // //   const [onlineUsers, setOnlineUsers] = useState([]);
// // //   const [deletedUsers, setDeletedUsers] = useState([]);
// // //   const [isPremium, setIsPremium] = useState(false);
// // //   const [premiumExpiry, setPremiumExpiry] = useState(null);
// // //   const [incomingCall, setIncomingCall] = useState(false);
// // //   const [acceptedCall, setAcceptedCall] = useState(false);
// // //   const [incomingUser, setIncomingUser] = useState('');
// // //   const [groupMessages, setGroupMessages] = useState({}); // ✅ groupId: [messages]

// // //   // ✅ UUID generator
// // //   const uuidv4 = () =>
// // //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// // //       const r = Math.random() * 16 | 0;
// // //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// // //       return v.toString(16);
// // //     });

// // //   // ✅ Connect socket + restore username
// // //   useEffect(() => {
// // //     const init = async () => {
// // //       if (!socket.connected) socket.connect();
// // //       const name = await AsyncStorage.getItem('username');
// // //       if (name) setMyUsername(name);
// // //     };
// // //     init();
// // //   }, []);

// // //   // ✅ On username available: register + load AsyncStorage
// // //   useEffect(() => {
// // //     if (!myUsername) return;

// // //     if (!socket.connected) socket.connect();
// // //     socket.emit('setUsername', myUsername);

// // //     const loadLocal = async () => {
// // //       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
// // //         AsyncStorage.getItem(`chatlist_${myUsername}`),
// // //         AsyncStorage.getItem(`messages_${myUsername}`),
// // //         AsyncStorage.getItem(`deleted_${myUsername}`)
// // //       ]);
// // //       if (savedList) setChatList(JSON.parse(savedList));
// // //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// // //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// // //     };
// // //     loadLocal();
// // //   }, [myUsername]);

// // //   // ✅ Handle AppState
// // //   useEffect(() => {
// // //     const handleState = state => {
// // //       if (state === 'active') {
// // //         if (!socket.connected) socket.connect();
// // //         if (myUsername) socket.emit('setUsername', myUsername);
// // //       }
// // //     };
// // //     const sub = AppState.addEventListener('change', handleState);
// // //     return () => sub.remove();
// // //   }, [myUsername]);

// // //   // ✅ Typing indicator
// // //   useEffect(() => {
// // //     socket.on('typing', ({ from }) => {
// // //       setTypingUser(from);
// // //       setTimeout(() => setTypingUser(null), 2000);
// // //     });
// // //     return () => socket.off('typing');
// // //   }, []);

// // //   // ✅ Online/offline status
// // //   useEffect(() => {
// // //     socket.on('userStatus', ({ username, online }) => {
// // //       setOnlineUsers(prev => {
// // //         const filtered = prev.filter(u => u !== username);
// // //         return online ? [...filtered, username] : filtered;
// // //       });
// // //     });
// // //     return () => socket.off('userStatus');
// // //   }, []);

// // //   // ✅ Incoming call events
// // //   useEffect(() => {
// // //     const handleIncomingCall = ({ from }) => {
// // //       setIncomingUser(from);
// // //       setIncomingCall(true);
// // //     };
// // //     const handleCallAccepted = ({ from }) => setAcceptedCall(true);
// // //     const handleCallRejected = ({ from }) => setIncomingCall(false);

// // //     socket.on('incoming-call', handleIncomingCall);
// // //     socket.on('call-accepted', handleCallAccepted);
// // //     socket.on('call-rejected', handleCallRejected);

// // //     return () => {
// // //       socket.off('incoming-call', handleIncomingCall);
// // //       socket.off('call-accepted', handleCallAccepted);
// // //       socket.off('call-rejected', handleCallRejected);
// // //     };
// // //   }, []);

// // //   // ✅ Handle incoming private messages
// // //   const handleIncomingMessage = useCallback(
// // //     msg => {
// // //       if (!msg.id) return;
// // //       const { from, to, message, type } = msg;
// // //       const otherUser = from === myUsername ? to : from;

// // //       if (deletedUsers.includes(otherUser)) return;

// // //       // Save messages
// // //       setMessages(prev => {
// // //         if (prev.some(m => m.id === msg.id)) return prev;
// // //         const updated = [...prev, msg];
// // //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// // //         return updated;
// // //       });

// // //       // Update chat list
// // //       setChatList(prev => {
// // //         const index = prev.findIndex(c => c.adduser === otherUser);
// // //         let updated;
// // //         if (index !== -1) {
// // //           updated = [...prev];
// // //           updated[index] = {
// // //             ...updated[index],
// // //             lastMessage: type === 'image' ? '📷 Photo' : message,
// // //             unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1
// // //           };
// // //           const [moved] = updated.splice(index, 1);
// // //           updated.unshift(moved);
// // //         } else {
// // //           updated = [
// // //             { adduser: otherUser, lastMessage: type === 'image' ? '📷 Photo' : message, unreadCount: from === myUsername ? 0 : 1 },
// // //             ...prev
// // //           ];
// // //         }
// // //         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //         return updated;
// // //       });
// // //     },
// // //     [myUsername, deletedUsers]
// // //   );

// // //   useEffect(() => {
// // //     if (!myUsername) return;
// // //     socket.on('privateMessage', handleIncomingMessage);
// // //     return () => socket.off('privateMessage', handleIncomingMessage);
// // //   }, [myUsername, handleIncomingMessage]);

// // //   // ✅ Listen for group messages
// // //   useEffect(() => {
// // //     const handleGroupMessage = msg => {
// // //       const groupId = msg.groupId || 'default';
// // //       setGroupMessages(prev => {
// // //         const prevMsgs = prev[groupId] || [];
// // //         return { ...prev, [groupId]: [...prevMsgs, msg] };
// // //       });
// // //     };
// // //     socket.on('groupmessage', handleGroupMessage);
// // //     return () => socket.off('groupmessage', handleGroupMessage);
// // //   }, []);

// // //   // ✅ Send private message
// // //   const sendMessage = (to, message, type = 'text') => {
// // //     const payload = {
// // //       id: uuidv4(),
// // //       from: myUsername,
// // //       to,
// // //       message,
// // //       type,
// // //       timestamp: new Date().toISOString(),
// // //       seen: false
// // //     };
// // //     socket.emit('sendMessage', payload);
// // //     handleIncomingMessage(payload);
// // //   };

// // //   // ✅ Send group message
// // //   const sendGroupMessage = (groupId, username, text, type = 'text') => {
// // //     const payload = { groupId, username, message: text, type, timestamp: new Date().toISOString() };
// // //     socket.emit('groupMessage', payload);
// // //     setGroupMessages(prev => {
// // //       const prevMsgs = prev[groupId] || [];
// // //       return { ...prev, [groupId]: [...prevMsgs, payload] };
// // //     });
// // //   };

// // //   // ✅ Join/Leave group
// // //   const joinGroup = groupId => socket.emit('joinGroup', { groupId, username: myUsername });
// // //   const leaveGroup = groupId => {
// // //     socket.emit('leaveGroup', { groupId, username: myUsername });
// // //     setGroupMessages(prev => ({ ...prev, [groupId]: [] }));
// // //   };

// // //   // ✅ Mark chat as read
// // //   const markChatAsRead = async otherUser => {
// // //     setChatList(prev => {
// // //       const updated = prev.map(item => item.adduser === otherUser ? { ...item, unreadCount: 0 } : item);
// // //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   // ✅ Delete chat
// // //   const addToDeletedUsers = async user => {
// // //     setDeletedUsers(prev => {
// // //       const updated = prev.includes(user) ? prev : [...prev, user];
// // //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// // //       return updated;
// // //     });
// // //   };

// // //   // ✅ Logout
// // //   const clearAll = async () => {
// // //     setMyUsername('');
// // //     setMessages([]);
// // //     setChatList([]);
// // //     setTypingUser(null);
// // //     setOnlineUsers([]);
// // //     setDeletedUsers([]);
// // //     setIsPremium(false);
// // //     await AsyncStorage.clear();
// // //   };

// // //   // ✅ Premium update
// // //   const updatePremium = async (status, expiryDate) => {
// // //     setIsPremium(status);
// // //     await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
// // //     if (status && expiryDate) {
// // //       await AsyncStorage.setItem('premiumExpiry', expiryDate);
// // //       setPremiumExpiry(expiryDate);
// // //     } else {
// // //       await AsyncStorage.removeItem('premiumExpiry');
// // //       setPremiumExpiry(null);
// // //     }
// // //   };

// // //   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

// // //   return (
// // //     <ChatContext.Provider value={{
// // //       socket,
// // //       myUsername,
// // //       messages,
// // //       visibleChats,
// // //       typingUser,
// // //       onlineUsers,
// // //       deletedUsers,
// // //       sendMessage,
// // //       markChatAsRead,
// // //       addToDeletedUsers,
// // //       setMyUsername,
// // //       clearAll,
// // //       isPremium,
// // //       setIncomingUser,
// // //       setIncomingCall,
// // //       updatePremium,
// // //       incomingUser,
// // //       incomingCall,
// // //       acceptedCall,
// // //       premiumExpiry,
// // //       groupMessages,
// // //       joinGroup,
// // //       sendGroupMessage,
// // //       leaveGroup
// // //     }}>
// // //       {children}
// // //     </ChatContext.Provider>
// // //   );
// // // };

























// // import React, { createContext, useState, useEffect, useCallback } from 'react';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { AppState } from 'react-native';
// // import socket from './socket'; // ✅ Socket.IO client instance

// // export const ChatContext = createContext();

// // export const ChatProvider = ({ children }) => {
// //   const [myUsername, setMyUsername] = useState('');
// //   const [messages, setMessages] = useState([]);
// //   const [chatList, setChatList] = useState([]);
// //   const [typingUser, setTypingUser] = useState(null);
// //   const [onlineUsers, setOnlineUsers] = useState([]);
// //   const [deletedUsers, setDeletedUsers] = useState([]);
// //   const [isPremium, setIsPremium] = useState(false);
// //   const [premiumExpiry, setPremiumExpiry] = useState(null);
// //   const [incomingCall, setIncomingCall] = useState(false);
// //   const [acceptedCall, setAcceptedCall] = useState(false);
// //   const [incomingUser, setIncomingUser] = useState('');
// //   const [groupMessages, setGroupMessages] = useState({}); // ✅ groupId: [messages]

// //   // ✅ UUID generator
// //   const uuidv4 = () =>
// //     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
// //       const r = Math.random() * 16 | 0;
// //       const v = c === 'x' ? r : (r & 0x3 | 0x8);
// //       return v.toString(16);
// //     });

// //   // ✅ Connect socket + restore username
// //   useEffect(() => {
// //     const init = async () => {
// //       if (!socket.connected) socket.connect();
// //       const name = await AsyncStorage.getItem('username');
// //       if (name) setMyUsername(name);
// //     };
// //     init();
// //   }, []);

// //   // ✅ On username available: register + load AsyncStorage
// //   useEffect(() => {
// //     if (!myUsername) return;

// //     if (!socket.connected) socket.connect();
// //     socket.emit('setUsername', myUsername);

// //     const loadLocal = async () => {
// //       const [savedList, savedMsgs, savedDeleted] = await Promise.all([
// //         AsyncStorage.getItem(`chatlist_${myUsername}`),
// //         AsyncStorage.getItem(`messages_${myUsername}`),
// //         AsyncStorage.getItem(`deleted_${myUsername}`)
// //       ]);
// //       if (savedList) setChatList(JSON.parse(savedList));
// //       if (savedMsgs) setMessages(JSON.parse(savedMsgs));
// //       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
// //     };
// //     loadLocal();
// //   }, [myUsername]);

// //   // ✅ Handle AppState
// //   useEffect(() => {
// //     const handleState = state => {
// //       if (state === 'active') {
// //         if (!socket.connected) socket.connect();
// //         if (myUsername) socket.emit('setUsername', myUsername);
// //       }
// //     };
// //     const sub = AppState.addEventListener('change', handleState);
// //     return () => sub.remove();
// //   }, [myUsername]);

// //   // ✅ Typing indicator
// //   useEffect(() => {
// //     socket.on('typing', ({ from }) => {
// //       setTypingUser(from);
// //       setTimeout(() => setTypingUser(null), 2000);
// //     });
// //     return () => socket.off('typing');
// //   }, []);

// //   // ✅ Online/offline status
// //   useEffect(() => {
// //     socket.on('userStatus', ({ username, online }) => {
// //       setOnlineUsers(prev => {
// //         const filtered = prev.filter(u => u !== username);
// //         return online ? [...filtered, username] : filtered;
// //       });
// //     });
// //     return () => socket.off('userStatus');
// //   }, []);

// //   // ✅ Incoming call events
// //   useEffect(() => {
// //     const handleIncomingCall = ({ from }) => {
// //       setIncomingUser(from);
// //       setIncomingCall(true);
// //     };
// //     const handleCallAccepted = ({ from }) => setAcceptedCall(true);
// //     const handleCallRejected = ({ from }) => setIncomingCall(false);

// //     socket.on('incoming-call', handleIncomingCall);
// //     socket.on('call-accepted', handleCallAccepted);
// //     socket.on('call-rejected', handleCallRejected);

// //     return () => {
// //       socket.off('incoming-call', handleIncomingCall);
// //       socket.off('call-accepted', handleCallAccepted);
// //       socket.off('call-rejected', handleCallRejected);
// //     };
// //   }, []);

// //   // ✅ Handle incoming private messages
// //   const handleIncomingMessage = useCallback(
// //     msg => {
// //       if (!msg.id) return;
// //       const { from, to, message, type } = msg;
// //       const otherUser = from === myUsername ? to : from;

// //       if (deletedUsers.includes(otherUser)) return;

// //       // Save messages
// //       setMessages(prev => {
// //         if (prev.some(m => m.id === msg.id)) return prev;
// //         const updated = [...prev, msg];
// //         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
// //         return updated;
// //       });

// //       // Update chat list
// //       setChatList(prev => {
// //         const index = prev.findIndex(c => c.adduser === otherUser);
// //         let updated;
// //         if (index !== -1) {
// //           updated = [...prev];
// //           updated[index] = {
// //             ...updated[index],
// //             lastMessage: type === 'image' ? '📷 Photo' : message,
// //             unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1
// //           };
// //           const [moved] = updated.splice(index, 1);
// //           updated.unshift(moved);
// //         } else {
// //           updated = [
// //             { adduser: otherUser, lastMessage: type === 'image' ? '📷 Photo' : message, unreadCount: from === myUsername ? 0 : 1 },
// //             ...prev
// //           ];
// //         }
// //         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// //         return updated;
// //       });
// //     },
// //     [myUsername, deletedUsers]
// //   );

// //   useEffect(() => {
// //     if (!myUsername) return;
// //     socket.on('privateMessage', handleIncomingMessage);
// //     return () => socket.off('privateMessage', handleIncomingMessage);
// //   }, [myUsername, handleIncomingMessage]);

// //   // ✅ Listen for group messages
// //   useEffect(() => {
// //     const handleGroupMessage = msg => {
// //       const groupId = msg.groupId || 'default';
// //       setGroupMessages(prev => {
// //         const prevMsgs = prev[groupId] || [];
// //         return { ...prev, [groupId]: [...prevMsgs, msg] };
// //       });
// //     };
// //     socket.on('groupmessage', handleGroupMessage);
// //     return () => socket.off('groupmessage', handleGroupMessage);
// //   }, []);

// //   // ✅ Send private message
// //   const sendMessage = (to, message, type = 'text') => {
// //     const payload = {
// //       id: uuidv4(),
// //       from: myUsername,
// //       to,
// //       message,
// //       type,
// //       timestamp: new Date().toISOString(),
// //       seen: false
// //     };
// //     socket.emit('sendMessage', payload);
// //     handleIncomingMessage(payload);
// //   };

// //   // ✅ Send group message
// //   const sendGroupMessage = (groupId, username, text, type = 'text') => {
// //     const payload = { groupId, username, message: text, type, timestamp: new Date().toISOString() };
// //     socket.emit('groupMessage', payload);
// //     setGroupMessages(prev => {
// //       const prevMsgs = prev[groupId] || [];
// //       return { ...prev, [groupId]: [...prevMsgs, payload] };
// //     });
// //   };

// //   // ✅ Join/Leave group
// //   const joinGroup = groupId => socket.emit('joinGroup', { groupId, username: myUsername });
// //   const leaveGroup = groupId => {
// //     socket.emit('leaveGroup', { groupId, username: myUsername });
// //     setGroupMessages(prev => ({ ...prev, [groupId]: [] }));
// //   };

// //   // ✅ Mark chat as read
// //   const markChatAsRead = async otherUser => {
// //     setChatList(prev => {
// //       const updated = prev.map(item => item.adduser === otherUser ? { ...item, unreadCount: 0 } : item);
// //       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });
// //   };

// //   // ✅ Delete chat
// //   const addToDeletedUsers = async user => {
// //     setDeletedUsers(prev => {
// //       const updated = prev.includes(user) ? prev : [...prev, user];
// //       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
// //       return updated;
// //     });
// //   };

// //   // ✅ Logout
// //   const clearAll = async () => {
// //     setMyUsername('');
// //     setMessages([]);
// //     setChatList([]);
// //     setTypingUser(null);
// //     setOnlineUsers([]);
// //     setDeletedUsers([]);
// //     setIsPremium(false);
// //     await AsyncStorage.clear();
// //   };

// //   // ✅ Premium update
// //   const updatePremium = async (status, expiryDate) => {
// //     setIsPremium(status);
// //     await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
// //     if (status && expiryDate) {
// //       await AsyncStorage.setItem('premiumExpiry', expiryDate);
// //       setPremiumExpiry(expiryDate);
// //     } else {
// //       await AsyncStorage.removeItem('premiumExpiry');
// //       setPremiumExpiry(null);
// //     }
// //   };

// //   const visibleChats = chatList.filter(c => !deletedUsers.includes(c.adduser));

// //   return (
// //     <ChatContext.Provider value={{
// //       socket,
// //       myUsername,
// //       messages,
// //       visibleChats,
// //       typingUser,
// //       onlineUsers,
// //       deletedUsers,
// //       sendMessage,
// //       markChatAsRead,
// //       addToDeletedUsers,
// //       setMyUsername,
// //       clearAll,
// //       isPremium,
// //       setIncomingUser,
// //       setIncomingCall,
// //       updatePremium,
// //       incomingUser,
// //       incomingCall,
// //       acceptedCall,
// //       premiumExpiry,
// //       groupMessages,
// //       joinGroup,
// //       sendGroupMessage,
// //       leaveGroup
// //     }}>
// //       {children}
// //     </ChatContext.Provider>
// //   );
// // };


























// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AppState } from 'react-native';
// import socket from './socket'; // ✅ Socket.IO client instance
// import Notification from './notification/Notification';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [deletedUsers, setDeletedUsers] = useState([]);
//   const [isPremium, setIsPremium] = useState(false);
//   const [premiumExpiry, setPremiumExpiry] = useState(null);
//   const [login, setlogin] = useState(false)
//   const [incomingCall, setIncomingCall] = useState(false);
//   const [activechatrom, setactivechatrom] = useState(true)
//   const [acceptedCall, setAcceptedCall] = useState(false);
//   const [incomingUser, setIncomingUser] = useState('');
//   const [groupMessages, setGroupMessages] = useState({}); // ✅ groupId: [messages]

//   // ✅ UUID generator
//   const uuidv4 = () =>
//     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
//       const r = Math.random() * 16 | 0;
//       const v = c === 'x' ? r : (r & 0x3 | 0x8);
//       return v.toString(16); a
//     });

//   // ✅ Connect socket + restore username
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');

//       if (name) {
//         setMyUsername(name);
//         setlogin(true)
//       }
//     };
//     init();
//   }, []);

//   // ✅ On username available: register + load AsyncStorage
//   useEffect(() => {
//     console.log("hiiscetconenct")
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
//     console.log("hii222")
//     loadLocal();
//   }, [myUsername]);

//   // ✅ Handle AppState
//   useEffect(() => {
//     const handleState = state => {
//       if (state === 'active') {
//         if (!socket.connected) socket.connect();
//         if (myUsername) socket.emit('setUsername', myUsername);
//       }
//     };
//     const sub = AppState.addEventListener('change', handleState);
//     return () => sub.remove();
//   }, [myUsername]);

//   // ✅ Typing indicator
//   useEffect(() => {
//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });
//     return () => socket.off('typing');
//   }, []);

//   // ✅ Online/offline status
//   useEffect(() => {
//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers(prev => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });
//     return () => socket.off('userStatus');
//   }, []);

//   // ✅ Incoming call events
//   useEffect(() => {
//     const handleIncomingCall = ({ from }) => {
//       setIncomingUser(from);
//       setIncomingCall(true);
//     };
//     const handleCallAccepted = ({ from }) => setAcceptedCall(true);
//     const handleCallRejected = ({ from }) => setIncomingCall(false);

//     socket.on('incoming-call', handleIncomingCall);
//     socket.on('call-accepted', handleCallAccepted);
//     socket.on('call-rejected', handleCallRejected);

//     return () => {
//       socket.off('incoming-call', handleIncomingCall);
//       socket.off('call-accepted', handleCallAccepted);
//       socket.off('call-rejected', handleCallRejected);
//     };
//   }, []);

//   // ✅ Handle incoming private messages
//   const handleIncomingMessage = useCallback(
//     msg => {
//       if (!msg.id) return;
//       const { from, to, message, type } = msg;
//       const otherUser = from === myUsername ? to : from;

//       // ✅ Agar user deleted hai, remove from deletedUsers
//       setDeletedUsers(prev => {
//         if (prev.includes(otherUser)) {
//           const updated = prev.filter(u => u !== otherUser);
//           AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
//           return updated;
//         }
//         return prev;
//       });

//       // Save messages
//       setMessages(prev => {
//         if (prev.some(m => m.id === msg.id)) return prev;
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       // Update chat list
//       setChatList(prev => {
//         const index = prev.findIndex(c => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: type === 'image' ? '📷 Photo' : message,
//             unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: type === 'image' ? '📷 Photo' : message, unreadCount: from === myUsername ? 0 : 1 },
//             ...prev
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });
//     },
//     [myUsername]
//   );


//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleIncomingMessage);

//     return () => socket.off('privateMessage', handleIncomingMessage);


//   }, [myUsername, handleIncomingMessage]);

//   // ✅ Listen for group messages
//   useEffect(() => {
//     const handleGroupMessage = msg => {
//       const groupId = msg.groupId || 'default';
//       setGroupMessages(prev => {
//         const prevMsgs = prev[groupId] || [];
//         return { ...prev, [groupId]: [...prevMsgs, msg] };
//       });
//     };
//     socket.on('groupmessage', handleGroupMessage);
//     return () => socket.off('groupmessage', handleGroupMessage);
//   }, []);

//   // ✅ Send private message
//   const sendMessage = (to, message, type = 'text') => {
//     const payload = {
//       id: uuidv4(),
//       from: myUsername,
//       to,
//       message,
//       type,
//       timestamp: new Date().toISOString(),
//       seen: false
//     };
//     socket.emit('sendMessage', payload);
//     handleIncomingMessage(payload);
//   };

//   // ✅ Send group message
//   const sendGroupMessage = (groupId, username, text, type = 'text') => {
//     const payload = { groupId, username, message: text, type, timestamp: new Date().toISOString() };
//     socket.emit('groupMessage', payload);
//     setGroupMessages(prev => {
//       const prevMsgs = prev[groupId] || [];
//       return { ...prev, [groupId]: [...prevMsgs, payload] };
//     });
//   };

//   // ✅ Join/Leave group
//   const joinGroup = groupId => socket.emit('joinGroup', { groupId, username: myUsername });
//   const leaveGroup = groupId => {
//     socket.emit('leaveGroup', { groupId, username: myUsername });
//     setGroupMessages(prev => ({ ...prev, [groupId]: [] }));
//   };

//   // ✅ Mark chat as read
//   const markChatAsRead = async otherUser => {
//     setChatList(prev => {
//       const updated = prev.map(item => item.adduser === otherUser ? { ...item, unreadCount: 0 } : item);
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   // ✅ Delete chat
//   const addToDeletedUsers = async user => {
//     setDeletedUsers(prev => {
//       const updated = prev.includes(user) ? prev : [...prev, user];
//       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   // ✅ Logout
//   const clearAll = async () => {
//     setMyUsername('');
//     setMessages([]);
//     setChatList([]);
//     setTypingUser(null);
//     setOnlineUsers([]);
//     setDeletedUsers([]);
//     setIsPremium(false);
//     await AsyncStorage.clear();
//   };

//   // ✅ Premium update
//   const updatePremium = async (status, expiryDate) => {
//     setIsPremium(status);
//     await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
//     if (status && expiryDate) {
//       await AsyncStorage.setItem('premiumExpiry', expiryDate);
//       setPremiumExpiry(expiryDate);
//     } else {
//       await AsyncStorage.removeItem('premiumExpiry');
//       setPremiumExpiry(null);
//     }
//   };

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
//       activechatrom, setactivechatrom,
//       setIncomingUser,
//       setIncomingCall,
//       updatePremium,
//       incomingUser,
//       incomingCall,
//       acceptedCall,
//       premiumExpiry,
//       groupMessages,
//       joinGroup,
//       sendGroupMessage,
//       login, setlogin,
//       leaveGroup
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };




















import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import socket from './socket'; // Socket.IO client instance
import api from './basaxiosapi';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [myUsername, setMyUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [chatList, setChatList] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [deletedUsers, setDeletedUsers] = useState([]);
  const [isPremium, setIsPremium] = useState(false);
  const [premiumExpiry, setPremiumExpiry] = useState(null);
  const [login, setlogin] = useState(false);
  const [incomingCall, setIncomingCall] = useState(false);
  const [activechatrom, setactivechatrom] = useState(true);
  const [userdata, setuserdata] = useState()
  const [acceptedCall, setAcceptedCall] = useState(false);
  const [incomingUser, setIncomingUser] = useState('');
  const [groupMessages, setGroupMessages] = useState({}); // groupId: [messages]

  // UUID generator
  const uuidv4 = () =>
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });

  // Connect socket + restore username
  useEffect(() => {
    const init = async () => {
      if (!socket.connected) socket.connect();
      const name = await AsyncStorage.getItem('username');
      if (name) {
        setMyUsername(name);
        setlogin(true);
      }
    };
    init();
  }, []);

  // On username available: register + load AsyncStorage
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

  // Handle AppState


  useEffect(() => {
    const fetchUserData = async () => {
      console.log('📡 API call started');
      try {
        const asyncename = await AsyncStorage.getItem('username');
        console.log('Async username:', asyncename);

        if (!asyncename) {
          console.log('⚠️ No username found in AsyncStorage');
          return;
        }

        // 🔹 Fetch user from backend
        const res = await api.post("/userdata", { myUsername: asyncename });
        const user = res.data.dta;
        console.log('User premium status:', user.isPremium);

        // 🔹 Update state + local storage
        if (user.isPremium || user.premium) {
          setIsPremium(true);
          await AsyncStorage.setItem("user_premium", "true");

          if (user.premiumExpiry) {
            setPremiumExpiry(user.premiumExpiry);
            await AsyncStorage.setItem("premiumExpiry", user.premiumExpiry);
          }
        } else {
          setIsPremium(false);
          setPremiumExpiry(null);
          await AsyncStorage.setItem("user_premium", "false");
          await AsyncStorage.removeItem("premiumExpiry");
        }

        // 🔹 Save full user object
        setuserdata(user);
        setMyUsername(asyncename);
        await AsyncStorage.setItem("userdata", JSON.stringify(user));

        console.log('✅ User data saved and state updated:', user);
      } catch (err) {
        console.log('❌ Error fetching user:', err.message);
      }
    };

    fetchUserData();
  }, []);





  // Typing indicator
  useEffect(() => {
    socket.on('typing', ({ from }) => {
      setTypingUser(from);
      setTimeout(() => setTypingUser(null), 2000);
    });
    return () => socket.off('typing');
  }, []);

  // Online/offline status
  useEffect(() => {
    socket.on('userStatus', ({ username, online }) => {
      setOnlineUsers(prev => {
        const filtered = prev.filter(u => u !== username);
        return online ? [...filtered, username] : filtered;
      });
    });
    return () => socket.off('userStatus');
  }, []);

  // Incoming call events
  useEffect(() => {
    const handleIncomingCall = ({ from }) => {
      console.log('incomig call', from)
      setIncomingUser(from);
      setIncomingCall(true);
    };
    const handleCallAccepted = ({ from }) => setAcceptedCall(true);
    const handleCallRejected = ({ from }) => setIncomingCall(false);

    socket.on('incoming-call', handleIncomingCall);
    socket.on('call-accepted', handleCallAccepted);
    socket.on('call-rejected', handleCallRejected);

    return () => {
      socket.off('incoming-call', handleIncomingCall);
      socket.off('call-accepted', handleCallAccepted);
      socket.off('call-rejected', handleCallRejected);
    };
  }, []);

  // Handle incoming private messages
  const handleIncomingMessage = useCallback(
    msg => {
      if (!msg.id) return;
      const { from, to, message, type } = msg;
      const otherUser = from === myUsername ? to : from;

      // Remove from deletedUsers if exists

      console.log('messimg bhi ', msg)
      setDeletedUsers(prev => {
        if (prev.includes(otherUser)) {
          const updated = prev.filter(u => u !== otherUser);
          AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
          return updated;
        }
        return prev;
      });

      // Save messages
      setMessages(prev => {
        if (prev.some(m => m.id === msg.id)) return prev;
        const updated = [...prev, msg];
        AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
        return updated;
      });

      // Update chat list
      setChatList(prev => {
        const index = prev.findIndex(c => c.adduser === otherUser);
        let updated;
        if (index !== -1) {
          updated = [...prev];
          updated[index] = {
            ...updated[index],
            lastMessage: type === 'image' ? '📷 Photo' : message,
            unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1
          };
          const [moved] = updated.splice(index, 1);
          updated.unshift(moved);
        } else {
          updated = [
            { adduser: otherUser, lastMessage: type === 'image' ? '📷 Photo' : message, unreadCount: from === myUsername ? 0 : 1 },
            ...prev
          ];
        }
        AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
        return updated;
      });
    },
    [myUsername]
  );



  useEffect(() => {
    if (!myUsername) return;
    socket.on('privateMessage', handleIncomingMessage);
    return () => socket.off('privateMessage', handleIncomingMessage);
  }, [myUsername, handleIncomingMessage]);

  // Group messages
  useEffect(() => {
    const handleGroupMessage = msg => {
      const groupId = msg.groupId || 'default';
      setGroupMessages(prev => {
        const prevMsgs = prev[groupId] || [];
        return { ...prev, [groupId]: [...prevMsgs, msg] };
      });
    };
    socket.on('groupmessage', handleGroupMessage);
    return () => socket.off('groupmessage', handleGroupMessage);
  }, []);

  // Send private message
  const sendMessage = (to, message, type = 'text') => {
    const payload = {
      id: uuidv4(),
      from: myUsername,
      to,
      message,
      type,
      timestamp: new Date().toISOString(),
      seen: false
    };
    socket.emit('sendMessage', payload);
    handleIncomingMessage(payload);
  };

  // Send group message
  const sendGroupMessage = (groupId, username, text, type = 'text') => {
    const payload = { groupId, username, message: text, type, timestamp: new Date().toISOString() };
    socket.emit('groupMessage', payload);
    setGroupMessages(prev => {
      const prevMsgs = prev[groupId] || [];
      return { ...prev, [groupId]: [...prevMsgs, payload] };
    });
  };

  // Join/Leave group
  const joinGroup = groupId => socket.emit('joinGroup', { groupId, username: myUsername });
  const leaveGroup = groupId => {
    socket.emit('leaveGroup', { groupId, username: myUsername });
    setGroupMessages(prev => ({ ...prev, [groupId]: [] }));
  };

  // Mark chat as read
  const markChatAsRead = async otherUser => {
    setChatList(prev => {
      const updated = prev.map(item => item.adduser === otherUser ? { ...item, unreadCount: 0 } : item);
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Delete chat
  const addToDeletedUsers = async user => {
    setDeletedUsers(prev => {
      const updated = prev.includes(user) ? prev : [...prev, user];
      AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Logout
  const clearAll = async () => {
    setMyUsername('');
    setMessages([]);
    setChatList([]);
    setTypingUser(null);
    setOnlineUsers([]);
    setDeletedUsers([]);
    setIsPremium(false);
    await AsyncStorage.clear();
  };

  // Premium
  const updatePremium = async (status, expiryDate) => {
    setIsPremium(status);
    await AsyncStorage.setItem('isPremium', status ? 'true' : 'false');
    if (status && expiryDate) {
      await AsyncStorage.setItem('premiumExpiry', expiryDate);
      setPremiumExpiry(expiryDate);
    } else {
      await AsyncStorage.removeItem('premiumExpiry');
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
      sendMessage,
      markChatAsRead,
      addToDeletedUsers,
      setMyUsername,
      clearAll,
      isPremium,
      activechatrom, setactivechatrom,
      setIncomingUser,
      setIncomingCall,
      updatePremium,
      incomingUser,
      incomingCall,
      acceptedCall,
      premiumExpiry,
      groupMessages,
      joinGroup,
      sendGroupMessage,
      login,
      setlogin,
      leaveGroup
    }}>
      {children}
    </ChatContext.Provider>
  );
};
