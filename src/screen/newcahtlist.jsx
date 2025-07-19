



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';
import socket from '../component/socket';

const Chatlistnew = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const navigation = useNavigation();
  const route = useRoute();

  // ✅ Logout
  const logout = async () => {
    await AsyncStorage.removeItem('tokenn');
    navigation.navigate('loging');
  };

  // ✅ Fetch user list + connect socket + get pending messages
  useEffect(() => {
    const init = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem('username');
        if (!storedUsername) {
          Alert.alert('Error', 'Username not found');
          return;
        }
        const lower = storedUsername.toLowerCase();
        setUsername(lower);

        if (!socket.connected) socket.connect();

        socket.emit('setUsername', lower);

        const res = await axios.post('http://10.77.54.92:4000/alluser', {
          username: lower,
        });

        const list = res?.data?.datatt?.addusername || [];
        const initList = list.map((u) => ({
          ...u,
          lastMessage: '',
          unreadCount: 0,
        }));
        setUsers(initList);
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'Unable to fetch users');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // ✅ Incoming message handler
  useEffect(() => {
    if (!username) return;

    const handler = (msg) => {
      const { from, to, message } = msg;

      const isSelf = from === username;

      const otherUser = isSelf ? to : from;

      setUsers((prev) => {
        const exists = prev.some((u) => u.adduser === otherUser);
        if (exists) {
          const updated = prev.map((u) =>
            u.adduser === otherUser
              ? {
                  ...u,
                  lastMessage: message,
                  unreadCount: isSelf ? 0 : (u.unreadCount || 0) + 1,
                }
              : u
          );
          const movedToTop = [
            updated.find((u) => u.adduser === otherUser),
            ...updated.filter((u) => u.adduser !== otherUser),
          ];
          return movedToTop;
        } else {
          const newUser = {
            adduser: otherUser,
            avatar: `https://ui-avatars.com/api/?name=${otherUser}&background=075E54&color=fff`,
            lastMessage: message,
            unreadCount: isSelf ? 0 : 1,
          };
          return [newUser, ...prev];
        }
      });
    };

    socket.on('privateMessage', handler);
    return () => socket.off('privateMessage', handler);
  }, [username]);

  // ✅ Coming back from ChatRoom => reset unread
  useEffect(() => {
    if (route.params?.lastMessage && route.params?.item) {
      const { item, lastMessage } = route.params;
      setUsers((prev) =>
        prev.map((u) =>
          u.adduser === item
            ? { ...u, lastMessage, unreadCount: 0 }
            : u
        )
      );
    }
  }, [route.params?.lastMessage]);

  // ✅ Open chat
  const openUser = async (item) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.adduser === item.adduser ? { ...u, unreadCount: 0 } : u
      )
    );

    navigation.navigate('chatroom', {
      item: item.adduser,
      lastMessage: item.lastMessage,
    });

    await axios.post('http://10.77.54.92:4000/adduser', {
      username,
      adduser: item.adduser,
    });

  };

  // ✅ Delete user
  const deleteUser = async (user) => {
    const { _id, adduser } = user;

    setUsers((prev) => prev.filter((u) => u.adduser !== adduser));

    await AsyncStorage.removeItem(`messages_${adduser}`);

    await axios.delete(`http://10.77.54.92:4000/delete/${_id}`);
  };

  // ✅ Render item
  const renderItem = ({ item }) => (
    <View style={styles.chatItem}>
      <TouchableOpacity
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        onPress={() => openUser(item)}
      >
        <Image
          source={{
            uri: item.avatar
              ? item.avatar
              : `https://ui-avatars.com/api/?name=${item.adduser}&background=075E54&color=fff`,
          }}
          style={styles.avatar}
        />
        <View style={styles.chatInfo}>
          <Text style={styles.name}>{item.adduser}</Text>
          {item.lastMessage ? (
            <Text style={styles.lastMessage} numberOfLines={1}>
              {item.lastMessage}
            </Text>
          ) : null}
        </View>
        {item.unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unreadCount}</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => deleteUser(item)}>
        <Icon name="delete" size={22} color="#ff3b30" />
      </TouchableOpacity>

      <Icon name="right" size={20} color="#888" style={{ marginLeft: 6 }} />
    </View>
  );

  if (loading)
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#075E54" />
      </View>
    );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addUserBtn}
        onPress={() =>navigation.navigate("search")}
      >
        <Text style={styles.addUserText}>Add User</Text>
        <Text style={{ color: 'white' }}>{username}</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={{ color: 'white', marginLeft: 12 }}>Logout</Text>
        </TouchableOpacity>
        <Icon name="adduser" size={22} color="white" />
      </TouchableOpacity>

      <FlatList
        data={users}
        keyExtractor={(item, i) => i.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users found</Text>
        }
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default Chatlistnew;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafd', paddingTop: 12 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ddd',
    marginRight: 12,
    borderWidth: 1.2,
    borderColor: '#075E54',
  },
  chatInfo: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: '#333' },
  lastMessage: { fontSize: 13, color: '#666', marginTop: 2 },
  badge: {
    backgroundColor: '#075E54',
    borderRadius: 12,
    minWidth: 24,
    paddingHorizontal: 6,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#888',
  },
  addUserBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#28a745',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginBottom: 16,
    elevation: 3,
    gap: 10,
  },
  addUserText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
