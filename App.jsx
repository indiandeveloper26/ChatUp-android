// In App.js in a new project

import * as React from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import call from './src/screen/calculaotr';
import adduer from './src/component/adduser';
import loging from './src/screen/loging';
import Sing from './src/screen/singup';
import SearchScreen from './src/component/searchbar';
import room from './src/screen/chatroom';
import test from './src/component/test';
import roomc from './src/screen/room';
function HomeScreen() {
  let naviation=useNavigation()
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>

      <Button onPress={()=>naviation.navigate("Call")} title='go now'></Button>
    </View>
  );
}

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>

{/* <Stack.Screen name="test" component={test} /> */}
            <Stack.Screen name="Call" component={call} />
           {/* <Stack.Screen
           
           options={{
            headerLeft: () => (
            <TouchableOpacity>
               <Button title='hell' onPress={()=>naviation.navigate('Call')}></Button>
            </TouchableOpacity>
            ),
          }}
           
           name="adduser" component={adduer} /> */}

<Stack.Screen
  name="adduser"
  component={adduer}
  options={({ navigation }) => ({
    title: 'Add User',
    headerLeft: () => (
      <TouchableOpacity
        onPress={() => navigation.navigate('Call')}
        style={{ marginLeft: 10, padding: 5 }}
      >
        <Text style={{ fontSize: 16, color: '#007bff' }}>Back to Call</Text>
      </TouchableOpacity>
    ),
    headerStyle: {
      backgroundColor: '#fff',
      elevation: 3,
    },
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  })}
/>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="loging" component={loging} />
      <Stack.Screen name="search" component={SearchScreen} />

      <Stack.Screen name="singup" component={Sing} />
      {/* <Stack.Screen name="room" component={room} /> */}
      <Stack.Screen name="room" component={roomc} />
      {/* <Stack.Screen name="roomc" component={roomc} /> */}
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