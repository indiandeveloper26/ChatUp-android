// import { View, Text, Alert } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import socket from '../component/socket';

// const Chatlisttwo = () => {
//   const [messaa, setMessaa] = useState([]);
//   const [currentUser, setCurrentUser] = useState('');

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const user = await AsyncStorage.getItem('username');
//         if (user) {
//           setCurrentUser(user);
//           Alert.alert('Logged in as:', user);
//           socket.emit('setUsername', user);
//         }
//       } catch (err) {
//         console.log('Error fetching username:', err);
//       }
//     };

//     fetchUser();

//     // Handle incoming private messages
//     const handlePrivateMessage = (data) => {
//       const sender = data.username;

//       // Avoid adding your own username
//       if (sender && sender !== currentUser) {
//         setMessaa((prev) => {
//           const alreadyExists = prev.includes(sender);
//           if (alreadyExists) return prev;
//           return [...prev, sender];
//         });
//       }
//     };

//     socket.on('privateMessage', handlePrivateMessage);

//     return () => {
//       socket.off('privateMessage', handlePrivateMessage);
//     };
//   }, [currentUser]);

//   return (
//     <View>
//       <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Chat List</Text>
//       {messaa.length > 0 ? (
//         messaa.map((item, index) => (
//           <Text key={index} style={{ fontSize: 16, marginVertical: 4 }}>
//             {item}
//           </Text>
//         ))
//       ) : (
//         <Text>No messages yet.</Text>
//       )}
//     </View>
//   );
// };

// export default Chatlisttwo;
import { View, Text, Alert, TouchableOpacity, StyleSheet, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socket from '../component/socket';

const Chatlisttwo = () => {
  const [messaa, setMessaa] = useState([]);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await AsyncStorage.getItem('username');
        if (user) {
          setCurrentUser(user);
          Alert.alert('Logged in as:', user);
          socket.emit('setUsername', user);
        }
      } catch (err) {
        console.log('Error fetching username:', err);
      }
    };

    fetchUser();

    // Handle incoming private messages
    const handlePrivateMessage = (data) => {
      const sender = data.username;

      // Avoid adding your own username
      if (sender && sender !== currentUser) {
        setMessaa((prev) => {
          const alreadyExists = prev.some((item) => item.username === sender);
          if (alreadyExists) return prev;
          return [...prev, { username: sender, lastMessage: data.message }];
        });
      }
    };

    socket.on('privateMessage', handlePrivateMessage);

    return () => {
      socket.off('privateMessage', handlePrivateMessage);
    };
  }, [currentUser]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat List</Text>
      {messaa.length > 0 ? (
        messaa.map((item, index) => (
          <TouchableOpacity key={index} style={styles.chatItem}>
            <Image
              source={{ uri: 'https://placekitten.com/50/50' }} // Placeholder image for avatar
              style={styles.avatar}
            />
            <View style={styles.chatContent}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.lastMessage}>{item.lastMessage}</Text>
            </View>
          </TouchableOpacity>
        ))
      ) : (
        <Text>No messages yet.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  chatContent: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default Chatlisttwo;
