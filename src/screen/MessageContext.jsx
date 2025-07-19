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
