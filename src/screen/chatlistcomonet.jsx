import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';

const demoChats = [
  {
    id: '1',
    name: 'Rahul',
    lastMessage: 'Kya haal hai?',
    time: '10:30 AM',
    avatar: 'https://via.placeholder.com/50',
  },
  {
    id: '2',
    name: 'Priya',
    lastMessage: 'Kal milte hain!',
    time: '9:15 AM',
    avatar: 'https://via.placeholder.com/50',
  },
  {
    id: '3',
    name: 'Amit',
    lastMessage: 'Meeting kab hai?',
    time: 'Yesterday',
    avatar: 'https://via.placeholder.com/50',
  },
];

const Chatlistchild = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => {
        // Navigate to chat screen if needed
        // navigation.navigate('ChatScreen', { user: item });
        console.log('Pressed:', item.name);
      }}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.chatDetails}>
        <View style={styles.chatHeader}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text style={styles.lastMessage}>{item.lastMessage}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={demoChats}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

export default Chatlistchild;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chatItem: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  chatDetails: {
    flex: 1,
    marginLeft: 12,
    borderBottomColor: '#eee',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  time: {
    fontSize: 12,
    color: 'gray',
  },
  lastMessage: {
    color: 'gray',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#f2f2f2',
    marginLeft: 70,
  },
});
