import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import CreatePasswordScreen from '../screen/passwordscrren';
import ChatList from '../screen/newcahtlist';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeStack" component={CreatePasswordScreen} />
      <Stack.Screen name="ProfileStack" component={ChatList} />
    </Stack.Navigator>
  );
}

