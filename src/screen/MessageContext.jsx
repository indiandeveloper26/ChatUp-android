// import React, { createContext, useState, useEffect } from 'react';

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';

// export const MessageContext = createContext();

// export const MessageProvider = ({ children }) => {
//   const [chatList, setChatList] = useState([]);

//   useEffect(() => {
//     const connectSocket = async () => {
//       const username = await AsyncStorage.getItem('username');
//       if (!socket.connected) {
//         socket.connect();
//         socket.emit('setUsername', username);
//       }

//       // socket.on('privateMessage', (msg) => {
//       //   const time = new Date().toLocaleTimeString();

//       //   console.log('mess',msg)

//       //   setChatList((prevList) => {
//       //     const index = prevList.findIndex((item) => item.from === msg.from);

//       //     if (index !== -1) {
//       //       const updated = [...prevList];
//       //       updated[index] = { ...msg, time };
//       //       return updated;
//       //     } else {
//       //       return [...prevList, { ...msg, time }];
//       //     }
//       //   });
//       // });
//     };

//     connectSocket();

//     return () => {
//       socket.off('privateMessage');
//     };
//   }, []);

//   return (
//     <MessageContext.Provider value={{ chatList, setChatList }}>
//       {children}
//     </MessageContext.Provider>
//   );
// };

























// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';

// export const MessageContext = createContext();

// export const MessageProvider = ({ children }) => {
//   const [chatList, setChatList] = useState([]);

//   useEffect(() => {
//     const connectSocket = async () => {
//       const username = await AsyncStorage.getItem('username');

//       if (!socket.connected) {
//         socket.connect();
//       }

//       socket.emit('setUsername', username);

//       socket.on('privateMessage', (msg) => {
//         console.log('📬 New Message:', msg);

//         const { from, to, message } = msg;
//         const self = username;
//         const isSelfSent = from === self;
//         const otherUser = isSelfSent ? to : from;

//         setChatList((prev) => {
//           const exists = prev.some((u) => u.adduser === otherUser);

//           if (exists) {
//             const updated = prev.map((u) =>
//               u.adduser === otherUser
//                 ? {
//                     ...u,
//                     lastMessage: message,
//                     unreadCount: isSelfSent ? 0 : (u.unreadCount || 0) + 1,
//                   }
//                 : u
//             );

//             // move to top
//             const movedToTop = [
//               updated.find((u) => u.adduser === otherUser),
//               ...updated.filter((u) => u.adduser !== otherUser),
//             ];
//             return movedToTop;
//           } else {
//             const newUser = {
//               adduser: otherUser,
//               avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
//               lastMessage: message,
//               unreadCount: isSelfSent ? 0 : 1,
//             };
//             return [newUser, ...prev];
//           }
//         });
//       });
//     };

//     connectSocket();

//     return () => {
//       socket.off('privateMessage');
//     };
//   }, []);

//   return (
//     <MessageContext.Provider value={{ chatList, setChatList }}>
//       {children}
//     </MessageContext.Provider>
//   );
// };


// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';

// export const MessageContext = createContext();

// export const MessageProvider = ({ children }) => {
//   const [chatList, setChatList] = useState([]);

//   useEffect(() => {
//     let mounted = true;

//     const connectSocket = async () => {
//       const username = await AsyncStorage.getItem('username');
//       if (!username) {
//         console.warn('❗ Username not found in storage');
//         return;
//       }

//       if (!socket.connected) {
//         socket.connect();
//         console.log('✅ Socket connected from context');
//       }

//       socket.emit('setUsername', username);
//       console.log('✅ Username emitted:', username);

//       const handleMessage = (msg) => {
//         console.log('📬 New Socket Message:', msg);
//         const { from, to, message } = msg;
//         const self = username;
//         const isSelfSent = from === self;
//         const otherUser = isSelfSent ? to : from;

//         if (!mounted) return;

//         setChatList((prev) => {
//           const exists = prev.some((u) => u.adduser === otherUser);
//           if (exists) {
//             const updated = prev.map((u) =>
//               u.adduser === otherUser
//                 ? {
//                     ...u,
//                     lastMessage: message,
//                     unreadCount: isSelfSent ? 0 : (u.unreadCount || 0) + 1,
//                   }
//                 : u
//             );
//             const movedToTop = [
//               updated.find((u) => u.adduser === otherUser),
//               ...updated.filter((u) => u.adduser !== otherUser),
//             ];
//             return movedToTop;
//           } else {
//             const newUser = {
//               adduser: otherUser,
//               avatar: `https://ui-avatars.com/api/?name=${otherUser}`,
//               lastMessage: message,
//               unreadCount: isSelfSent ? 0 : 1,
//             };
//             return [newUser, ...prev];
//           }
//         });
//       };

//       socket.on('privateMessage', handleMessage);

//       return () => {
//         mounted = false;
//         socket.off('privateMessage', handleMessage);
//         console.log('🚫 Socket off: privateMessage');
//       };
//     };

//     const cleanup = connectSocket();
//     return () => {
//       mounted = false;
//       if (cleanup) cleanup();
//     };
//   }, []);

//   return (
//     <MessageContext.Provider value={{ chatList, setChatList }}>
//       {children}
//     </MessageContext.Provider>
//   );
// };













// import React, { createContext, useState, useEffect, useCallback } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';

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
