import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import axios from 'axios';

const ChatListScreen = () => {
  const [chats, setChats] = useState(['sahil']);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const response = await axios.get('https://your-backend-api.com/api/chats');
      setChats(response.data);
    } catch (error) {
      console.error('Error fetching chats:', error);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.chatItem}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.chatInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.lastMessage}</Text>
      </View>
      <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={chats}

    
       renderItem={({item})=>{
        <Text style={{color:'white'}}>{item}</Text>
       }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomColor: '#333',
    borderBottomWidth: 1,
  },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 10 },
  chatInfo: { flex: 1 },
  name: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  message: { color: '#aaa', fontSize: 14 },
  time: { color: '#666', fontSize: 12 },
});

export default ChatListScreen;
