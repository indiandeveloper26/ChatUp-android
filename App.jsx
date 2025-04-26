// // In App.js in a new project

// import * as React from 'react';
// import { View, Text, Button, TouchableOpacity } from 'react-native';
// import { NavigationContainer, useNavigation } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import call from './src/screen/calculaotr';
// import adduer from './src/component/adduser';
// import loging from './src/screen/loging';
// import Sing from './src/screen/singup';
// import SearchScreen from './src/component/searchbar';
// import room from './src/screen/chatroom';
// import test from './src/component/test';
// import roomc from './src/screen/room';
// import ChatListScreen from './src/component/what-chat';
// function HomeScreen() {
//   let naviation=useNavigation()
//   return (
//     <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//       <Text>Home Screen</Text>

//       <Button onPress={()=>naviation.navigate("Call")} title='go now'></Button>
//     </View>
//   );
// }

// const Stack = createNativeStackNavigator();

// function RootStack() {
//   return (
//     <Stack.Navigator>

// {/* <Stack.Screen name="test" component={test} /> */}
//             <Stack.Screen name="Call" component={call} />
//            {/* <Stack.Screen
           
//            options={{
//             headerLeft: () => (
//             <TouchableOpacity>
//                <Button title='hell' onPress={()=>naviation.navigate('Call')}></Button>
//             </TouchableOpacity>
//             ),
//           }}
           
//            name="adduser" component={adduer} /> */}

// <Stack.Screen
//   name="adduser"
//   component={call}
//   options={({ navigation }) => ({
//     title: 'Add User',
//     headerLeft: () => (
//       <TouchableOpacity
//         onPress={() => navigation.navigate('Call')}
//         style={{ marginLeft: 10, padding: 5 }}
//       >
//         <Text style={{ fontSize: 16, color: '#007bff' }}>Back to Call</Text>
//       </TouchableOpacity>
//     ),
//     headerStyle: {
//       backgroundColor: '#fff',
//       elevation: 3,
//     },
//     headerTitleStyle: {
//       fontWeight: 'bold',
//     },
//   })}
// />
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="loging" component={loging} />
//       <Stack.Screen name="search" component={SearchScreen} />

//       <Stack.Screen name="singup" component={Sing} />
//       {/* <Stack.Screen name="room" component={room} /> */}
//       <Stack.Screen name="room" component={room} />
//       {/* <Stack.Screen name="roomc" component={roomc} /> */}
//     </Stack.Navigator>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//       <RootStack />
//     </NavigationContainer>
//   );
// }


// In App.js in a new project

import * as React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import call from './src/screen/calculaotr';
import loging from './src/screen/loging';

import adduer from './src/component/adduser';
import Sing from './src/screen/singup';
import LoginScreen from './src/screen/loging';
import { MessageProvider } from './src/screen/MessageContext.js';
import ChatList from './src/screen/ChatList.js.jsx';
import chatromm from './src/screen/chatromm.jsx';
import SearchScreen from './src/component/searchbar.jsx';
import searchbar from './src/component/searchbar.jsx';
import SearchableChatList from './src/component/searchbar.jsx';
import newcal from './src/component/newcal.jsx';
import banenr from './src/component/banenr.jsx';




const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>
            
          <Stack.Screen name="call" component={newcal} />
           <Stack.Screen name="serach" component={SearchableChatList} />
           <Stack.Screen name="banner" component={banenr} />
      <Stack.Screen name="loging" component={LoginScreen} />
      <Stack.Screen name="chatlist" component={ChatList} />
      <Stack.Screen name="chatroom" component={chatromm} />
      {/* <Stack.Screen name="chatroom" component={SearchScreen} /> */}
      <Stack.Screen name="singup" component={Sing} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (

<MessageProvider>
<NavigationContainer>
      <RootStack/>
    </NavigationContainer>
</MessageProvider>


 
  );
}