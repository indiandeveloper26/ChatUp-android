// import React, { createContext, useEffect, useState } from 'react';
// import socket from './socket'; // ✅ तेरा socket instance

// import AsyncStorage from '@react-native-async-storage/async-storage'; // 👉 बाहर import

// export const SocketContext = createContext();

// export const SocketProvider = ({ children }) => {
//   const [messagess, setMessages] = useState([]);     // 🔑 All global messages
//   const [chatStates, setChatStates] = useState([]);  // 🔑 Chat list items
//   const [myUsername, setMyUsername] = useState('');  // 🔑 Local username

//   useEffect(() => {
//     if (!socket.connected) socket.connect();

//     // ✅ Username get karo
//     AsyncStorage.getItem('username').then(name => {
//       if (name) {
//         console.log('My username:', name);
//         setMyUsername(name);
//         socket.emit('setUsername', name); // 👉 Server को भी बताओ (जरूरी हो तो)
//       }
//     });

 

//     socket.on('privateMessage', handler);

//     return () => {
//       socket.off('privateMessage', handler);
//     };
//   }, [myUsername]); // 👉 Dependency सही रखना

//   return (
//     <SocketContext.Provider
//       value={{
//         socket,
//         messagess,
//         setMessages,
//         chatStates,
//         setChatStates,
//         myUsername,
//         setMyUsername,
//       }}
//     >
//       {children}
//     </SocketContext.Provider>
//   );
// };










// import React, { createContext, useEffect, useRef, useState } from 'react';
// import socket from './socket'; // 👉 अपना socket.io instance
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // ✅ Create Context
// export const ChatContext = createContext();

// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]); // सभी global messages
//   const [chatList, setChatList] = useState([]); // chat list: user, lastMessage, unreadCount
//   const [myUsername, setMyUsername] = useState('');

//   // ✅ Username ref — always latest
//   const usernameRef = useRef('');
//   useEffect(() => {
//     usernameRef.current = myUsername;
//   }, [myUsername]);

//   // ✅ Local Send + Emit
//   const sendMessage = (to, text) => {
//     const newMessage = {
//       from: myUsername,
//       to: to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };
//     // Local optimistic update
//     setMessages(prev => [...prev, newMessage]);
//     socket.emit('sendMessage', newMessage);
//     console.log('🚀 Sent:', newMessage);
//   };

//   // ✅ Handler — server से आये message
//   const handleIncoming = (msg) => {
//     console.log('📥 Incoming:', msg);

//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       if (exists) return prev;
//       return [...prev, msg];
//     });

//     const { from, to, message } = msg;
//     const otherUser = from === usernameRef.current ? to : from;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === usernameRef.current ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         return [
//           { user: otherUser, lastMessage: message, unreadCount: 1 },
//           ...prev,
//         ];
//       }
//     });
//   };

//   // ✅ Socket setup + Username setup + Listener attach
//   useEffect(() => {
//     if (!socket.connected) socket.connect();

//     AsyncStorage.getItem('username').then(name => {
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);
//         console.log('✅ Username:', name);
//       } else {
//         console.warn('⚠️ Username not found!');
//       }
//     });

//     socket.on('privateMessage', handleIncoming);
//     console.log('✅ privateMessage listener attached');

//     return () => {
//       socket.off('privateMessage', handleIncoming);
//       console.log('🧹 privateMessage listener removed');
//     };
//   }, []);

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };









// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// // ✅ Export Context
// export const ChatContext = createContext();

// // ✅ Socket instance


// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');

//   // ✅ Initialize
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);
//         console.log('🔗 Username:', savedName);
//       }
//     };
//     init();
//   }, []);

//   // ✅ Incoming handler
//   const handleMessage = useCallback((msg) => {
//     console.log('📥 Received:', msg);

//     // 1️⃣ Add to global messages if not duplicate
//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       if (exists) return prev;
//       return [...prev, msg];
//     });

//     // 2️⃣ Update chat list
//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === myUsername ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         return [{ user: otherUser, lastMessage: message, unreadCount: 1 }, ...prev];
//       }
//     });
//   }, [myUsername]);

//   // ✅ Attach listener
//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send helper — instant local add + emit
//   const sendMessage = (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Local add
//     setMessages(prev => [...prev, newMsg]);

//     // Chat list update
//     const otherUser = to;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: text,
//                 unreadCount: 0,
//               }
//             : c
//         );
//       } else {
//         return [{ user: otherUser, lastMessage: text, unreadCount: 0 }, ...prev];
//       }
//     });

//     // Server emit
//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };
















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// // ✅ Export Context
// export const ChatContext = createContext();

// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false); // ✅ Flag for refresh

//   // ✅ Initialize on load
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();

//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);
//         console.log('🔗 Username:', savedName);

//         // Load saved chat list
//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) {
//           setChatList(JSON.parse(savedList));
//         }

//         // Load saved messages
//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) {
//           setMessages(JSON.parse(savedMsgs));
//         }
//       }
//     };
//     init();
//   }, []);

//   // ✅ Incoming handler
//   const handleMessage = useCallback(async (msg) => {
//     console.log('📥 Received:', msg);

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     // Add to messages if not duplicate
//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       const updated = exists ? prev : [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chat list
//     setChatList(prev => {
//       let updated;
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         updated = prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === myUsername ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         updated = [{ user: otherUser, lastMessage: message, unreadCount: 1 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatlistUpdated(true); // ✅ Flag for refresh on screen focus
//   }, [myUsername]);

//   // ✅ Attach listener
//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send helper
//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Local add
//     setMessages(prev => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chat list
//     setChatList(prev => {
//       let updated;
//       const exists = prev.some(c => c.user === to);
//       if (exists) {
//         updated = prev.map(c =>
//           c.user === to
//             ? { ...c, lastMessage: text, unreadCount: 0 }
//             : c
//         );
//       } else {
//         updated = [{ user: to, lastMessage: text, unreadCount: 0 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Send to server
//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//       chatlistUpdated,
//       setChatlistUpdated
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };



















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(async (msg) => {
//     const { from, to, message } = msg;
//     if (from === myUsername) return;

//     const otherUser = from;

//     setMessages(prev => {
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === otherUser);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: (updated[index].unreadCount || 0) + 1,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatlistUpdated(true);
//   }, [myUsername]);

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages(prev => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//       chatlistUpdated,
//       setChatlistUpdated
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };




















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       const otherUser = from;

//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   // ✅ Clear context data when logout
//   const clearAll = () => {
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll, // ✅ export karo logout ke liye
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };





















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       const otherUser = from;

//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = () => {
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };




















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   // ✅ Init => connect socket + setUsername
//   useEffect(() => {
//     const init = async () => {
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);

//         if (!socket.connected) socket.connect();
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   // ✅ Incoming message handler
//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       // Ignore if it's my own message echo
//       if (from === myUsername) return;

//       const otherUser = from;

//       // Update messages
//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       // Update chatlist
//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send message
//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Save my message
//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update my chatlist
//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // ✅ Emit to server
//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = async () => {
//     await AsyncStorage.clear();
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };




















// // ChatProvider.js
// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');

//   useEffect(() => {
//     const init = async () => {
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         if (!socket.connected) socket.connect();
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       setMessages(prev => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList(prev => {
//         const index = prev.findIndex(c => c.adduser === from);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [{ adduser: from, lastMessage: message, unreadCount: 1 }, ...prev];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = { from: myUsername, to, message: text, timestamp: new Date().toISOString() };

//     setMessages(prev => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = { ...updated[index], lastMessage: text, unreadCount: 0 };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [{ adduser: to, lastMessage: text, unreadCount: 0 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = async () => {
//     await AsyncStorage.clear();
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//   };

//   return (
//     <ChatContext.Provider value={{ socket, myUsername, messages, chatList, sendMessage, clearAll }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };



















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         if (!socket.connected) socket.connect();
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   // Incoming message
//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return; // Ignore self

//       // Save message
//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       // Update chatlist -> other user is sender
//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === from);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: from, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // Send message
//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chatlist -> other user is recipient
//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = async () => {
//     await AsyncStorage.clear();
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };
















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   // ✅ Init: load username, chatlist, messages, connect socket
//   useEffect(() => {
//     const init = async () => {
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);

//         if (!socket.connected) socket.connect();
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   // ✅ Handle received message
//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;

//       // Skip self echo
//       if (from === myUsername) return;

//       // Save message
//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       // Update chatlist: sender is 'from'
//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === from);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: from, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send message
//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Save my message
//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chatlist: recipient is 'to'
//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   // ✅ Clear ALL: for logout
//   const clearAll = async () => {
//     await AsyncStorage.clear();
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//     if (socket.connected) socket.disconnect();
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };

















// import React, { createContext, useEffect, useState } from 'react';
// import socket from './socket'; // ✅ तेरा socket instance

// import AsyncStorage from '@react-native-async-storage/async-storage'; // 👉 बाहर import

// export const SocketContext = createContext();

// export const SocketProvider = ({ children }) => {
//   const [messagess, setMessages] = useState([]);     // 🔑 All global messages
//   const [chatStates, setChatStates] = useState([]);  // 🔑 Chat list items
//   const [myUsername, setMyUsername] = useState('');  // 🔑 Local username

//   useEffect(() => {
//     if (!socket.connected) socket.connect();

//     // ✅ Username get karo
//     AsyncStorage.getItem('username').then(name => {
//       if (name) {
//         console.log('My username:', name);
//         setMyUsername(name);
//         socket.emit('setUsername', name); // 👉 Server को भी बताओ (जरूरी हो तो)
//       }
//     });

 

//     socket.on('privateMessage', handler);

//     return () => {
//       socket.off('privateMessage', handler);
//     };
//   }, [myUsername]); // 👉 Dependency सही रखना

//   return (
//     <SocketContext.Provider
//       value={{
//         socket,
//         messagess,
//         setMessages,
//         chatStates,
//         setChatStates,
//         myUsername,
//         setMyUsername,
//       }}
//     >
//       {children}
//     </SocketContext.Provider>
//   );
// };










// import React, { createContext, useEffect, useRef, useState } from 'react';
// import socket from './socket'; // 👉 अपना socket.io instance
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // ✅ Create Context
// export const ChatContext = createContext();

// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]); // सभी global messages
//   const [chatList, setChatList] = useState([]); // chat list: user, lastMessage, unreadCount
//   const [myUsername, setMyUsername] = useState('');

//   // ✅ Username ref — always latest
//   const usernameRef = useRef('');
//   useEffect(() => {
//     usernameRef.current = myUsername;
//   }, [myUsername]);

//   // ✅ Local Send + Emit
//   const sendMessage = (to, text) => {
//     const newMessage = {
//       from: myUsername,
//       to: to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };
//     // Local optimistic update
//     setMessages(prev => [...prev, newMessage]);
//     socket.emit('sendMessage', newMessage);
//     console.log('🚀 Sent:', newMessage);
//   };

//   // ✅ Handler — server से आये message
//   const handleIncoming = (msg) => {
//     console.log('📥 Incoming:', msg);

//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       if (exists) return prev;
//       return [...prev, msg];
//     });

//     const { from, to, message } = msg;
//     const otherUser = from === usernameRef.current ? to : from;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === usernameRef.current ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         return [
//           { user: otherUser, lastMessage: message, unreadCount: 1 },
//           ...prev,
//         ];
//       }
//     });
//   };

//   // ✅ Socket setup + Username setup + Listener attach
//   useEffect(() => {
//     if (!socket.connected) socket.connect();

//     AsyncStorage.getItem('username').then(name => {
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);
//         console.log('✅ Username:', name);
//       } else {
//         console.warn('⚠️ Username not found!');
//       }
//     });

//     socket.on('privateMessage', handleIncoming);
//     console.log('✅ privateMessage listener attached');

//     return () => {
//       socket.off('privateMessage', handleIncoming);
//       console.log('🧹 privateMessage listener removed');
//     };
//   }, []);

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };









// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// // ✅ Export Context
// export const ChatContext = createContext();

// // ✅ Socket instance


// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');

//   // ✅ Initialize
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);
//         console.log('🔗 Username:', savedName);
//       }
//     };
//     init();
//   }, []);

//   // ✅ Incoming handler
//   const handleMessage = useCallback((msg) => {
//     console.log('📥 Received:', msg);

//     // 1️⃣ Add to global messages if not duplicate
//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       if (exists) return prev;
//       return [...prev, msg];
//     });

//     // 2️⃣ Update chat list
//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === myUsername ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         return [{ user: otherUser, lastMessage: message, unreadCount: 1 }, ...prev];
//       }
//     });
//   }, [myUsername]);

//   // ✅ Attach listener
//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send helper — instant local add + emit
//   const sendMessage = (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Local add
//     setMessages(prev => [...prev, newMsg]);

//     // Chat list update
//     const otherUser = to;

//     setChatList(prev => {
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         return prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: text,
//                 unreadCount: 0,
//               }
//             : c
//         );
//       } else {
//         return [{ user: otherUser, lastMessage: text, unreadCount: 0 }, ...prev];
//       }
//     });

//     // Server emit
//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };
















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// // ✅ Export Context
// export const ChatContext = createContext();

// // ✅ Provider
// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false); // ✅ Flag for refresh

//   // ✅ Initialize on load
//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();

//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);
//         console.log('🔗 Username:', savedName);

//         // Load saved chat list
//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) {
//           setChatList(JSON.parse(savedList));
//         }

//         // Load saved messages
//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) {
//           setMessages(JSON.parse(savedMsgs));
//         }
//       }
//     };
//     init();
//   }, []);

//   // ✅ Incoming handler
//   const handleMessage = useCallback(async (msg) => {
//     console.log('📥 Received:', msg);

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     // Add to messages if not duplicate
//     setMessages(prev => {
//       const exists = prev.some(m =>
//         m.from === msg.from &&
//         m.to === msg.to &&
//         m.timestamp === msg.timestamp
//       );
//       const updated = exists ? prev : [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chat list
//     setChatList(prev => {
//       let updated;
//       const exists = prev.some(c => c.user === otherUser);
//       if (exists) {
//         updated = prev.map(c =>
//           c.user === otherUser
//             ? {
//                 ...c,
//                 lastMessage: message,
//                 unreadCount: from === myUsername ? 0 : c.unreadCount + 1,
//               }
//             : c
//         );
//       } else {
//         updated = [{ user: otherUser, lastMessage: message, unreadCount: 1 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatlistUpdated(true); // ✅ Flag for refresh on screen focus
//   }, [myUsername]);

//   // ✅ Attach listener
//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   // ✅ Send helper
//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     // Local add
//     setMessages(prev => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Update chat list
//     setChatList(prev => {
//       let updated;
//       const exists = prev.some(c => c.user === to);
//       if (exists) {
//         updated = prev.map(c =>
//           c.user === to
//             ? { ...c, lastMessage: text, unreadCount: 0 }
//             : c
//         );
//       } else {
//         updated = [{ user: to, lastMessage: text, unreadCount: 0 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     // Send to server
//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//       chatlistUpdated,
//       setChatlistUpdated
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };



















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(async (msg) => {
//     const { from, to, message } = msg;
//     if (from === myUsername) return;

//     const otherUser = from;

//     setMessages(prev => {
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === otherUser);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: (updated[index].unreadCount || 0) + 1,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatlistUpdated(true);
//   }, [myUsername]);

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages(prev => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList(prev => {
//       const index = prev.findIndex(c => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       sendMessage,
//       chatlistUpdated,
//       setChatlistUpdated
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };




















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       const otherUser = from;

//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   // ✅ Clear context data when logout
//   const clearAll = () => {
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll, // ✅ export karo logout ke liye
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };





















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       const otherUser = from;

//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleMessage);
//     return () => socket.off('privateMessage', handleMessage);
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = () => {
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };
















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [myUsername, setMyUsername] = useState('');
//   const [chatlistUpdated, setChatlistUpdated] = useState(false);

//   // ✅ NEW: Typing state
//   const [typingUsers, setTypingUser] = useState(null);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const savedName = await AsyncStorage.getItem('username');
//       if (savedName) {
//         setMyUsername(savedName);
//         socket.emit('setUsername', savedName);

//         const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   const handleMessage = useCallback(
//     async (msg) => {
//       const { from, to, message } = msg;
//       if (from === myUsername) return;

//       const otherUser = from;

//       setMessages((prev) => {
//         const updated = [...prev, msg];
//         AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatList((prev) => {
//         const index = prev.findIndex((c) => c.adduser === otherUser);
//         let updated;
//         if (index !== -1) {
//           updated = [...prev];
//           updated[index] = {
//             ...updated[index],
//             lastMessage: message,
//             unreadCount: (updated[index].unreadCount || 0) + 1,
//           };
//           const [moved] = updated.splice(index, 1);
//           updated.unshift(moved);
//         } else {
//           updated = [
//             { adduser: otherUser, lastMessage: message, unreadCount: 1 },
//             ...prev,
//           ];
//         }
//         AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//         return updated;
//       });

//       setChatlistUpdated(true);
//     },
//     [myUsername]
//   );

//   useEffect(() => {
//     if (!myUsername) return;

//     socket.on('privateMessage', handleMessage);

//     // ✅ NEW: Listen for typing event
//     socket.on('typing', ({ from }) => {
//       if (from !== myUsername) {
//         setTypingUser(from);
//         setTimeout(() => setTypingUser(null), 3000);
//       }
//     });

//     return () => {
//       socket.off('privateMessage', handleMessage);
//       socket.off('typing');
//     };
//   }, [myUsername, handleMessage]);

//   const sendMessage = async (to, text) => {
//     const newMsg = {
//       from: myUsername,
//       to,
//       message: text,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => {
//       const updated = [...prev, newMsg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex((c) => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: text,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [
//           { adduser: to, lastMessage: text, unreadCount: 0 },
//           ...prev,
//         ];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     socket.emit('sendMessage', newMsg);
//   };

//   const clearAll = () => {
//     setMessages([]);
//     setChatList([]);
//     setMyUsername('');
//     setChatlistUpdated(false);
//     setTypingUser(null);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         socket,
//         myUsername,
//         messages,
//         chatList,
//         sendMessage,
//         chatlistUpdated,
//         setChatlistUpdated,
//         clearAll,
//         typingUsers, // ✅ pass typingUser in context
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };


















// // ChatContext.js
// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);
//       }
//     };
//     init();

//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });


//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers((prev) => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });

//     socket.on('privateMessage', (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     });

//     return () => {
//       socket.off('typing');
//       socket.off('userStatus');
//       socket.off('privateMessage');
//     };
//   }, []);

//   const sendMessage = (to, message) => {
//     const payload = {
//       from: myUsername,
//       to,
//       message,
//       timestamp: new Date().toISOString(),
//     };
//     socket.emit('sendMessage', payload);
//     setMessages(prev => [...prev, payload]);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       typingUser,
//       onlineUsers,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };












// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);

//         const savedList = await AsyncStorage.getItem(`chatlist_${name}`);
//         if (savedList) setChatList(JSON.parse(savedList));
//       }
//     };
//     init();

//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });

//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers((prev) => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });

// socket.on('privateMessage', (msg) => {
//   // 👇 Self message को skip करो
//   if (msg.from === myUsername) return;

//   setMessages((prev) => [...prev, msg]);

//   const { from, to, message } = msg;
//   const otherUser = from === myUsername ? to : from;

//   setChatList((prev) => {
//     const index = prev.findIndex(c => c.adduser === otherUser);
//     let updated;
//     if (index !== -1) {
//       updated = [...prev];
//       updated[index] = {
//         ...updated[index],
//         lastMessage: message,
//         unreadCount: (updated[index].unreadCount || 0) + (from !== myUsername ? 1 : 0),
//       };
//       const [moved] = updated.splice(index, 1);
//       updated.unshift(moved);
//     } else {
//       updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from !== myUsername ? 1 : 0 }, ...prev];
//     }

//     AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//     return updated;
//   });
// });


//     return () => {
//       socket.off('typing');
//       socket.off('userStatus');
//       socket.off('privateMessage');
//     };
//   }, [myUsername]);

//   const sendMessage = (to, message) => {
//     const payload = {
//       from: myUsername,
//       to,
//       message,
//       timestamp: new Date().toISOString(),
//     };
//     socket.emit('sendMessage', payload);
//     setMessages(prev => [...prev, payload]);

//     setChatList((prev) => {
//       const index = prev.findIndex(c => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [{ adduser: to, lastMessage: message, unreadCount: 0 }, ...prev];
//       }

//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       typingUser,
//       onlineUsers,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };


















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);

//         const savedList = await AsyncStorage.getItem(`chatlist_${name}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${name}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   // ✅ typing listener
//   useEffect(() => {
//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });

//     return () => {
//       socket.off('typing');
//     };
//   }, []);

//   // ✅ userStatus listener
//   useEffect(() => {
//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers((prev) => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });

//     return () => {
//       socket.off('userStatus');
//     };
//   }, []);

//   // ✅ main privateMessage handler
//   const handleIncomingMessage = useCallback((msg) => {
//     if (!myUsername) return;

//     // ✅ Sender self check - agar main khud hoon toh skip karo
//     if (msg.from === myUsername) return;

//     setMessages((prev) => {
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     setChatList((prev) => {
//       const index = prev.findIndex(c => c.adduser === otherUser);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: (updated[index].unreadCount || 0) + 1,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: 1 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   }, [myUsername]);

//   useEffect(() => {
//     if (!myUsername) return;

//     socket.on('privateMessage', handleIncomingMessage);

//     return () => socket.off('privateMessage', handleIncomingMessage);
//   }, [myUsername, handleIncomingMessage]);

//   // ✅ sendMessage
//   const sendMessage = async (to, message) => {
//     const payload = {
//       from: myUsername,
//       to,
//       message,
//       timestamp: new Date().toISOString(),
//     };

//     socket.emit('sendMessage', payload);

//     // ✅ Local messages update
//     setMessages((prev) => {
//       const updated = [...prev, payload];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     setChatList((prev) => {
//       const index = prev.findIndex(c => c.adduser === to);
//       let updated;
//       if (index !== -1) {
//         updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           lastMessage: message,
//           unreadCount: 0,
//         };
//         const [moved] = updated.splice(index, 1);
//         updated.unshift(moved);
//       } else {
//         updated = [{ adduser: to, lastMessage: message, unreadCount: 0 }, ...prev];
//       }

//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       typingUser,
//       onlineUsers,
//       sendMessage,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };


















// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);

//   const uuidv4 = () => {
//   return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
//     const r = Math.random() * 16 | 0;
//     const v = c === 'x' ? r : (r & 0x3 | 0x8);
//     return v.toString(16);
//   });
// };
// // ChatProvider ke andar:
// const markChatAsRead = async (otherUser) => {
//   setChatList((prev) => {
//     const updated = prev.map(item =>
//       item.adduser === otherUser
//         ? { ...item, unreadCount: 0 }
//         : item
//     );
//     AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//     return updated;
//   });
// };

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) {
//         setMyUsername(name);
//         socket.emit('setUsername', name);

//         const savedList = await AsyncStorage.getItem(`chatlist_${name}`);
//         if (savedList) setChatList(JSON.parse(savedList));

//         const savedMsgs = await AsyncStorage.getItem(`messages_${name}`);
//         if (savedMsgs) setMessages(JSON.parse(savedMsgs));
//       }
//     };
//     init();
//   }, []);

//   useEffect(() => {
//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });
//     return () => socket.off('typing');
//   }, []);

//   useEffect(() => {
//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers((prev) => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });
//     return () => socket.off('userStatus');
//   }, []);

//   const handleIncomingMessage = useCallback((msg) => {
//     if (!msg.id) return;

//     setMessages(prev => {
//       const exists = prev.some(m => m.id === msg.id);
//       if (exists) return prev;
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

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
//         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   }, [myUsername]);

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleIncomingMessage);
//     return () => socket.off('privateMessage', handleIncomingMessage);
//   }, [myUsername, handleIncomingMessage]);

//   // ✅ Seen status update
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

//   const sendMessage = async (to, message) => {
//     const payload = {
//       id: uuidv4(),
//       from: myUsername,
//       to,
//       message,
//       timestamp: new Date().toISOString(),
//       seen: false,
//     };
//     socket.emit('sendMessage', payload);
//     // Do NOT add local message — will come back via privateMessage
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       typingUser,
//       onlineUsers,
//       sendMessage,
//       markChatAsRead,
//       setMyUsername,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };






















import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from './socket'; // ✅ अपना socket connection file

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [myUsername, setMyUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [chatList, setChatList] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
 
  const uuidv4 = () =>
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });

  // ✅ INIT once
  useEffect(() => {
    const init = async () => {
      if (!socket.connected) socket.connect();
      const name = await AsyncStorage.getItem('username');
      if (name) setMyUsername(name);
    };
    init();
  }, []);

  // ✅ Every time username changes: emit and load
  useEffect(() => {
    if (!myUsername) return;

    if (!socket.connected) socket.connect();
    socket.emit('setUsername', myUsername);

    const loadData = async () => {
      const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
      if (savedList) setChatList(JSON.parse(savedList));

      const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
      if (savedMsgs) setMessages(JSON.parse(savedMsgs));
    };
    loadData();
  }, [myUsername]);



  useEffect(() => {
    socket.on('typing', ({ from }) => {
      setTypingUser(from);
      setTimeout(() => setTypingUser(null), 2000);
    });
    return () => socket.off('typing');
  }, []);

  useEffect(() => {
    socket.on('userStatus', ({ username, online }) => {
      setOnlineUsers(prev => {
        const filtered = prev.filter(u => u !== username);
        return online ? [...filtered, username] : filtered;
      });
    });
    return () => socket.off('userStatus');
  }, []);

  const handleIncomingMessage = useCallback((msg) => {

    console.log('hii',msg)
    if (!msg.id) return;

    setMessages(prev => {
      const exists = prev.some(m => m.id === msg.id);
      if (exists) return prev;
      const updated = [...prev, msg];
      AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
      return updated;
    });

    const { from, to, message } = msg;
    const otherUser = from === myUsername ? to : from;

    setChatList(prev => {
      const index = prev.findIndex(c => c.adduser === otherUser);
      let updated;
      if (index !== -1) {
        updated = [...prev];
        updated[index] = {
          ...updated[index],
          lastMessage: message,
          unreadCount: from === myUsername ? 0 : (updated[index].unreadCount || 0) + 1,
        };
        const [moved] = updated.splice(index, 1);
        updated.unshift(moved);
      } else {
        updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
      }
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  }, [myUsername]);

  useEffect(() => {
    if (!myUsername) return;
    socket.on('privateMessage', handleIncomingMessage);
    return () => socket.off('privateMessage', handleIncomingMessage);
  }, [myUsername, handleIncomingMessage]);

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

  const sendMessage = (to, message) => {
    const payload = {
      id: uuidv4(),
      from: myUsername,
      to,
      message,
      timestamp: new Date().toISOString(),
      seen: false,
    };
    socket.emit('sendMessage', payload);
  };

  const markChatAsRead = async (otherUser) => {
    setChatList(prev => {
      const updated = prev.map(item =>
        item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
      );
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });
  };

  const clearAll = () => {
    setMyUsername('');
    setMessages([]);
    setChatList([]);
    setTypingUser(null);
    setOnlineUsers([]);
  };

  return (
    <ChatContext.Provider value={{
      socket,
      myUsername,
      messages,
      chatList,
      typingUser,
      onlineUsers,
      sendMessage,
      markChatAsRead,
      setMyUsername,
      clearAll,
    }}>
      {children}
    </ChatContext.Provider>
  );
};































// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from './socket';

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [myUsername, setMyUsername] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [chatList, setChatList] = useState([]);
//   const [typingUser, setTypingUser] = useState(null);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [deletedUsers, setDeletedUsers] = useState([]);

//   const uuidv4 = () =>
//     'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
//       const r = Math.random() * 16 | 0;
//       const v = c === 'x' ? r : (r & 0x3 | 0x8);
//       return v.toString(16);
//     });

//   useEffect(() => {
//     const init = async () => {
//       if (!socket.connected) socket.connect();
//       const name = await AsyncStorage.getItem('username');
//       if (name) setMyUsername(name);
//     };
//     init();
//   }, []);

//   useEffect(() => {
//     if (!myUsername) return;

//     if (!socket.connected) socket.connect();
//     socket.emit('setUsername', myUsername);

//     const loadData = async () => {
//       const savedList = await AsyncStorage.getItem(`chatlist_${myUsername}`);
//       if (savedList) setChatList(JSON.parse(savedList));

//       const savedMsgs = await AsyncStorage.getItem(`messages_${myUsername}`);
//       if (savedMsgs) setMessages(JSON.parse(savedMsgs));

//       const savedDeleted = await AsyncStorage.getItem(`deleted_${myUsername}`);
//       if (savedDeleted) setDeletedUsers(JSON.parse(savedDeleted));
//     };
//     loadData();
//   }, [myUsername]);

//   useEffect(() => {
//     socket.on('typing', ({ from }) => {
//       setTypingUser(from);
//       setTimeout(() => setTypingUser(null), 2000);
//     });
//     return () => socket.off('typing');
//   }, []);

//   useEffect(() => {
//     socket.on('userStatus', ({ username, online }) => {
//       setOnlineUsers(prev => {
//         const filtered = prev.filter(u => u !== username);
//         return online ? [...filtered, username] : filtered;
//       });
//     });
//     return () => socket.off('userStatus');
//   }, []);

//   const handleIncomingMessage = useCallback((msg) => {
//     if (!msg.id) return;

//     const { from, to, message } = msg;
//     const otherUser = from === myUsername ? to : from;

//     if (deletedUsers.includes(otherUser)) {
//       console.log(`Skipping msg from deleted user: ${otherUser}`);
//       return;
//     }

//     setMessages(prev => {
//       const exists = prev.some(m => m.id === msg.id);
//       if (exists) return prev;
//       const updated = [...prev, msg];
//       AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });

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
//         updated = [{ adduser: otherUser, lastMessage: message, unreadCount: from === myUsername ? 0 : 1 }, ...prev];
//       }
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   }, [myUsername, deletedUsers]);

//   useEffect(() => {
//     if (!myUsername) return;
//     socket.on('privateMessage', handleIncomingMessage);
//     return () => socket.off('privateMessage', handleIncomingMessage);
//   }, [myUsername, handleIncomingMessage]);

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

//   const markChatAsRead = async (otherUser) => {
//     setChatList(prev => {
//       const updated = prev.map(item =>
//         item.adduser === otherUser ? { ...item, unreadCount: 0 } : item
//       );
//       AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const addToDeletedUsers = async (user) => {
//     setDeletedUsers(prev => {
//       const updated = [...prev, user];
//       AsyncStorage.setItem(`deleted_${myUsername}`, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const clearAll = () => {
//     setMyUsername('');
//     setMessages([]);
//     setChatList([]);
//     setTypingUser(null);
//     setOnlineUsers([]);
//     setDeletedUsers([]);
//   };

//   return (
//     <ChatContext.Provider value={{
//       socket,
//       myUsername,
//       messages,
//       chatList,
//       typingUser,
//       onlineUsers,
//       deletedUsers,
//       sendMessage,
//       markChatAsRead,
//       addToDeletedUsers,
//       setMyUsername,
     
//       clearAll,
//     }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };
