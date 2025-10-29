


// // // import axios from 'axios';
// // // import React, { useEffect, useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   TextInput,
// // //   ScrollView,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   ActivityIndicator,
// // // } from 'react-native';

// // // const SearchableChatList = () => {
// // //   const [search, setSearch] = useState('');
// // //   const [filteredList, setFilteredList] = useState([]);
// // //   const [loading, setLoading] = useState(false);

// // //   useEffect(() => {
// // //     const fetchSearchResults = async () => {
// // //       if (search.trim() === '') {
// // //         setFilteredList([]);
// // //         return;
// // //       }

// // //       setLoading(true);
// // //       try {
// // //         const response = await axios.post('http://192.168.31.144:4000/search', {
// // //           username: search,
// // //         });

// // //         console.log('Search Response:', response.data);

// // //         if (Array.isArray(response.data)) {
// // //           setFilteredList(response.data)
// // //         } else {
// // //           setFilteredList([]);
// // //         }
// // //       } catch (error) {
// // //         console.log('Search error:', error);
// // //         setFilteredList([]);
// // //       }
// // //       setLoading(false);
// // //     };

// // //     fetchSearchResults();
// // //   }, [search]);

// // //   console.log(filteredList)

// // //   return (
// // //     <View style={styles.container}>
// // //          <Text>{JSON.stringify(filteredList)}</Text>
// // //       <TextInput
// // //         placeholder="Search users..."
// // //         style={styles.searchInput}
// // //         value={search}
// // //         onChangeText={setSearch}
// // //       />

// // //       {loading ? (
// // //         <ActivityIndicator size="large" color="#007bff" />
// // //       ) : (
// // //         <ScrollView>
// // //           {filteredList.length > 0 ? (
// // //             filteredList.map((item, index) => (
// // //               <TouchableOpacity key={index} style={styles.chatItem}>
// // //                 <Text style={styles.name}>{item}</Text>
// // //                 <Text style={styles.message}> dasta{item}</Text>
// // //               </TouchableOpacity>
// // //             ))
// // //           ) : search.trim() !== '' ? (
// // //             <Text style={styles.noData}>No users found</Text>
// // //           ) : null}
// // //         </ScrollView>
// // //       )}


// // //     </View>
// // //   );
// // // };

// // // export default SearchableChatList;

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
// // //   searchInput: {
// // //     padding: 10,
// // //     borderWidth: 1,
// // //     borderColor: '#ddd',
// // //     borderRadius: 12,
// // //     marginBottom: 10,
// // //   },
// // //   chatItem: {
// // //     padding: 14,
// // //     borderBottomWidth: 1,
// // //     borderBottomColor: '#eee',
// // //   },
// // //   name: { fontWeight: 'bold', fontSize: 16 },
// // //   message: { color: '#555', marginTop: 4 },
// // //   noData: {
// // //     textAlign: 'center',
// // //     marginTop: 20,
// // //     color: '#999',
// // //     fontStyle: 'italic',
// // //   },
// // // });


// // import axios from 'axios';
// // import React, { useEffect, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   TextInput,
// //   ScrollView,
// //   StyleSheet,
// //   TouchableOpacity,
// //   ActivityIndicator,
// // } from 'react-native';

// // const SearchableChatList = () => {
// //   const [search, setSearch] = useState('');
// //   const [filteredList, setFilteredList] = useState([]);
// //   const [loading, setLoading] = useState(false);

// //   useEffect(() => {
// //     const fetchSearchResults = async () => {
// //       // if (search.trim() === '') {
// //       //   setFilteredList([]);
// //       //   return;
// //       // }

// //       // setLoading(true);
// //       // try {
// //       //   const response = await axios.post('http://192.168.31.144:4000/search', {
// //       //     username: search,
// //       //   });

// //       //   console.log('Search Response:', response.data);

// //       //   // Check and set only if it's an array of objects
// //       //   if (Array.isArray(response.data)) {
// //       //     setFilteredList(response.data);
// //       //   } else {
// //       //     console.warn('Unexpected data format:', response.data);
// //       //     setFilteredList([]);
// //       //   }
// //       // } catch (error) {
// //       //   console.log('Search error:', error);
// //       //   setFilteredList([]);
// //       // }
// //       // setLoading(false);
// //       setLoading(true)
// //       const response = await axios.post('http://192.168.31.144:4000/search', {
// //             username: search,
// //           });
// //           setLoading(false)
// //           console.log('Search Response:', response.data);

// //           setFilteredList([response.data])

// //     };

// //     fetchSearchResults();
// //   }, [search]);

// //   console.log('filer',filteredList)

// //   return (
// //     <View style={styles.container}>
// //       <TextInput
// //         placeholder="Search users..."
// //         style={styles.searchInput}
// //         value={search}
// //         onChangeText={setSearch}
// //       />

// //       {/* {loading ? (
// //         <ActivityIndicator size="large" color="#007bff" />
// //       ) : (
// //         <ScrollView>
// //           {filteredList.length > 0 ? (
// //            filteredList.map((item)=>{
// //             return(
// //               <>
// //               <Text>{item}</Text>
// //               </>
// //             )
// //            })
// //           ) : search.trim() !== '' ? (
// //             <Text style={styles.noData}>No users found</Text>
// //           ) : null}
// //         </ScrollView>
// //       )} */}




// //       {
// //        filteredList?filteredList.map((item)=>{
// //         return(
// //           <>
// //           <Text>
// //             {item}
// //           </Text>
// //           </>
// //         )
// //        }):null

// //       }


// //     </View>
// //   );
// // };

// // export default SearchableChatList;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
// //   searchInput: {
// //     padding: 10,
// //     borderWidth: 1,
// //     borderColor: '#ddd',
// //     borderRadius: 12,
// //     marginBottom: 10,
// //   },
// //   chatItem: {
// //     padding: 14,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#eee',
// //   },
// //   name: { fontWeight: 'bold', fontSize: 16 },
// //   message: { color: '#555', marginTop: 4 },
// //   noData: {
// //     textAlign: 'center',
// //     marginTop: 20,
// //     color: '#999',
// //     fontStyle: 'italic',
// //   },
// // });
// // screens/SearchScreen.js
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import React, {  useEffect, useLayoutEffect, useState } from 'react';
// import { View, TextInput, FlatList, Text, StyleSheet, TouchableNativeFeedbackComponent, TouchableOpacity, Button, Alert, ScrollView } from 'react-native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import User from 'react-native-vector-icons/EvilIcons';
// const SearchScreen = () => {


//   const [searchText, setSearchText] = useState('');
//   const [usernaemget, setusername] = useState([])

//   const [localusernam, setusernamelocal] = useState('')

//   const [laoding, setlaoding] = useState(false)














// const getusraddd=async()=>{
//   const getapi= await (await axios.post('https://final-chat-sever-1-1.onrender.com/saveuser/alluser',{username:localusernam})).data
// console.log(getapi)
// }

//   useEffect(() => {

//     getusername()
//   }, [])


// const adduser=async(item)=>{




// // try {
// //   let gtapi=(await axios.post('https://final-chat-sever-1-1.onrender.com/saveuser/adduser',{localusernam,adduser:item})).data

// //   navigation.navigate('adduser')
// //   console.log('useradd',gtapi)
// // } catch (error) {
// //   Alert.alert("error")
// // }

//    navigation.navigate("chatroom",{item})
// }

// // Alert.alert(JSON.stringify(localusernam))




//   let getusername=async()=>{
//     let username=await AsyncStorage.getItem('username')
//     setusernamelocal(username)
// //   Alert.alert("usrna,",username)

//   }


//   let getusernamett=async()=>{
//     let username=await AsyncStorage.removeItem('tokenn')
//     // setusernamelocal(username)
//     // Alert.alert('getusrname',username)
//     console.warn('datausrename',username)


//   }








// let navigation= useNavigation()

// const search=async()=>{


// // Alert.alert('seac now')
//   const getapi= await (await axios.post(' https://final-chat-sever-1-1.onrender.com/search',{username:searchText})).data
// // 




// console.warn(getapi)

//      if (getapi.error) {
//       console.log(getapi.error)

//       Alert.alert('user not found')
//      }

//      else{
//       try {

//         const filtered = usernaemget.find(user => user===getapi );

//         if (filtered) {
//         Alert.alert('usr all rady ')

//         }
//         else{
//           setusername((pre)=>[...pre,getapi])
//           //  Alert.alert("write user")



//                 console.log('user no t found')
//         }

//             } catch (error) {
//               console.log(error)
//             }
//      }






// console.log(' user cheack',filtered)


// // try {
// //   

// //      if (!filtered) {
// //       setusername((pre)=>[...pre,getapi])
// //       //   Alert.alert("write user")
// //       console.log('user no t found')
// //      }
// // } catch (error) {
// //   console.log(error)
// // }













// //



// }



// const chatroom=async(sadduser)=>{





//   navigation.navigate('Adduser',{sadduser})
// // navigation.navigate('locall')
// // Alert.alert(JSON.stringify(sadduser))
//   // const adduser= (await axios.post('http://192.168.31.144:4000/saveuser/adduser',{adduser:item,username:'ankit'})).data


// }



//   return (
//   <>
//     <View style={{ display:"flex", marginTop:12,flexDirection:'row'}}>
//       {/* <TextInput
//         style={styles.searchBar}
//         placeholder="Search for a fruit..."
//         value={searchText}
//         onChangeText={setSearchText}
//         onChange={()=>search()} // Update the search text as the user types
//       /> */}



//     <View style={styles.container}>
//             <TextInput
//                 style={styles.input}
//                 placeholder={ "finduser."}
//                 value={searchText}
//                 onChangeText={setSearchText}
//                 onChange={()=>search()}
//             />
//         </View>

//     </View>
// <ScrollView>

// {
//     usernaemget.map((item)=>{
//         return(

//             <>


//    <TouchableOpacity style={{backgroundColor:"white",paddingTop:11,marginTop:11}}>

//   {/* <Text style={{color:"green", marginLeft:11,backgroundColor:"white",marginTop:11}}>{item}</Text> */}

//    <TouchableOpacity onPress={()=>adduser(item)} style={{display:'flex',
//      flexDirection:'row', justifyContent:'space-around'


//    }}>
//    <User name="user" size={30} color="#900" />;   
//    <Text> {item}</Text>

//    </TouchableOpacity>




//       </TouchableOpacity> 




//             </>
//         )
//     })
// }
// </ScrollView>





//   </>
//   );
// };

// // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     flexDirection:'row',
// // //     padding: 20,
// // //     backgroundColor: 'red',
// // //     height:'22'


// // //   },
// //   searchBar: {
// //     height: 40,
// //     width:235,
// //     borderColor: '#ccc',
// //     borderWidth: 1,
// //     borderRadius: 5,
// //     marginBottom: 20,
// //     paddingLeft: 10,
// //     fontSize: 16,
// //   },
// //   itemContainer: {
// //     padding: 10,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#ddd',
// //   },
// //   itemText: {
// //     fontSize: 18,
// //   },
// // });

// const styles = StyleSheet.create({
//   container: {
//       margin: 10,
//       padding: 10,
//       backgroundColor: '#fff',
//       borderRadius: 10,
//       shadowColor: '#000',
//       shadowOpacity: 0.1,
//       shadowOffset: { width: 0, height: 2 },
//       shadowRadius: 5,
//       elevation: 3,
//       width:355
//   },
//   input: {
//       height: 40,
//       borderBottomWidth: 1,
//       borderBottomColor: '#ccc',
//       fontSize: 16,
//       paddingHorizontal: 8,
//   },
// });

// export default SearchScreen;



import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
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

  useEffect(() => {
    const getUser = async () => {
      const uname = await AsyncStorage.getItem('username');
      setUsername(uname?.toLowerCase());
    };
    getUser();
  }, []);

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

  const handleSearchInput = (text) => {
    setSearchTerm(text);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => fetchSearchResults(text), 400);
  };

  const handleUserClick = async (clickedUser) => {
    if (!username) {
      Alert.alert('Please login first.');
      return;
    }
    Keyboard.dismiss();

    try {
      const storedChats = await AsyncStorage.getItem('chats');
      let chats = storedChats ? JSON.parse(storedChats) : [];

      const exists = chats.find(
        (c) => c.username.toLowerCase() === clickedUser.username.toLowerCase()
      );

      if (!exists) {
        chats.unshift({ username: clickedUser.username, messages: [] });
        await AsyncStorage.setItem('chats', JSON.stringify(chats));
      }

      navigation.navigate('ChatRoom', { otherUser: clickedUser.username });
    } catch (err) {
      console.log('Error storing chat:', err);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableRipple
      style={styles.cardWrap}
      onPress={() => handleUserClick(item)}
      rippleColor="rgba(0,0,0,0.1)"
      borderless
    >
      <Card style={styles.card}>
        <Card.Title
          title={item.username}
          titleStyle={styles.cardTitle}
          left={() => (
            <Icon
              name="account-circle"
              size={40}
              color="#555"
              style={{ marginRight: 10 }}
            />
          )}
        />
      </Card>
    </TouchableRipple>
  );

  return (
    <LinearGradient
      colors={['#f5f7fa', '#c3cfe2']}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={styles.heading}>🔍 Find Friends</Text>

        <TextInput
          mode="flat"
          placeholder="Search username..."
          placeholderTextColor="#888"
          value={searchTerm}
          onChangeText={handleSearchInput}
          style={styles.input}
          left={
            <TextInput.Icon
              icon={() => <Icon name="magnify" size={22} color="#555" />}
            />
          }
          theme={{
            colors: {
              text: '#333',
              primary: '#007aff',
              placeholder: '#888',
            },
          }}
        />

        {loading ? (
          <ActivityIndicator
            animating
            size="large"
            color="#007aff"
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
  heading: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  input: {
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  notFound: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#555' },
  cardWrap: { marginVertical: 8, borderRadius: 16, overflow: 'hidden' },
  card: {
    elevation: 3,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: { color: '#333', fontWeight: 'bold', fontSize: 16 },
});
