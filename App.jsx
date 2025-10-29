














import React, { useEffect, useState } from "react";
import {
  NavigationContainer,
  DefaultTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, StyleSheet, AppState } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ErrorBoundary } from "react-error-boundary";


import ChatListNew from "./src/screen/newcahtlist";
import ChatRoom from "./src/screen/testimgroom";
import SearchBar from "./src/sub-componet/searchbar.jsx";
import Sing from "./src/screen/singup.jsx";
import CalculatorScreen from "./src/component/newcal.jsx";
import PasswordScreen from "./src/screen/passwordscrren.jsx";
import Passcrate from "./src/screen/passcrate.jsx";
import { ChatProvider } from "./src/component/contexapi.jsx";
import MyScreen from "./src/screen/test.jsx";
import PaymentScreen from "./src/component/payment.jsx";
import Partner from "./src/component/partner.jsx";
import GeminiChatScreen from "./src/component/chatbot.jsx";
import Home from "./src/screen/tab";
import BottomTabNavigator from "./src/navigation/bottom.js";
import Login from "./src/screen/loging.jsx";
import { Text } from "react-native-paper";
import { ErrorFallback } from "./src/SafeWrapper.jsx";
import newcal from "./src/component/newcal.jsx";
import searchbar from "./src/component/searchbar.jsx";
import IncomingCall from "./src/component/incomming.jsx";

import WhatsApplayout from "./src/component/layout.jsx";
import GroupsScreen from "./src/component/group.jsx";
import GroupChatRoom from "./src/component/groupchatroom.jsx";

// ✅ AppStateRedirector
function AppStateRedirector({ children }) {
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextState) => {
      setShowOverlay(nextState === "background");
    });
    return () => subscription.remove();
  }, []);

  return (
    <>
      {children}
      {showOverlay && (
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "#000",
            opacity: 1,
            zIndex: 999,
          }}
        />
      )}
    </>
  );
}

// ✅ Navigators
const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();

// // ✅ Custom dark theme
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#fff", // screen background white
    card: "#000",       // header dark
    text: "#000",       // screen text black
  },
};





// function BottomTabNavigator() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarStyle: { backgroundColor: "#000" },
//         tabBarActiveTintColor: "#fff",
//         tabBarInactiveTintColor: "gray",
//         tabBarIcon: ({ color, size }) => {
//           let iconName;
//           if (route.name === "Home") iconName = "home";
//           else if (route.name === "ChatList") iconName = "chatbubble";
//           else if (route.name === "Partner") iconName = "people";
//           else if (route.name === "Settings") iconName = "settings";
//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//       })}
//     >
//       <Tab.Screen name="Home" component={Home} />
//       <Tab.Screen name="ChatList" component={ChatListNew} />
//       <Tab.Screen name="Partner" component={Partner} />
//       <Tab.Screen name="Settings" component={MyScreen} />
//     </Tab.Navigator>
//   );
// }

// ✅ Root App
export default function App() {
  return (

    <ErrorBoundary FallbackComponent={ErrorFallback}>





      <ChatProvider>
        <NavigationContainer theme={MyTheme}>
          <AppStateRedirector>

            <WhatsApplayout />
            <IncomingCall />
            <Stack.Navigator
              screenOptions={{
                headerShown: false,
                animation: "slide_from_right",
                contentStyle: { backgroundColor: "#000" },
              }}
            >
              {/* 🔑Auth Screens  */}
              {/* <Stack.Screen name="loging" component={Login} />
              <Stack.Screen name="singup" component={Sing} /> */}

              <Stack.Screen name="MainTabs" component={BottomTabNavigator} />


              <Stack.Screen name="search" component={searchbar} />
              <Stack.Screen
                name="chatroom"
                component={ChatRoom}
                options={{
                  headerShown: true,
                  headerStyle: { backgroundColor: "#000" },
                  headerTintColor: "#fff",
                  headerTitleAlign: "center",
                }}
              />

              <Stack.Screen name="pyment" component={PaymentScreen} />
              <Stack.Screen name="password" component={PasswordScreen} />
              <Stack.Screen name="partner" component={Partner} />
              <Stack.Screen name="passcrate" component={Passcrate} />
              <Stack.Screen name="ChatRoom" component={ChatRoom} />
              <Stack.Screen name="GroupList" component={GroupsScreen} />
              <Stack.Screen name="chatbot" component={GeminiChatScreen} />
              <Stack.Screen name="incommingcall" component={IncomingCall} />
              <Stack.Screen name="call" component={newcal} />
              <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
            </Stack.Navigator>
          </AppStateRedirector>
        </NavigationContainer>
      </ChatProvider>

    </ErrorBoundary>
  );
}

