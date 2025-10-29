




// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/Ionicons';

// import Home from '../screen/tab';
// import ChatListNew from '../screen/newcahtlist';
// import Login from '../screen/loging';
// import PaymentScreen from '../component/payment';
// import IncomingCall from '../component/incomming';
// import RingtoneScreen from '../component/ring';

// const Tab = createBottomTabNavigator();

// export default function BottomTabNavigator() {
//     return (
//         <Tab.Navigator
//             initialRouteName="chatlist"   // 👈 pehle chatlist khulega
//             screenOptions={({ route }) => ({
//                 tabBarIcon: ({ focused, color, size }) => {
//                     let iconName;
//                     if (route.name === 'chatlist') {
//                         iconName = focused ? 'chatbubble' : 'chatbubble-outline';
//                     } else if (route.name === 'Profile') {
//                         iconName = focused ? 'person' : 'person-outline';
//                     } else if (route.name === 'Status') {
//                         // Better status icon
//                         iconName = focused ? 'ellipse' : 'ellipse-outline';
//                     }

//                     return <Icon name={iconName} size={size} color={color} />;
//                 }
//                 ,
//                 tabBarActiveTintColor: 'tomato',
//                 tabBarInactiveTintColor: 'gray',
//                 headerShown: false,
//             })}
//         >
//             <Tab.Screen name="chatlist" component={ChatListNew} />
//             <Tab.Screen name="Status" component={Login} />
//             <Tab.Screen name="Profile" component={PaymentScreen} />
//         </Tab.Navigator>
//     );
// }





















import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import ChatListNew from '../screen/newcahtlist';
import Login from '../screen/loging';
import PaymentScreen from '../component/payment';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
    return (
        <Tab.Navigator
            initialRouteName="chatlist"
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: true,
                tabBarStyle: {
                    backgroundColor: '#075E54', // WhatsApp green
                    borderTopWidth: 0,
                    height: 60,
                    paddingBottom: 5,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#fff',
                },
                tabBarActiveTintColor: '#fff',
                tabBarInactiveTintColor: '#D1D5DB',
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    let iconColor = focused ? '#fff' : '#D1D5DB';
                    if (route.name === 'chatlist') {
                        iconName = focused ? 'chatbubble' : 'chatbubble-outline';
                    } else if (route.name === 'Status') {
                        iconName = focused ? 'ellipse' : 'ellipse-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }
                    return <Icon name={iconName} size={24} color={iconColor} />;
                },
            })}
        >
            <Tab.Screen name="chatlist" component={ChatListNew} options={{ tabBarLabel: 'Chats' }} />
            <Tab.Screen name="Status" component={Login} options={{ tabBarLabel: 'Status' }} />
            <Tab.Screen name="Profile" component={PaymentScreen} options={{ tabBarLabel: 'Profile' }} />
        </Tab.Navigator>
    );
}
