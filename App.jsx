

// import * as React from 'react';
// import { View, Text } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import call from './src/screen/calculaotr';
// import loging from './src/screen/loging';

// import adduer from './src/component/adduser';
// import Sing from './src/screen/singup';
// import LoginScreen from './src/screen/loging';
// import ChatList from './src/screen/ChatList.js.jsx';
// import chatromm from './src/screen/chatromm.jsx';
// import SearchScreen from './src/component/searchbar.jsx';
// import searchbar from './src/component/searchbar.jsx';
// import SearchableChatList from './src/component/searchbar.jsx';
// import newcal from './src/component/newcal.jsx';
// import Chatlistnew from './src/screen/newcahtlist.jsx';
// import Chatroom from './src/screen/chatromm.jsx';
// import ChatRoom from './src/screen/room.jsx';
// import { MessageProvider } from './src/screen/MessageContext.js.jsx';




// const Stack = createNativeStackNavigator();

// function RootStack() {
//   return (
//     <Stack.Navigator>
            
//           <Stack.Screen name="call" component={newcal} />
//            <Stack.Screen name="serach" component={SearchableChatList} />
//       <Stack.Screen name="loging" component={LoginScreen} />
//       <Stack.Screen name="chatlist" component={Chatlistnew} />
//       <Stack.Screen name="chatroom" component={ChatRoom} />
//       {/* <Stack.Screen name="chatroom" component={SearchScreen} /> */}
//       <Stack.Screen name="singup" component={Sing} />
//     </Stack.Navigator>
//   );
// }

// export default function App() {
//   return (

//   <MessageProvider>
// <NavigationContainer>
//       <RootStack/>
//     </NavigationContainer>
//   </MessageProvider>




 
//   );
// }
















import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import newcal from './src/component/newcal.jsx';
import SearchableChatList from './src/component/searchbar.jsx';
import LoginScreen from './src/screen/loging';
import Sing from './src/screen/singup';
import Chatlistnew from './src/screen/newcahtlist.jsx';
import ChatRoom from './src/screen/room.jsx';
// ✅ Check file name & extension

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="call" component={newcal} />
      <Stack.Screen name="search" component={SearchableChatList} />
      <Stack.Screen name="loging" component={LoginScreen} />
      <Stack.Screen name="chatlist" component={Chatlistnew} />
      <Stack.Screen name="chatroom" component={ChatRoom} />
      <Stack.Screen name="singup" component={Sing} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
 
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>



  );
}
