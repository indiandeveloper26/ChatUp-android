import React, { createContext, useState, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from '../component/socket';

export const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
  const [chatList, setChatList] = useState([]);

  useEffect(() => {
    const connectSocket = async () => {
      const username = await AsyncStorage.getItem('username');
      if (!socket.connected) {
        socket.connect();
        socket.emit('setUsername', username);
      }

      socket.on('privateMessage', (msg) => {
        const time = new Date().toLocaleTimeString();

        console.log('mess',msg)

        setChatList((prevList) => {
          const index = prevList.findIndex((item) => item.from === msg.from);

          if (index !== -1) {
            const updated = [...prevList];
            updated[index] = { ...msg, time };
            return updated;
          } else {
            return [...prevList, { ...msg, time }];
          }
        });
      });
    };

    connectSocket();

    return () => {
      socket.off('privateMessage');
    };
  }, []);

  return (
    <MessageContext.Provider value={{ chatList, setChatList }}>
      {children}
    </MessageContext.Provider>
  );
};
