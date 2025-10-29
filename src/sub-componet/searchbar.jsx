



// // // // // import React, { useState } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   TextInput,
// // // // //   StyleSheet,
// // // // //   Text,
// // // // //   ActivityIndicator,
// // // // //   FlatList,
// // // // //   TouchableOpacity,
// // // // //   Alert,
// // // // // } from 'react-native';
// // // // // import Icon from 'react-native-vector-icons/FontAwesome5';
// // // // // import api from '../component/basaxiosapi';
// // // // // import { useNavigation } from '@react-navigation/native';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // // // const SearchBar = () => {
// // // // //   const [searchTerm, setSearchTerm] = useState('');
// // // // //   const [data, setData] = useState([]);
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   let navigation = useNavigation();

// // // // //   const searchBar = async (text) => {
// // // // //     setSearchTerm(text);

// // // // //     if (!text.trim()) {
// // // // //       setData([]);
// // // // //       return;
// // // // //     }

// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const response = await api.post("/search", { username: text });
// // // // //       console.log('API response:', response.data);
// // // // //       setData((pres)=>[...pres,response.data]); // Directly setting the data array
// // // // //     } catch (error) {
// // // // //       console.log('Error:', error);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const saveToLocalStorage = async (item) => {
// // // // //     try {
// // // // //       // Retrieve current chat list from AsyncStorage
// // // // //       const existingData = await AsyncStorage.getItem('chatList');
// // // // //       const chatList = existingData ? JSON.parse(existingData) : [];

// // // // //       // Add new item to the chat list
// // // // //       chatList.push(item);

// // // // //       // Save updated chat list to AsyncStorage
// // // // //       await AsyncStorage.setItem('chatList', JSON.stringify(chatList));

// // // // //       // Optionally navigate to the ChatList screen or show a success message
// // // // //       Alert.alert('Item saved!', `${item.username || item.name} has been added to your chat list.`);
// // // // //       navigation.navigate('chatroom',{item:item.username});  // Or change to another screen as needed
// // // // //     } catch (error) {
// // // // //       console.log('Error saving to AsyncStorage:', error);
// // // // //     }
// // // // //   };

// // // // //   const renderItem = ({ item }) => (
// // // // //     <TouchableOpacity
// // // // //       style={styles.resultItem}
// // // // //       onPress={() => saveToLocalStorage(item)} // Pass the item to the save function
// // // // //     >
// // // // //       <Text style={styles.resultText}>
// // // // //         {item.username} {/* Make sure you access the correct field */}
// // // // //       </Text>
// // // // //     </TouchableOpacity>
// // // // //   );

// // // // //   return (
// // // // //     <View style={{ padding: 20 }}>
// // // // //       <View style={styles.container}>
// // // // //         <Icon name="search" size={20} color="#aaa" style={styles.icon} />
// // // // //         <TextInput
// // // // //           style={styles.input}
// // // // //           placeholder="Search..."
// // // // //           value={searchTerm}
// // // // //           onChangeText={searchBar}
// // // // //           placeholderTextColor="#888"
// // // // //           returnKeyType="search"
// // // // //         />
// // // // //       </View>

// // // // //       {loading ? (
// // // // //         <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />
// // // // //       ) : (
// // // // //         data.length > 0 ? (
// // // // //           <FlatList
// // // // //             data={data}
// // // // //             renderItem={renderItem}
// // // // //             keyExtractor={(item, index) => index.toString()} // Use unique keys (you can replace this with a unique field from `item`)
// // // // //           />
// // // // //         ) : (
// // // // //           <Text style={styles.emptyMessage}>No results found.</Text>
// // // // //         )
// // // // //       )}
// // // // //     </View>
// // // // //   );
// // // // // };

// // // // // const styles = StyleSheet.create({
// // // // //   container: {
// // // // //     flexDirection: 'row',
// // // // //     backgroundColor: '#f1f1f1',
// // // // //     borderRadius: 12,
// // // // //     paddingHorizontal: 10,
// // // // //     paddingVertical: 8,
// // // // //     alignItems: 'center',
// // // // //   },
// // // // //   icon: {
// // // // //     marginRight: 8,
// // // // //   },
// // // // //   input: {
// // // // //     flex: 1,
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   resultItem: {
// // // // //     padding: 12,
// // // // //     backgroundColor: '#f9f9f9',
// // // // //     borderBottomWidth: 1,
// // // // //     borderBottomColor: '#ddd',
// // // // //     borderRadius: 8,
// // // // //     marginBottom: 10,
// // // // //     elevation: 3,
// // // // //     shadowColor: '#000',
// // // // //     shadowOpacity: 0.1,
// // // // //     shadowRadius: 3,
// // // // //     shadowOffset: { width: 0, height: 2 },
// // // // //   },
// // // // //   resultText: {
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   emptyMessage: {
// // // // //     textAlign: 'center',
// // // // //     fontSize: 16,
// // // // //     color: '#888',
// // // // //     marginTop: 20,
// // // // //   },
// // // // // });

// // // // // export default SearchBar;




















// // // // // import React, { useEffect, useState } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   TextInput,
// // // // //   StyleSheet,
// // // // //   Text,
// // // // //   ActivityIndicator,
// // // // //   FlatList,
// // // // //   TouchableOpacity,
// // // // //   Alert,
// // // // // } from 'react-native';
// // // // // import Icon from 'react-native-vector-icons/FontAwesome5';
// // // // // import api from '../component/basaxiosapi';
// // // // // import { useNavigation } from '@react-navigation/native';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import axios from 'axios';

// // // // // const SearchBar = () => {
// // // // //   const [searchTerm, setSearchTerm] = useState('');
// // // // //   const [data, setData] = useState([]);
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [username, setusername] = useState()
// // // // //   const [localuser, setlocaluser] = useState()
// // // // //   let navigation = useNavigation();


// // // // //   useEffect(() => {
// // // // //    let getuser= async()=>{
// // // // //     let username= await AsyncStorage.getItem("username")
// // // // //     // Alert.alert("usernmae",username)

// // // // //     let usernma= username.toLocaleLowerCase()
// // // // //     setusername(usernma)
// // // // //    }

// // // // //    getuser()
// // // // //   }, [])


// // // // //   const searchBar = async (text) => {

// // // // //     console.log('seraching')
// // // // //     setSearchTerm(text);

// // // // //     if (!text.trim()) {
// // // // //       setData([]); // Clear data when search bar is empty
// // // // //       return;
// // // // //     }

// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const response = await api.post("http://10.68.142.92:4000/search", { username: text });
// // // // //       console.log('API response:', response.data);

// // // // //       setlocaluser(response.data.username)

// // // // //       // Update data to add new results while preserving old ones
// // // // //       setData((prevData) => {
// // // // //         // Check if the result already exists to avoid duplicates
// // // // //         if (!prevData.some(item => item.username === response.data.username)) {
// // // // //           return [...prevData, response.data];
// // // // //         }
// // // // //         return prevData;
// // // // //       });
// // // // //     } catch (error) {
// // // // //       console.log('Error:', error);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   // const saveToLocalStorage = async (item) => {
// // // // //   //   try {
// // // // //   //     // Retrieve current chat list from AsyncStorage
// // // // //   //     const existingData = await AsyncStorage.getItem('chatList');
// // // // //   //     const chatList = existingData ? JSON.parse(existingData) : [];

// // // // //   //     // Check if the item is already in the chat list
// // // // //   //     if (!chatList.some((chatItem) => chatItem.username === item.username)) {
// // // // //   //       chatList.push(item); // Add item if not already present
// // // // //   //       await AsyncStorage.setItem('chatList', JSON.stringify(chatList));
// // // // //   //       Alert.alert('Item saved!', `${item.username} has been added to your chat list.`);
// // // // //   //       navigation.navigate('chatroom', { item: item.username }); // Navigate to chat room screen
// // // // //   //     } else {
// // // // //   //       Alert.alert('Already exists', `${item.username} is already in your chat list.`);
// // // // //   //     }
// // // // //   //   } catch (error) {
// // // // //   //     console.log('Error saving to AsyncStorage:', error);
// // // // //   //   }
// // // // //   // };




// // // // // // jab user kisi pe click kare (add user ya chatlist se)
// // // // // const onUserClick = async (clickedUsername) => {

// // // // //   // Alert.alert("usrenmae",JSON.stringify(username))
// // // // //   //  Alert.alert(JSON.stringify(clickedUsername))
// // // // //   try {
// // // // //      // current user

// // // // //     if (!username) {
// // // // //       Alert.alert("Please login first");
// // // // //       return;
// // // // //     }


// // // // //     const res = await axios.post('http://10.68.142.92:4000/adduser', {
// // // // //       username:username,
// // // // //       adduser: clickedUsername.username
// // // // //     });

// // // // //     if (res.data.success) {


// // // // //       navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // // // //       //  Alert.alert('User already added or error',JSON.stringify(clickedUsername));
// // // // //     } else {
// // // // //       Alert.alert('User already added or error');
// // // // //     }

// // // // //   } catch (error) {
// // // // //     console.error("Error adding user:", error);
// // // // //     Alert.alert("Failed to add user");
// // // // //     navigation.navigate('chatroom', { otherUser: clickedUsername.username })
// // // // //   }
// // // // // };




// // // // //   const renderItem = ({ item }) => (
// // // // //     <TouchableOpacity
// // // // //       style={styles.resultItem}
// // // // //       onPress={() => onUserClick(item)} // Pass the item to the save function
// // // // //     >
// // // // //       <Text style={styles.resultText}>{item.username}</Text> {/* Display username */}
// // // // //     </TouchableOpacity>
// // // // //   );

// // // // //   return (
// // // // //     <View style={{ padding: 20 }}>

// // // // //       <Text>
// // // // //        ?. {JSON.stringify(localuser)}
// // // // //       </Text>
// // // // //       <View style={styles.container}>
// // // // //         <Icon name="search" size={20} color="#aaa" style={styles.icon} />
// // // // //         <TextInput
// // // // //           style={styles.input}
// // // // //           placeholder="Search..."
// // // // //           value={searchTerm}
// // // // //           onChangeText={searchBar} // Update search term as user types
// // // // //           placeholderTextColor="#888"
// // // // //           returnKeyType="search"
// // // // //         />
// // // // //       </View>

// // // // //       {loading ? (
// // // // //         <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />
// // // // //       ) : (
// // // // //         data.length > 0 ? (
// // // // //           <FlatList
// // // // //             data={data}
// // // // //             renderItem={renderItem}
// // // // //             keyExtractor={(item, index) => index.toString()} // Use unique keys (you can replace this with a unique field from `item`)
// // // // //           />
// // // // //         ) : (
// // // // //           <Text style={styles.emptyMessage}>No results found.</Text>
// // // // //         )
// // // // //       )}
// // // // //     </View>
// // // // //   );
// // // // // };

// // // // // const styles = StyleSheet.create({
// // // // //   container: {
// // // // //     flexDirection: 'row',
// // // // //     backgroundColor: '#f1f1f1',
// // // // //     borderRadius: 12,
// // // // //     paddingHorizontal: 10,
// // // // //     paddingVertical: 8,
// // // // //     alignItems: 'center',
// // // // //   },
// // // // //   icon: {
// // // // //     marginRight: 8,
// // // // //   },
// // // // //   input: {
// // // // //     flex: 1,
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   resultItem: {
// // // // //     padding: 12,
// // // // //     backgroundColor: '#f9f9f9',
// // // // //     borderBottomWidth: 1,
// // // // //     borderBottomColor: '#ddd',
// // // // //     borderRadius: 8,
// // // // //     marginBottom: 10,
// // // // //     elevation: 3,
// // // // //     shadowColor: '#000',
// // // // //     shadowOpacity: 0.1,
// // // // //     shadowRadius: 3,
// // // // //     shadowOffset: { width: 0, height: 2 },
// // // // //   },
// // // // //   resultText: {
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   emptyMessage: {
// // // // //     textAlign: 'center',
// // // // //     fontSize: 16,
// // // // //     color: '#888',
// // // // //     marginTop: 20,
// // // // //   },
// // // // // });

// // // // // export default SearchBar;





































// // // // // import React, { useEffect, useState, useRef } from 'react';
// // // // // import {
// // // // //   View,
// // // // //   TextInput,
// // // // //   StyleSheet,
// // // // //   Text,
// // // // //   ActivityIndicator,
// // // // //   FlatList,
// // // // //   TouchableOpacity,
// // // // //   Alert,
// // // // // } from 'react-native';
// // // // // import Icon from 'react-native-vector-icons/FontAwesome5';
// // // // // import api from '../component/basaxiosapi';
// // // // // import { useNavigation } from '@react-navigation/native';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import axios from 'axios';

// // // // // const SearchBar = () => {
// // // // //   const [searchTerm, setSearchTerm] = useState('');
// // // // //   const [data, setData] = useState([]);
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [username, setusername] = useState();
// // // // //   const [localuser, setlocaluser] = useState();
// // // // //   const navigation = useNavigation();

// // // // //   const debounceTimeout = useRef(null);

// // // // //   useEffect(() => {
// // // // //     const getuser = async () => {
// // // // //       let username = await AsyncStorage.getItem('username');
// // // // //       let usernma = username?.toLocaleLowerCase();
// // // // //       setusername(usernma);
// // // // //     };
// // // // //     getuser();
// // // // //   }, []);

// // // // //   const fetchSearchResults = async (text) => {
// // // // //     if (!text.trim()) {
// // // // //       setData([]);
// // // // //       return;
// // // // //     }

// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const response = await api.post('http://172.26.98.92:4000/search', {
// // // // //         username: text,
// // // // //       });

// // // // //       console.log('API response:', response.data);

// // // // //       setlocaluser(response.data.username);

// // // // //       setData((prevData) => {
// // // // //         if (!prevData.some((item) => item.username === response.data.username)) {
// // // // //           return [...prevData, response.data];
// // // // //         }
// // // // //         return prevData;
// // // // //       });
// // // // //     } catch (error) {
// // // // //       console.log('Error:', error);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const handleSearchInput = (text) => {
// // // // //     setSearchTerm(text);

// // // // //     if (debounceTimeout.current) {
// // // // //       clearTimeout(debounceTimeout.current);
// // // // //     }

// // // // //     debounceTimeout.current = setTimeout(() => {
// // // // //       fetchSearchResults(text);
// // // // //     }, 500); // ⏳ debounce delay 500ms
// // // // //   };

// // // // //   const onUserClick = async (clickedUsername) => {
// // // // //     try {
// // // // //       if (!username) {
// // // // //         Alert.alert('Please login first',JSON.stringify("username",username));
// // // // //         return;
// // // // //       }

// // // // //       const res = await axios.post('http://172.26.98.92:4000/adduser', {
// // // // //         username: username,
// // // // //         adduser: clickedUsername.username,
// // // // //       });

// // // // //       if (res.data.success) {
// // // // //         navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // // // //       } else {
// // // // //         Alert.alert('User already added or error');
// // // // //       }
// // // // //     } catch (error) {
// // // // //       console.error('Error adding user:', error);
// // // // //       Alert.alert('Failed to add user');
// // // // //       navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // // // //     }
// // // // //   };

// // // // //   const renderItem = ({ item }) => (
// // // // //     <TouchableOpacity
// // // // //       style={styles.resultItem}
// // // // //       onPress={() => onUserClick(item)}
// // // // //     >
// // // // //       <Text style={styles.resultText}>{item.username}</Text>
// // // // //     </TouchableOpacity>
// // // // //   );

// // // // //   return (
// // // // //     <View style={{ padding: 20 }}>
// // // // //       <Text>?. {JSON.stringify(localuser)}</Text>

// // // // //       <View style={styles.container}>
// // // // //         <Icon name="search" size={20} color="#aaa" style={styles.icon} />
// // // // //         <TextInput
// // // // //           style={styles.input}
// // // // //           placeholder="Search..."
// // // // //           value={searchTerm}
// // // // //           onChangeText={handleSearchInput}
// // // // //           placeholderTextColor="#888"
// // // // //           returnKeyType="search"
// // // // //         />
// // // // //       </View>

// // // // //       {loading ? (
// // // // //         <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />
// // // // //       ) : data.length > 0 ? (
// // // // //         <FlatList
// // // // //           data={data}
// // // // //           renderItem={renderItem}
// // // // //           keyExtractor={(item, index) => index.toString()}
// // // // //         />
// // // // //       ) : (
// // // // //         <Text style={styles.emptyMessage}>No results found.</Text>
// // // // //       )}
// // // // //     </View>
// // // // //   );
// // // // // };

// // // // // const styles = StyleSheet.create({
// // // // //   container: {
// // // // //     flexDirection: 'row',
// // // // //     backgroundColor: '#f1f1f1',
// // // // //     borderRadius: 12,
// // // // //     paddingHorizontal: 10,
// // // // //     paddingVertical: 8,
// // // // //     alignItems: 'center',
// // // // //   },
// // // // //   icon: {
// // // // //     marginRight: 8,
// // // // //   },
// // // // //   input: {
// // // // //     flex: 1,
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   resultItem: {
// // // // //     padding: 12,
// // // // //     backgroundColor: '#f9f9f9',
// // // // //     borderBottomWidth: 1,
// // // // //     borderBottomColor: '#ddd',
// // // // //     borderRadius: 8,
// // // // //     marginBottom: 10,
// // // // //     elevation: 3,
// // // // //     shadowColor: '#000',
// // // // //     shadowOpacity: 0.1,
// // // // //     shadowRadius: 3,
// // // // //     shadowOffset: { width: 0, height: 2 },
// // // // //   },
// // // // //   resultText: {
// // // // //     fontSize: 16,
// // // // //     color: '#333',
// // // // //   },
// // // // //   emptyMessage: {
// // // // //     textAlign: 'center',
// // // // //     fontSize: 16,
// // // // //     color: '#888',
// // // // //     marginTop: 20,
// // // // //   },
// // // // // });

// // // // // export default SearchBar;
















// // // // import React, { useEffect, useState, useRef } from 'react';
// // // // import {
// // // //   View,
// // // //   TextInput,
// // // //   StyleSheet,
// // // //   Text,
// // // //   ActivityIndicator,
// // // //   FlatList,
// // // //   TouchableOpacity,
// // // //   Alert,
// // // //   useColorScheme,
// // // // } from 'react-native';
// // // // import Icon from 'react-native-vector-icons/FontAwesome5';
// // // // import api from '../component/basaxiosapi';
// // // // import { useNavigation } from '@react-navigation/native';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import axios from 'axios';

// // // // const SearchBar = () => {
// // // //   const [searchTerm, setSearchTerm] = useState('');
// // // //   const [data, setData] = useState([]);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [username, setusername] = useState();
// // // //   const [localuser, setlocaluser] = useState();
// // // //   const navigation = useNavigation();
// // // //   const scheme = useColorScheme();
// // // //   const isDark = scheme === 'dark';

// // // //   const debounceTimeout = useRef(null);

// // // //   useEffect(() => {
// // // //     const getuser = async () => {
// // // //       let username = await AsyncStorage.getItem('username');
// // // //       let usernma = username?.toLocaleLowerCase();
// // // //       setusername(usernma);
// // // //     };
// // // //     getuser();
// // // //   }, []);

// // // //   const fetchSearchResults = async (text) => {
// // // //     if (!text.trim()) {
// // // //       setData([]);
// // // //       setlocaluser(null);
// // // //       return;
// // // //     }

// // // //     setLoading(true);
// // // //     try {
// // // //       const response = await api.post('https://chat-app-v-8-0-server.onrender.com/search', {
// // // //         username: text,
// // // //       });

// // // //       console.log('API response:', response.data);

// // // //       if (response?.data?.username) {
// // // //         setlocaluser(response.data.username);
// // // //         setData((prevData) => {
// // // //           if (!prevData.some((item) => item.username === response.data.username)) {
// // // //             return [response.data]; // केवल एक ही दिखाना
// // // //           }
// // // //           return prevData;
// // // //         });
// // // //       } else {
// // // //         setlocaluser(null);
// // // //         setData([]); // username नहीं मिला तो data clear
// // // //       }
// // // //     } catch (error) {
// // // //       console.log('Error:', error);
// // // //       setlocaluser(null);
// // // //       setData([]);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleSearchInput = (text) => {
// // // //     setSearchTerm(text);

// // // //     if (debounceTimeout.current) {
// // // //       clearTimeout(debounceTimeout.current);
// // // //     }

// // // //     debounceTimeout.current = setTimeout(() => {
// // // //       fetchSearchResults(text);
// // // //     }, 500);
// // // //   };

// // // //   const onUserClick = async (clickedUsername) => {
// // // //     try {
// // // //       if (!username) {
// // // //         Alert.alert('Please login first', JSON.stringify("username", username));
// // // //         return;
// // // //       }

// // // //       // const res = await axios.post('http://172.26.98.92:4000/adduser', {
// // // //       //   username: username,
// // // //       //   adduser: clickedUsername.username,
// // // //       // });


// // // //         navigation.navigate('chatroom', { otherUser: clickedUsername.username });

// // // //     } catch (error) {
// // // //       console.error('Error adding user:', error);
// // // //       Alert.alert('Failed to add user');
// // // //       navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // // //     }
// // // //   };

// // // //   const renderItem = ({ item }) => (
// // // //     <TouchableOpacity
// // // //       style={[
// // // //         styles.resultItem,
// // // //         { backgroundColor: isDark ? '#1e1e1e' : '#f9f9f9' },
// // // //       ]}
// // // //       onPress={() => onUserClick(item)}
// // // //     >
// // // //       <Text style={[styles.resultText, { color: isDark ? '#fff' : '#333' }]}>
// // // //         {item.username}
// // // //       </Text>
// // // //     </TouchableOpacity>
// // // //   );

// // // //   return (
// // // //     <View style={{ padding: 20, backgroundColor: isDark ? '#121212' : '#fff', flex: 1 }}>
// // // //       <Text style={{ color: isDark ? '#fff' : '#000' }}>
// // // //         ?. {JSON.stringify(localuser)}
// // // //       </Text>

// // // //       <View
// // // //         style={[
// // // //           styles.container,
// // // //           { backgroundColor: isDark ? '#1e1e1e' : '#f1f1f1' },
// // // //         ]}
// // // //       >
// // // //         <Icon name="search" size={20} color={isDark ? '#ccc' : '#aaa'} style={styles.icon} />
// // // //         <TextInput
// // // //           style={[
// // // //             styles.input,
// // // //             { color: isDark ? '#fff' : '#333' },
// // // //           ]}
// // // //           placeholder="Search..."
// // // //           value={searchTerm}
// // // //           onChangeText={handleSearchInput}
// // // //           placeholderTextColor={isDark ? '#aaa' : '#888'}
// // // //           returnKeyType="search"
// // // //         />
// // // //       </View>

// // // //       {loading ? (
// // // //         <ActivityIndicator size="large" color={isDark ? '#fff' : '#000'} style={{ marginTop: 20 }} />
// // // //       ) : data.length > 0 ? (
// // // //         <FlatList
// // // //           data={data}
// // // //           renderItem={renderItem}
// // // //           keyExtractor={(item, index) => index.toString()}
// // // //         />
// // // //       ) : (
// // // //         <Text style={[styles.emptyMessage, { color: isDark ? '#888' : '#888' }]}>
// // // //           User not found.
// // // //         </Text>
// // // //       )}
// // // //     </View>
// // // //   );
// // // // };

// // // // const styles = StyleSheet.create({
// // // //   container: {
// // // //     flexDirection: 'row',
// // // //     borderRadius: 12,
// // // //     paddingHorizontal: 10,
// // // //     paddingVertical: 8,
// // // //     alignItems: 'center',
// // // //   },
// // // //   icon: {
// // // //     marginRight: 8,
// // // //   },
// // // //   input: {
// // // //     flex: 1,
// // // //     fontSize: 16,
// // // //   },
// // // //   resultItem: {
// // // //     marginTop: 11,
// // // //     padding: 12,
// // // //     borderBottomWidth: 1,
// // // //     borderBottomColor: '#333',
// // // //     borderRadius: 8,
// // // //     marginBottom: 10,
// // // //     elevation: 3,
// // // //     shadowColor: '#000',
// // // //     shadowOpacity: 0.1,
// // // //     shadowRadius: 3,
// // // //     shadowOffset: { width: 0, height: 2 },
// // // //   },
// // // //   resultText: {
// // // //     fontSize: 16,
// // // //   },
// // // //   emptyMessage: {
// // // //     textAlign: 'center',
// // // //     fontSize: 16,
// // // //     marginTop: 20,
// // // //   },
// // // // });

// // // // export default SearchBar;















// // // import React, { useEffect, useState, useRef } from 'react';
// // // import {
// // //   View,
// // //   TextInput,
// // //   StyleSheet,
// // //   Text,
// // //   ActivityIndicator,
// // //   FlatList,
// // //   TouchableOpacity,
// // //   Alert,
// // //   useColorScheme,
// // // } from 'react-native';
// // // import Icon from 'react-native-vector-icons/FontAwesome5';
// // // import api from '../component/basaxiosapi';
// // // import { useNavigation } from '@react-navigation/native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // const SearchBar = () => {
// // //   const [searchTerm, setSearchTerm] = useState('');
// // //   const [data, setData] = useState([]);
// // //   const [loading, setLoading] = useState(false);
// // //   const [username, setusername] = useState();
// // //   const [localuser, setlocaluser] = useState();
// // //   const navigation = useNavigation();
// // //   const scheme = useColorScheme();
// // //   const isDark = scheme === 'dark';

// // //   const debounceTimeout = useRef(null);

// // //   useEffect(() => {
// // //     const getuser = async () => {
// // //       let username = await AsyncStorage.getItem('username');
// // //       let usernma = username?.toLocaleLowerCase();
// // //       setusername(usernma);
// // //     };
// // //     getuser();
// // //   }, []);

// // //   const fetchSearchResults = async (text) => {
// // //     if (!text.trim()) {
// // //       setData([]);
// // //       setlocaluser(null);
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     try {
// // //       const response = await api.post('https://chat-app-v-8-0-server.onrender.com/search', {
// // //         username: text,
// // //       });

// // //       if (response?.data?.username) {
// // //         setlocaluser(response.data.username);
// // //         setData((prevData) => {
// // //           if (!prevData.some((item) => item.username === response.data.username)) {
// // //             return [response.data];
// // //           }
// // //           return prevData;
// // //         });
// // //       } else {
// // //         setlocaluser(null);
// // //         setData([]);
// // //       }
// // //     } catch (error) {
// // //       console.log('Error:', error);
// // //       setlocaluser(null);
// // //       setData([]);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleSearchInput = (text) => {
// // //     setSearchTerm(text);

// // //     if (debounceTimeout.current) {
// // //       clearTimeout(debounceTimeout.current);
// // //     }

// // //     debounceTimeout.current = setTimeout(() => {
// // //       fetchSearchResults(text);
// // //     }, 400);
// // //   };

// // //   const onUserClick = async (clickedUsername) => {
// // //     try {
// // //       if (!username) {
// // //         Alert.alert('Please login first');
// // //         return;
// // //       }
// // //       navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // //     } catch (error) {
// // //       console.error('Error adding user:', error);
// // //       Alert.alert('Failed to add user');
// // //       navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // //     }
// // //   };

// // //   const renderItem = ({ item }) => (
// // //     <TouchableOpacity
// // //       style={[
// // //         styles.resultItem,
// // //         { backgroundColor: isDark ? '#1e1e1e' : '#fff' },
// // //       ]}
// // //       onPress={() => onUserClick(item)}
// // //       activeOpacity={0.8}
// // //     >
// // //       <Text style={[styles.resultText, { color: isDark ? '#fff' : '#333' }]}>
// // //         {item.username}
// // //       </Text>
// // //     </TouchableOpacity>
// // //   );

// // //   return (
// // //     <View style={[styles.mainContainer, { backgroundColor: isDark ? '#121212' : '#f2f6fb' }]}>
// // //       <Text style={[styles.heading, { color: isDark ? '#fff' : '#333' }]}>
// // //         🔍 Find Users
// // //       </Text>

// // //       <View
// // //         style={[
// // //           styles.searchContainer,
// // //           { backgroundColor: isDark ? '#1a1a1a' : '#fff', borderColor: isDark ? '#333' : '#ddd' },
// // //         ]}
// // //       >
// // //         <Icon name="search" size={18} color={isDark ? '#aaa' : '#666'} style={styles.icon} />
// // //         <TextInput
// // //           style={[
// // //             styles.input,
// // //             { color: isDark ? '#fff' : '#000' },
// // //           ]}
// // //           placeholder="Search username..."
// // //           value={searchTerm}
// // //           onChangeText={handleSearchInput}
// // //           placeholderTextColor={isDark ? '#888' : '#aaa'}
// // //         />
// // //       </View>

// // //       {loading ? (
// // //         <ActivityIndicator size="large" color={isDark ? '#fff' : '#333'} style={{ marginTop: 30 }} />
// // //       ) : data.length > 0 ? (
// // //         <FlatList
// // //           data={data}
// // //           renderItem={renderItem}
// // //           keyExtractor={(item, index) => index.toString()}
// // //           contentContainerStyle={{ marginTop: 20 }}
// // //         />
// // //       ) : searchTerm.length > 0 ? (
// // //         <Text style={[styles.emptyMessage, { color: isDark ? '#aaa' : '#666' }]}>
// // //           User not found.
// // //         </Text>
// // //       ) : null}
// // //     </View>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   mainContainer: {
// // //     flex: 1,
// // //     paddingHorizontal: 20,
// // //     paddingTop: 40,
// // //   },
// // //   heading: {
// // //     fontSize: 22,
// // //     fontWeight: '700',
// // //     marginBottom: 20,
// // //   },
// // //   searchContainer: {
// // //     flexDirection: 'row',
// // //     borderRadius: 30,
// // //     borderWidth: 1,
// // //     alignItems: 'center',
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 10,
// // //     elevation: 2,
// // //   },
// // //   icon: {
// // //     marginRight: 10,
// // //   },
// // //   input: {
// // //     flex: 1,
// // //     fontSize: 16,
// // //   },
// // //   resultItem: {
// // //     padding: 16,
// // //     borderRadius: 14,
// // //     marginBottom: 12,
// // //     elevation: 4,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.1,
// // //     shadowRadius: 5,
// // //     shadowOffset: { width: 0, height: 3 },
// // //   },
// // //   resultText: {
// // //     fontSize: 16,
// // //     fontWeight: '600',
// // //   },
// // //   emptyMessage: {
// // //     textAlign: 'center',
// // //     fontSize: 16,
// // //     marginTop: 30,
// // //   },
// // // });

// // // export default SearchBar;

















// // // import React, { useEffect, useState, useRef } from 'react';
// // // import {
// // //   View,
// // //   StyleSheet,
// // //   FlatList,
// // //   Alert,
// // //   useColorScheme,
// // //   Keyboard,
// // // } from 'react-native';
// // // import { TextInput, Card, Text, ActivityIndicator, TouchableRipple } from 'react-native-paper';
// // // import LinearGradient from 'react-native-linear-gradient';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import api from '../component/basaxiosapi';
// // // import { useNavigation } from '@react-navigation/native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // export default function SearchBar() {
// // //   const [searchTerm, setSearchTerm] = useState('');
// // //   const [data, setData] = useState([]);
// // //   const [loading, setLoading] = useState(false);
// // //   const [username, setUsername] = useState();
// // //   const [localUser, setLocalUser] = useState();
// // //   const debounceTimeout = useRef(null);
// // //   const navigation = useNavigation();
// // //   const isDark = useColorScheme() === 'dark';

// // //   useEffect(() => {
// // //     const getUser = async () => {
// // //       const uname = await AsyncStorage.getItem('username');
// // //       setUsername(uname?.toLowerCase());
// // //     };
// // //     getUser();
// // //   }, []);

// // //   const fetchSearchResults = async (text) => {
// // //     if (!text.trim()) {
// // //       setData([]);
// // //       setLocalUser(null);
// // //       return;
// // //     }
// // //     setLoading(true);
// // //     try {
// // //       const response = await api.post('https://chat-app-v-8-0-server.onrender.com/search', {
// // //         username: text,
// // //       });
// // //       if (response?.data?.username) {
// // //         setLocalUser(response.data.username);
// // //         setData([{ username: response.data.username }]);
// // //       } else {
// // //         setLocalUser(null);
// // //         setData([]);
// // //       }
// // //     } catch (err) {
// // //       console.log('Search Error:', err);
// // //       setLocalUser(null);
// // //       setData([]);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleSearchInput = (text) => {
// // //     setSearchTerm(text);
// // //     if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
// // //     debounceTimeout.current = setTimeout(() => fetchSearchResults(text), 400);
// // //   };

// // //   const handleUserClick = (clickedUsername) => {
// // //     if (!username) {
// // //       Alert.alert('Please login first.');
// // //       return;
// // //     }
// // //     Keyboard.dismiss();
// // //     navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // //   };

// // //   const renderItem = ({ item }) => (
// // //     <TouchableRipple
// // //       style={styles.cardWrap}
// // //       onPress={() => handleUserClick(item)}
// // //       rippleColor="rgba(0,0,0,.1)"
// // //       borderless
// // //     >
// // //       <Card style={[styles.card, { backgroundColor: isDark ? '#1f1f1f' : '#fff' }]}>
// // //         <Card.Title
// // //           title={item.username}
// // //           titleStyle={{ color: isDark ? '#fff' : '#333', fontWeight: 'bold' }}
// // //           left={(props) => (
// // //             <Icon name="account" size={28} color={isDark ? '#bbb' : '#555'} style={{ marginRight: 10 }} />
// // //           )}
// // //         />
// // //       </Card>
// // //     </TouchableRipple>
// // //   );

// // //   return (
// // //     <LinearGradient
// // //       colors={isDark ? ['#0f2027', '#203a43', '#2c5364'] : ['#00c6ff', '#0072ff']}
// // //       style={styles.gradient}
// // //     >
// // //       <View style={styles.container}>
// // //         <Text style={[styles.heading, { color: '#fff' }]}>🔍 Find Friends</Text>

// // //         <TextInput
// // //           mode="outlined"
// // //           placeholder="Search username..."
// // //           placeholderTextColor="#aaa"
// // //           value={searchTerm}
// // //           onChangeText={handleSearchInput}
// // //           style={styles.input}
// // //           left={<TextInput.Icon name={() => <Icon name="magnify" size={22} color="#777" />} />}
// // //           theme={{ colors: { text: '#fff', primary: '#fff', placeholder: '#ccc' } }}
// // //         />

// // //         {loading ? (
// // //           <ActivityIndicator animating size="large" color="#fff" style={{ marginTop: 30 }} />
// // //         ) : data.length ? (
// // //           <FlatList
// // //             data={data}
// // //             renderItem={renderItem}
// // //             keyExtractor={(item, i) => i.toString()}
// // //             contentContainerStyle={{ marginTop: 20 }}
// // //           />
// // //         ) : searchTerm.length > 0 ? (
// // //           <Text style={styles.notFound}>No user found.</Text>
// // //         ) : null}
// // //       </View>
// // //     </LinearGradient>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   gradient: {
// // //     flex: 1,
// // //   },
// // //   container: {
// // //     flex: 1,
// // //     paddingTop: 50,
// // //     paddingHorizontal: 20,
// // //   },
// // //   heading: {
// // //     fontSize: 26,
// // //     fontWeight: 'bold',
// // //     marginBottom: 20,
// // //   },
// // //   input: {
// // //     backgroundColor: 'transparent',
// // //   },
// // //   notFound: {
// // //     textAlign: 'center',
// // //     marginTop: 30,
// // //     fontSize: 16,
// // //     color: '#fff',
// // //   },
// // //   cardWrap: {
// // //     marginVertical: 8,
// // //     borderRadius: 14,
// // //     overflow: 'hidden',
// // //   },
// // //   card: {
// // //     elevation: 4,
// // //     borderRadius: 14,
// // //   },
// // // });



































// // // import React, { useEffect, useState, useRef } from 'react';
// // // import {
// // //   View,
// // //   StyleSheet,
// // //   FlatList,
// // //   Alert,
// // //   useColorScheme,
// // //   Keyboard,
// // // } from 'react-native';
// // // import {
// // //   TextInput,
// // //   Card,
// // //   Text,
// // //   ActivityIndicator,
// // //   TouchableRipple,
// // // } from 'react-native-paper';
// // // import LinearGradient from 'react-native-linear-gradient';
// // // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // // import api from '../component/basaxiosapi';
// // // import { useNavigation } from '@react-navigation/native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // export default function SearchBar() {
// // //   const [searchTerm, setSearchTerm] = useState('');
// // //   const [data, setData] = useState([]);
// // //   const [loading, setLoading] = useState(false);
// // //   const [username, setUsername] = useState();
// // //   const [localUser, setLocalUser] = useState();
// // //   const debounceTimeout = useRef(null);
// // //   const navigation = useNavigation();
// // //   const isDark = useColorScheme() === 'dark';

// // //   useEffect(() => {
// // //     const getUser = async () => {
// // //       const uname = await AsyncStorage.getItem('username');
// // //       setUsername(uname?.toLowerCase());
// // //     };
// // //     getUser();
// // //   }, []);

// // //   const fetchSearchResults = async (text) => {
// // //     if (!text.trim()) {
// // //       setData([]);
// // //       setLocalUser(null);
// // //       return;
// // //     }
// // //     setLoading(true);
// // //     try {
// // //       const response = await api.post('/search', {
// // //         username: text,
// // //       });
// // //       if (response?.data?.username) {
// // //         setLocalUser(response.data.username);
// // //         setData([{ username: response.data.username }]);
// // //       } else {
// // //         setLocalUser(null);
// // //         setData([]);
// // //       }
// // //     } catch (err) {
// // //       console.log('Search Error:', err);
// // //       setLocalUser(null);
// // //       setData([]);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleSearchInput = (text) => {
// // //     setSearchTerm(text);
// // //     if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
// // //     debounceTimeout.current = setTimeout(() => fetchSearchResults(text), 400);
// // //   };

// // //   const handleUserClick = (clickedUsername) => {
// // //     if (!username) {
// // //       Alert.alert('Please login first.');
// // //       return;
// // //     }
// // //     Keyboard.dismiss();
// // //     navigation.navigate('chatroom', { otherUser: clickedUsername.username });
// // //   };

// // //   const renderItem = ({ item }) => (
// // //     <TouchableRipple
// // //       style={styles.cardWrap}
// // //       onPress={() => handleUserClick(item)}
// // //       rippleColor="rgba(255,255,255,0.2)"
// // //       borderless
// // //     >
// // //       <Card style={[
// // //         styles.card,
// // //         { backgroundColor: isDark ? '#1f1f1fbb' : '#ffffffdd' }
// // //       ]}>
// // //         <Card.Title
// // //           title={item.username}
// // //           titleStyle={{
// // //             color: isDark ? '#fff' : '#333',
// // //             fontWeight: 'bold',
// // //           }}
// // //           left={() => (
// // //             <Icon
// // //               name="account-circle"
// // //               size={32}
// // //               color={isDark ? '#bbb' : '#444'}
// // //               style={{ marginRight: 10 }}
// // //             />
// // //           )}
// // //         />
// // //       </Card>
// // //     </TouchableRipple>
// // //   );

// // //   return (
// // //     <LinearGradient
// // //       colors={
// // //         isDark
// // //           ? ['#000428', '#004e92']
// // //           : ['#00c6ff', '#0072ff']
// // //       }
// // //       style={styles.gradient}
// // //     >
// // //       <View style={styles.container}>
// // //         <Text style={[styles.heading, { color: '#fff' }]}>
// // //           🔍 Find Friends
// // //         </Text>

// // //         <TextInput
// // //           mode="flat"
// // //           placeholder="Search username..."
// // //           placeholderTextColor="#ddd"
// // //           value={searchTerm}
// // //           onChangeText={handleSearchInput}
// // //           style={[styles.input, { backgroundColor: isDark ? '#ffffff11' : '#ffffff22' }]}
// // //           left={<TextInput.Icon icon={() => (
// // //             <Icon name="magnify" size={22} color="#eee" />
// // //           )} />}
// // //           theme={{
// // //             colors: {
// // //               text: '#fff',
// // //               primary: '#fff',
// // //               placeholder: '#ccc',
// // //             },
// // //           }}
// // //         />

// // //         {loading ? (
// // //           <ActivityIndicator
// // //             animating
// // //             size="large"
// // //             color="#fff"
// // //             style={{ marginTop: 30 }}
// // //           />
// // //         ) : data.length ? (
// // //           <FlatList
// // //             data={data}
// // //             renderItem={renderItem}
// // //             keyExtractor={(item, i) => i.toString()}
// // //             contentContainerStyle={{ marginTop: 20 }}
// // //           />
// // //         ) : searchTerm.length > 0 ? (
// // //           <Text style={styles.notFound}>No user found.</Text>
// // //         ) : null}
// // //       </View>
// // //     </LinearGradient>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   gradient: {
// // //     flex: 1,
// // //   },
// // //   container: {
// // //     flex: 1,
// // //     paddingTop: 60,
// // //     paddingHorizontal: 24,
// // //   },
// // //   heading: {
// // //     fontSize: 28,
// // //     fontWeight: 'bold',
// // //     marginBottom: 30,
// // //   },
// // //   input: {
// // //     borderRadius: 14,
// // //     backgroundColor: '#ffffff22',
// // //   },
// // //   notFound: {
// // //     textAlign: 'center',
// // //     marginTop: 30,
// // //     fontSize: 16,
// // //     color: '#eee',
// // //   },
// // //   cardWrap: {
// // //     marginVertical: 8,
// // //     borderRadius: 16,
// // //     overflow: 'hidden',
// // //   },
// // //   card: {
// // //     elevation: 5,
// // //     borderRadius: 16,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.1,
// // //     shadowRadius: 6,
// // //     shadowOffset: { width: 0, height: 3 },
// // //   },
// // // });





















// // import React, { useEffect, useState, useRef } from 'react';
// // import {
// //   View,
// //   StyleSheet,
// //   FlatList,
// //   Alert,
// //   useColorScheme,
// //   Keyboard,
// // } from 'react-native';
// // import {
// //   TextInput,
// //   Card,
// //   Text,
// //   ActivityIndicator,
// //   TouchableRipple,
// // } from 'react-native-paper';
// // import LinearGradient from 'react-native-linear-gradient';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import api from '../component/basaxiosapi';
// // import { useNavigation } from '@react-navigation/native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // export default function SearchBar() {
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [data, setData] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [username, setUsername] = useState(null);
// //   const debounceTimeout = useRef(null);
// //   const navigation = useNavigation();
// //   const isDark = useColorScheme() === 'dark';

// //   // Get current logged in username
// //   useEffect(() => {
// //     const getUser = async () => {
// //       const uname = await AsyncStorage.getItem('username');
// //       setUsername(uname?.toLowerCase());
// //     };
// //     getUser();
// //   }, []);

// //   // Fetch search results from API
// //   const fetchSearchResults = async (text) => {
// //     if (!text.trim()) {
// //       setData([]);
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await api.post('/search', { username: text });

// //       console.log(response)

// //       // Handle API response (array or single object)
// //       if (Array.isArray(response.data) && response.data.length > 0) {
// //         setData(response.data); // array of users
// //       } else if (response?.data?.username) {
// //         setData([{ username: response.data.username }]);
// //       } else {
// //         setData([]);
// //       }
// //     } catch (err) {
// //       console.log('Search Error:', err);
// //       setData([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Debounce user input
// //   const handleSearchInput = (text) => {
// //     setSearchTerm(text);
// //     if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
// //     debounceTimeout.current = setTimeout(() => fetchSearchResults(text), 400);
// //   };

// //   // Navigate to chatroom when user clicked
// //   const handleUserClick = (clickedUser) => {
// //     if (!username) {
// //       Alert.alert('Please login first.');
// //       return;
// //     }
// //     Keyboard.dismiss();
// //     navigation.navigate('chatroom', { otherUser: clickedUser.username });
// //   };

// //   // Render each user item
// //   const renderItem = ({ item }) => (
// //     <TouchableRipple
// //       style={styles.cardWrap}
// //       onPress={() => handleUserClick(item)}
// //       rippleColor="rgba(206, 26, 26, 0.2)"
// //       borderless
// //     >
// //       <Card
// //         style={[
// //           styles.card,
// //           { backgroundColor: isDark ? '#1f1f1fbb' : '#ffffffdd' },
// //         ]}
// //       >
// //         <Card.Title
// //           title={item.username}
// //           titleStyle={{
// //             color: isDark ? '#fff' : '#333',
// //             fontWeight: 'bold',
// //           }}
// //           left={() => (
// //             <Icon
// //               name="account-circle"
// //               size={32}
// //               color={isDark ? '#bbb' : '#444'}
// //               style={{ marginRight: 10 }}
// //             />
// //           )}
// //         />
// //       </Card>
// //     </TouchableRipple>
// //   );

// //   return (
// //     <LinearGradient
// //       colors={isDark ? ['#000428', '#004e92'] : ['#00c6ff', '#0072ff']}
// //       style={styles.gradient}
// //     >
// //       <View style={styles.container}>
// //         <Text style={[styles.heading, { color: '#fff' }]}>🔍 Find Friends</Text>

// //         <TextInput
// //           mode="flat"
// //           placeholder="Search username..."
// //           placeholderTextColor="#ddd"
// //           value={searchTerm}
// //           onChangeText={handleSearchInput}
// //           style={[
// //             styles.input,
// //             { backgroundColor: isDark ? '#ffffff11' : '#ffffff22' },
// //           ]}
// //           left={
// //             <TextInput.Icon
// //               icon={() => <Icon name="magnify" size={22} color="#eee" />}
// //             />
// //           }
// //           theme={{
// //             colors: {
// //               text: '#fff',
// //               primary: '#fff',
// //               placeholder: '#ccc',
// //             },
// //           }}
// //         />

// //         {loading ? (
// //           <ActivityIndicator
// //             animating
// //             size="large"
// //             color="#fff"
// //             style={{ marginTop: 30 }}
// //           />
// //         ) : data.length ? (
// //           <FlatList
// //             data={data}
// //             renderItem={renderItem}
// //             keyExtractor={(item) => item.username}
// //             contentContainerStyle={{ marginTop: 20 }}
// //           />
// //         ) : searchTerm.length > 0 ? (
// //           <Text style={styles.notFound}>No user found.</Text>
// //         ) : null}
// //       </View>
// //     </LinearGradient>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   gradient: { flex: 1 },
// //   container: { flex: 1, paddingTop: 60, paddingHorizontal: 24 },
// //   heading: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
// //   input: { borderRadius: 14, backgroundColor: '#ffffff22' },
// //   notFound: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#eee' },
// //   cardWrap: { marginVertical: 8, borderRadius: 16, overflow: 'hidden' },
// //   card: {
// //     elevation: 5,
// //     borderRadius: 16,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.1,
// //     shadowRadius: 6,
// //     shadowOffset: { width: 0, height: 3 },
// //   },
// // });






































import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  useColorScheme,
  Keyboard,
} from 'react-native';
import {
  TextInput,
  Card,
  Text,
  ActivityIndicator,
  TouchableRipple,
} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../component/basaxiosapi';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState(null);
  const debounceTimeout = useRef(null);
  const navigation = useNavigation();
  const isDark = useColorScheme() === 'dark';

  useEffect(() => {
    const getUser = async () => {
      const uname = await AsyncStorage.getItem('username');
      setUsername(uname?.toLowerCase());
    };
    getUser();
  }, []);

  // Fetch search results
  const fetchSearchResults = async (text) => {
    if (!text.trim()) {
      setData([]);
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/search', { username: text });

      if (Array.isArray(response.data) && response.data.length > 0) {
        setData(response.data);
      } else if (response?.data?.username) {
        setData([{ username: response.data.username }]);
      } else {
        setData([]);
      }
    } catch (err) {
      console.log('Search Error:', err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounce input
  const handleSearchInput = (text) => {
    setSearchTerm(text);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => fetchSearchResults(text), 400);
  };

  // Add user to local chat list & navigate
  const handleUserClick = async (clickedUser) => {
    if (!username) {
      Alert.alert('Please login first.');
      return;
    }
    Keyboard.dismiss();

    try {
      const storedChats = await AsyncStorage.getItem('chats');
      let chats = storedChats ? JSON.parse(storedChats) : [];

      // Check if user already exists
      const exists = chats.find(
        (c) => c.username.toLowerCase() === clickedUser.username.toLowerCase()
      );

      if (!exists) {
        // Add new chat
        chats.unshift({
          username: clickedUser.username,
          messages: [],
        });
        await AsyncStorage.setItem('chats', JSON.stringify(chats));
      }

      // Navigate to chatroom
      navigation.navigate('chatroom', { otherUser: clickedUser.username });
    } catch (err) {
      console.log('Error storing chat:', err);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableRipple
      style={styles.cardWrap}
      onPress={() => handleUserClick(item)}
      rippleColor="rgba(206, 26, 26, 0.2)"
      borderless
    >
      <Card
        style={[
          styles.card,
          { backgroundColor: isDark ? '#1f1f1fbb' : '#ffffffdd' },
        ]}
      >
        <Card.Title
          title={item.username}
          titleStyle={{
            color: isDark ? '#fff' : '#333',
            fontWeight: 'bold',
          }}
          left={() => (
            <Icon
              name="account-circle"
              size={32}
              color={isDark ? '#bbb' : '#444'}
              style={{ marginRight: 10 }}
            />
          )}
        />
      </Card>
    </TouchableRipple>
  );

  return (
    <LinearGradient
      colors={isDark ? ['#000428', '#004e92'] : ['#00c6ff', '#0072ff']}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={[styles.heading, { color: '#fff' }]}>🔍 Find Friends</Text>

        <TextInput
          mode="flat"
          placeholder="Search username..."
          placeholderTextColor="#ddd"
          value={searchTerm}
          onChangeText={handleSearchInput}
          style={[
            styles.input,
            { backgroundColor: isDark ? '#ffffff11' : '#ffffff22' },
          ]}
          left={
            <TextInput.Icon
              icon={() => <Icon name="magnify" size={22} color="#eee" />}
            />
          }
          theme={{
            colors: {
              text: '#fff',
              primary: '#fff',
              placeholder: '#ccc',
            },
          }}
        />

        {loading ? (
          <ActivityIndicator
            animating
            size="large"
            color="#fff"
            style={{ marginTop: 30 }}
          />
        ) : data.length ? (
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.username}
            contentContainerStyle={{ marginTop: 20 }}
          />
        ) : searchTerm.length > 0 ? (
          <Text style={styles.notFound}>No user found.</Text>
        ) : null}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 24 },
  heading: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  input: { borderRadius: 14, backgroundColor: '#ffffff22' },
  notFound: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#eee' },
  cardWrap: { marginVertical: 8, borderRadius: 16, overflow: 'hidden' },
  card: {
    elevation: 5,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});


















