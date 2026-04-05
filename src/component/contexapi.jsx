




import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import socket from './socket'; // Socket.IO client instance
import api from './basaxiosapi';



export const ChatContext = createContext();

export const ChatProvider = ({ children, }) => {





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
  const [cureentscren, setscrenname] = useState([]);
  const [calltype, setcalltype] = useState(null)
  const [userdata, setuserdata] = useState()
  const [setcurrenuser, setsetcurrenuser] = useState(null)
  const [acceptedCall, setAcceptedCall] = useState(false);
  const [incomingUser, setIncomingUser] = useState('');
  const [roomid, setroomid] = useState(null)
  const [groupMessages, setGroupMessages] = useState({}); // groupId: [messages]
  // ChatContext.js
  // null ya username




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
        const user = res.data.data;
        console.log('User premium status:', res.data.data);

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
  }, [myUsername]);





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
    const handleIncomingCall = ({ from, callType, roomId }) => {
      console.log('incomig call', callType, roomId, from)
      setIncomingUser(from);
      setcalltype(callType)
      setIncomingCall(true);
      setroomid(roomId)
    };


    const handleCallAccepted = ({ from }) => {
      console.log('call acpete kiya ', from)


      setsetcurrenuser(from)
    }


    const handleCallRejected = ({ by }) => {
      setIncomingCall(false)
      console.log('call end kiya isne', by);

    }
    socket.on('incoming-call', handleIncomingCall);
    socket.on('call-accepted', handleCallAccepted);
    socket.on('end-call', handleCallRejected);

    return () => {
      socket.off('incoming-call', handleIncomingCall);
      socket.off('call-accepted', handleCallAccepted);
      socket.off('end-call', handleCallRejected);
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
    setuserdata("")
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
      setroomid,
      setcurrenuser,
      setsetcurrenuser,

      roomid,
      incomingUser,
      incomingCall,
      acceptedCall,
      premiumExpiry,
      calltype,
      groupMessages,
      cureentscren, setscrenname,
      joinGroup,
      sendGroupMessage,
      login,
      setlogin,
      userdata,
      leaveGroup,


    }}>
      {children}
    </ChatContext.Provider>
  );
};
