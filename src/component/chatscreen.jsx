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





















import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from './socket';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [chatList, setChatList] = useState([]);
  const [myUsername, setMyUsername] = useState('');
  const [chatlistUpdated, setChatlistUpdated] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (!socket.connected) socket.connect();
      const savedName = await AsyncStorage.getItem('username');
      if (savedName) {
        setMyUsername(savedName);
        socket.emit('setUsername', savedName);

        const savedList = await AsyncStorage.getItem(`chatlist_${savedName}`);
        if (savedList) setChatList(JSON.parse(savedList));

        const savedMsgs = await AsyncStorage.getItem(`messages_${savedName}`);
        if (savedMsgs) setMessages(JSON.parse(savedMsgs));
      }
    };
    init();
  }, []);

  const handleMessage = useCallback(
    async (msg) => {
      const { from, to, message } = msg;
      if (from === myUsername) return;

      const otherUser = from;

      setMessages((prev) => {
        const updated = [...prev, msg];
        AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
        return updated;
      });

      setChatList((prev) => {
        const index = prev.findIndex((c) => c.adduser === otherUser);
        let updated;
        if (index !== -1) {
          updated = [...prev];
          updated[index] = {
            ...updated[index],
            lastMessage: message,
            unreadCount: (updated[index].unreadCount || 0) + 1,
          };
          const [moved] = updated.splice(index, 1);
          updated.unshift(moved);
        } else {
          updated = [
            { adduser: otherUser, lastMessage: message, unreadCount: 1 },
            ...prev,
          ];
        }
        AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
        return updated;
      });

      setChatlistUpdated(true);
    },
    [myUsername]
  );

  useEffect(() => {
    if (!myUsername) return;
    socket.on('privateMessage', handleMessage);
    return () => socket.off('privateMessage', handleMessage);
  }, [myUsername, handleMessage]);

  const sendMessage = async (to, text) => {
    const newMsg = {
      from: myUsername,
      to,
      message: text,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => {
      const updated = [...prev, newMsg];
      AsyncStorage.setItem(`messages_${myUsername}`, JSON.stringify(updated));
      return updated;
    });

    setChatList((prev) => {
      const index = prev.findIndex((c) => c.adduser === to);
      let updated;
      if (index !== -1) {
        updated = [...prev];
        updated[index] = {
          ...updated[index],
          lastMessage: text,
          unreadCount: 0,
        };
        const [moved] = updated.splice(index, 1);
        updated.unshift(moved);
      } else {
        updated = [
          { adduser: to, lastMessage: text, unreadCount: 0 },
          ...prev,
        ];
      }
      AsyncStorage.setItem(`chatlist_${myUsername}`, JSON.stringify(updated));
      return updated;
    });

    socket.emit('sendMessage', newMsg);
  };

  const clearAll = () => {
    setMessages([]);
    setChatList([]);
    setMyUsername('');
    setChatlistUpdated(false);
  };

  return (
    <ChatContext.Provider
      value={{
        socket,
        myUsername,
        messages,
        chatList,
        sendMessage,
        chatlistUpdated,
        setChatlistUpdated,
        clearAll,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
