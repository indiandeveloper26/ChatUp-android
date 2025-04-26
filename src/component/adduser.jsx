




// // import React, { useEffect, useState } from 'react';
// // import { View, Text, Button, TextInput, FlatList, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';
// // import axios from 'axios';
// // import Icon from 'react-native-vector-icons/AntDesign';
// // import User from 'react-native-vector-icons/EvilIcons';



// // const adduer = () => {
// //   const [delate, setdelta] = useState(1)
// // const [alluser, setalluser] = useState()
// //   const [usernmae, setusernmae] = useState()
// //   const [loding, setloding] = useState(true)

// //   let userlocal=async()=>{
// //     const getusrname= await AsyncStorage.getItem('username')
// //     setusernmae(getusrname)
// //     // Alert.alert(getusrname)
// //   }

 

 
// //   // Alert.alert("username",JSON.stringify(item))


// //   useEffect(() => {
// //   //  console.warn('aalluser',alluser)
// //   getall()
// //   userlocal()
   
// //   }, [delate])

// //   const getall=async()=>{
// //     try {
// //       const gtapi=await axios.post('http://192.168.31.144:4000/saveuser/alluser',{usernamee:usernmae})
  
 
// //      console.warn('dataapi',gtapi)
// //    setloding(false)
// //    Alert.alert("api cfalling",usernmae)
// //         // setalluser(gtapi.data.data.addusername)
// //     } catch (error) {
// //       Alert.alert("error")
// //       console.warn('eror',error)
// //     }
  
     
// //     }

// //     useEffect(() => {
      
// //     Alert.alert("username",usernmae)
     
// //     }, [])
    
  

// //     let navigation= useNavigation()
// //         // const { sadduser } = route.params

// //   const [data, setData] = useState([]);
// //   const [newItem, setNewItem] = useState('');

// //   // Load Data from AsyncStorage
// //   const loadData = async () => {
// //     try {
// //       const storedData = await AsyncStorage.getItem('myArray');
// //       if (storedData) {
// //         setData(JSON.parse(storedData));
// //       }
// //     } catch (error) {
// //       console.error('Error loading data:', error);
// //     }
// //   };

// //   // Save Data to AsyncStorage
// //   const saveData = async (newData) => {
// //     try {
// //       await AsyncStorage.setItem('myArray', JSON.stringify(newData));
// //       console.log('Data saved successfully!');
// //     } catch (error) {
// //       console.error('Error saving data:', error);
// //     }
// //   };

// //   // Add New Item
// //   const addItem = async() => {
// //     // const updatedData = [...data, { id: Date.now().toString(), name: 'sahilindia' }];
// //     // setData(updatedData);
// //     // saveData(updatedData);

// //   const adduser= (await axios.post('http://192.168.31.144:4000/saveuser/adduser',{adduser:item,username:usernmae})).data

// //       Alert.alert('username sase ',JSON.stringify(adduser))
// //   };

// //   // Delete Item
// //   const deleteItem = async(id) => {
  
// //     const delate= (await axios.post('http://192.168.31.144:4000/delate',{id})).data

 
// //     setdelta((pre)=>pre+1)
// //   };

// //   useEffect(() => {
// //     loadData();
// //     addItem()
// //   }, []);

// //   return (
// //  <>
 
 
// //  {
// //   loding?<Text style={{fontSize:44,textAlign:'center'}}>       <ActivityIndicator size="large" color="#00ff00" /></Text>:
// //   <View style={styles.container}>


  


// //   <TouchableOpacity onPress={()=>navigation.navigate('serach')} style={{margin:3, display:'flex', justifyContent:'center', alignItems:"center"}} >
// // <Text> 
// // <Icon name="adduser" size={30} color="#900" />;   

// //   </Text>      
// //   </TouchableOpacity>
// //       <FlatList
// //         data={alluser}
// //         keyExtractor={(item) => item.id}
// //         renderItem={({ item}) => (
// //       <TouchableOpacity onPress={()=>navigation.navigate('room',{item})}>

// // <View style={styles.itemContainer}>
// // <Text style={{marginRight:55}}>         
  
// //    <User name="user" size={50} color="green"  />;  
// // </Text>
// //             <Text style={styles.itemText}>{item.adduser}</Text>
           
// //             <TouchableOpacity style={{marginLeft:112}} onPress={()=>deleteItem(item._id)} >
// //            <Icon name="delete" size={30} color="#900" />;   

// //            </TouchableOpacity  >      
// //                </View>
// //       </TouchableOpacity>
// //         )}
// //       />

// //     </View>
// //  }
// //  </>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     padding: 20,
// //     backgroundColor: '#f9f9f9',
// //     flex: 1,
// //   },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: '#ccc',
// //     padding: 8,
// //     marginBottom: 10,
// //     borderRadius: 5,
// //     backgroundColor: 'white',
// //   },
// //   itemContainer: {
// //     flexDirection: 'row',
  
// //     alignItems: 'center',
// //     padding: 10,
// //     backgroundColor: '#fff',
// //     borderBottomWidth: 1,
// //     borderColor: '#ddd',
// //     marginVertical: 5,
// //     borderRadius: 5,
// //   },
// //   itemText: {
// //     fontSize: 16,
// //   },
// // });

// // export default adduer;








// import React, { useEffect, useState } from 'react';
// import { View, Text, Button, TextInput, FlatList, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/AntDesign';
// import User from 'react-native-vector-icons/EvilIcons';
// import axios from 'axios';


// const adduer = ({route}) => {

//     // const { usernamem} = route.params;

//     // Alert.alert("yes",usernamem)
//   const [delate, setdelta] = useState(1)
// const [alluser, setalluser] = useState()
//   const [usernmae, setusernmae] = useState()
//   const [loding, setloding] = useState(true)

//   let userlocal=async()=>{
//     const getusrname= await AsyncStorage.getItem('username')
//     setusernmae(getusrname)
//     try {
//     const getusrname= await AsyncStorage.getItem('username')
//     const gtapi=await axios.post('http://192.168.31.144:4000/saveuser/alluser',{usernamee:getusrname})
    
//     //   Alert.alert('userdd',usernmae)
//        console.warn('dataapi',gtapi.data.datatt. addusername)
//      setloding(false)
//     //  Alert.alert("api cfalling")
//           setalluser(gtapi.data.datatt. addusername)
//       } catch (error) {
//         // Alert.alert("error")
//         console.warn('eror',error)
//       }
//     // Alert.alert("yes",usernmae)
//   }

//   const getall=async()=>{
//     try {
//       const gtapi=await axios.post('http://192.168.31.144:4000/saveuser/alluser',{usernamee:usernmae})
  
//     Alert.alert('userdd',usernmae)
//      console.warn('dataapi',gtapi.data.datatt. addusername)
//    setloding(false)
//   //  Alert.alert("api cfalling")
//         setalluser(gtapi.data.datatt. addusername)
//     } catch (error) {
//     //   Alert.alert("error")
//       console.warn('eror',error)
//     }
  
     
//     }

 
//   // Alert.alert("username",JSON.stringify(item))


//   useEffect(() => {
//   //  console.warn('aalluser',alluser)
//   getall()
//   userlocal()
   
//   }, [delate])
  

//     let navigation= useNavigation()
//         // const { sadduser } = route.params

//   const [data, setData] = useState([]);
//   const [newItem, setNewItem] = useState('');

//   // Load Data from AsyncStorage
//   const loadData = async () => {
//     try {
//       const storedData = await AsyncStorage.getItem('myArray');
//       if (storedData) {
//         setData(JSON.parse(storedData));
//       }
//     } catch (error) {
//       console.error('Error loading data:', error);
//     }
//   };

//   // Save Data to AsyncStorage
//   const saveData = async (newData) => {
//     try {
//       await AsyncStorage.setItem('myArray', JSON.stringify(newData));
//       console.log('Data saved successfully!');
//     } catch (error) {
//       console.error('Error saving data:', error);
//     }
//   };

//   // Add New Item
//   const addItem = async() => {
//     // const updatedData = [...data, { id: Date.now().toString(), name: 'sahilindia' }];
//     // setData(updatedData);
//     // saveData(updatedData);

//   const adduser= (await axios.post('https://final-chat-sever-1-1.onrender.com/saveuser/adduser',{adduser:item,username:usernmae})).data

//       Alert.alert('username sase ',JSON.stringify(adduser))
//   };

//   // Delete Item
//   const deleteItem = async(id) => {
  
//     const delate= (await axios.post('http://192.168.31.144:4000/delate',{id})).data

 
//     setdelta((pre)=>pre+1)
//   };

//   useEffect(() => {
//     loadData();
//     addItem()
//   }, []);

//   return (
//  <>
 
 
//  {
//   loding?<Text style={{fontSize:44,textAlign:'center'}}>       <ActivityIndicator size="large" color="#00ff00" /></Text>:
//   <View style={styles.container}>


  


//   <TouchableOpacity onPress={()=>navigation.navigate('search',{usernmae})} style={{margin:3, display:'flex', justifyContent:'center', alignItems:"center"}} >
// <Text> {usernmae} <Button onPress={()=>navigation.navigate('Call')} title='fsdf'></Button>
// <Icon name="adduser" size={30} color="#900" />;   

//   </Text>     
//   </TouchableOpacity>
//       <FlatList
//         data={alluser}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item}) => (
//       <TouchableOpacity onPress={()=>navigation.navigate('room',{item})}>

// <View style={styles.itemContainer}>
// <Text style={{marginRight:55}}>         
  
//    <User name="user" size={50} color="green"  />;  
// </Text>
//             <Text style={styles.itemText}>{item.adduser}</Text>
           
//             <TouchableOpacity style={{marginLeft:112}} onPress={()=>deleteItem(item._id)} >
//            <Icon name="delete" size={30} color="#900" />;   

//            </TouchableOpacity  >      
//                </View>
//       </TouchableOpacity>
//         )}
//       />

//     </View>
//  }
//  </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: '#f9f9f9',
//     flex: 1,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 8,
//     marginBottom: 10,
//     borderRadius: 5,
//     backgroundColor: 'white',
//   },
//   itemContainer: {
//     flexDirection: 'row',
  
//     alignItems: 'center',
//     padding: 10,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderColor: '#ddd',
//     marginVertical: 5,
//     borderRadius: 5,
//   },
//   itemText: {
//     fontSize: 16,
//   },
// });

// export default adduer;






import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';
import User from 'react-native-vector-icons/EvilIcons';
import axios from 'axios';
import ChatListScreen from './what-chat';
import { io } from 'socket.io-client';

const API_BASE_URL = 'http://192.168.31.144:4000'; // Change if deploying






const adduer = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const fetchUsernameAndUsers = async () => {

// Alert.alert("hell")
    try {
      const storedUsername = await AsyncStorage.getItem('username');
      setUsername(storedUsername);
       Alert.alert("usernmae",storedUsername)
      const response = await axios.post(`${API_BASE_URL}/saveuser/alluser`, { usernamee:storedUsername });
      setAllUsers(response.data.datatt.addusername);
    } catch (error) {
      console.warn('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.post(`${API_BASE_URL}/delate`, { id });
      fetchUsernameAndUsers(); // Refresh list after delete
    } catch (error) {
      console.warn('Error deleting user:', error);
    }
  };

  // useEffect(() => {
  //   const joinChat = async () => {
  //     const storedUsername = await AsyncStorage.getItem('username');
  //     if (storedUsername) {
  //       setUsername(storedUsername);

  //       // Connect and setup listeners
  //       if (!socket.connected) {
  //         socket.connect();
  //       }

  //       socket.emit('setUsername', storedUsername);

  //       socket.on('usernameSet', (msg) => {
  //         console.log(msg);
  //         setConnected(true);
  //       });

  //       socket.on('privateMessage', (data) => {
  //         setMessages((prev) => [...prev, data]);
  //       });

  //       socket.on('disconnect', () => {
  //         console.log('Disconnected from server');
  //         setConnected(false);
  //       });
  //     }
  //   };

  //   joinChat();

  //   // Cleanup on unmount
  //   return () => {
  //     socket.off('privateMessage');
  //     socket.off('usernameSet');
  //     // 👇 Don't disconnect here, so when user comes back, socket is still connected
  //   };
  // }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00ff00" />
        <Text>Loading..ggg.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* <TouchableOpacity
        onPress={() => navigation.navigate('search', { username })}
        style={styles.addUserButton}
      >
        <Icon name="adduser" size={30} color="#900" /> <Button onPress={()=>navigation.navigate("singup")} title=' gjo'></Button>
      </TouchableOpacity>

      <FlatList
        data={allUsers}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('room', { item })}>
            <View style={styles.itemContainer}>
              <User name="user" size={50} color="green" />
              <Text style={styles.itemText}>{item.adduser}</Text>
              <TouchableOpacity onPress={() => deleteUser(item._id)}>
                <Icon name="delete" size={30} color="#900" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      /> */}
    </View>

    // <ChatListScreen alluser={allUsers}/>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addUserButton: {
    alignItems: 'center',
    marginBottom: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    marginVertical: 5,
    borderRadius: 5,
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 16,
    flex: 1,
    marginLeft: 10,
  },
});

export default adduer;
