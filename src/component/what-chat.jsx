import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
// import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const chats = [
  {
    id: '1',
    name: 'Mumy',
    message: 'app-release.apk',
    time: '22:31',
    unread: true,
    unreadCount: 3,
    image: 'https://placehold.co/100x100', // Replace with real avatar
  },
  // Add more mock chats
];

export default function ChatListScreen({allUsers}) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
    <View style={{display:'flex',flexDirection:"row", justifyContent:'space-between'}}>

    <Text style={{color:'white',marginRight:44}}>WhatsApp</Text>   <Text style={{color:'white',marginLeft:88}} >WhatsApp</Text>
    </View>
        <View style={styles.headerIcons}>
          {/* <Ionicons name="camera-outline" size={24} color="white" />
          <Ionicons name="search" size={24} color="white" style={styles.iconSpacing} />
          <MaterialIcons name="more-vert" size={24} color="white" /> */}
        </View>
      </View>

      {/* Chat List */}
      {/* <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatRow}>
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <View style={styles.chatFooter}>
                <Text style={styles.message}>{item.message}</Text>
                {item.unread && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unreadCount}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      /> */}

      <Text style={{color:'white'}}> hello
        {JSON.stringify(allUsers)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121B22', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  headerIcons: { flexDirection: 'row' },
  iconSpacing: { marginHorizontal: 12 },
  chatRow: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  chatContent: { flex: 1, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  chatFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  time: { color: '#aaa', fontSize: 12 },
  message: { color: '#aaa', marginTop: 4 },
  unreadBadge: { backgroundColor: '#25D366', borderRadius: 12, paddingHorizontal: 6, paddingVertical: 2 },
  unreadText: { color: 'white', fontSize: 12 },
});
