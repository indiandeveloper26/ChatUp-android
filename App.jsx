





// // // // import React, { useContext } from "react";
// // // // import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
// // // // import { createNativeStackNavigator } from "@react-navigation/native-stack";
// // // // import { View, StyleSheet, AppState } from "react-native";
// // // // import { ErrorBoundary } from "react-error-boundary";

// // // // import { ChatProvider, ChatContext } from "./src/component/contexapi.jsx";

// // // // import ChatListNew from "./src/screen/newcahtlist";
// // // // import ChatRoom from "./src/screen/Chatroomm.jsx";
// // // // import SearchBar from "./src/sub-componet/searchbar.jsx";
// // // // import Sing from "./src/screen/singup.jsx";
// // // // import PasswordScreen from "./src/screen/passwordscrren.jsx";
// // // // import Passcrate from "./src/screen/passcrate.jsx";
// // // // import PaymentScreen from "./src/component/payment.jsx";
// // // // import Partner from "./src/component/partner.jsx";
// // // // import GeminiChatScreen from "./src/component/chatbot.jsx";
// // // // import Login from "./src/screen/loging.jsx";
// // // // import WhatsApplayout from "./src/component/layout.jsx";
// // // // import GroupsScreen from "./src/component/group.jsx";
// // // // import GroupChatRoom from "./src/component/groupchatroom.jsx";
// // // // import IncomingCall from "./src/component/incomming.jsx";
// // // // import NewCall from "./src/component/newcal.jsx";
// // // // import BottomTabNavigator from "./src/navigation/bottom.js";
// // // // import Notification from "./src/component/notification/Notification.jsx";
// // // // import { ErrorFallback } from "./src/SafeWrapper.jsx";

// // // // const Stack = createNativeStackNavigator();

// // // // // ✅ Overlay when app goes background
// // // // function AppStateRedirector({ children }) {
// // // //   const [showOverlay, setShowOverlay] = React.useState(false);

// // // //   React.useEffect(() => {
// // // //     const sub = AppState.addEventListener("change", (next) => {
// // // //       setShowOverlay(next === "background");
// // // //     });
// // // //     return () => sub.remove();
// // // //   }, []);

// // // //   return (
// // // //     <>
// // // //       {children}
// // // //       {showOverlay && (
// // // //         <View
// // // //           style={{
// // // //             ...StyleSheet.absoluteFillObject,
// // // //             backgroundColor: "#000",
// // // //             opacity: 1,
// // // //             zIndex: 999,
// // // //           }}
// // // //         />
// // // //       )}
// // // //     </>
// // // //   );
// // // // }

// // // // // ✅ Custom theme
// // // // const MyTheme = {
// // // //   ...DefaultTheme,
// // // //   colors: {
// // // //     ...DefaultTheme.colors,
// // // //     background: "#fff",
// // // //     card: "#000",
// // // //     text: "#000",
// // // //   },
// // // // };

// // // // function MainApp() {
// // // //   const { layouthide, logied, myUsername } = useContext(ChatContext);

// // // //   return (
// // // //     <NavigationContainer theme={MyTheme}>
// // // //       <AppStateRedirector>
// // // //         {22 && <WhatsApplayout />}
// // // //         <IncomingCall />
// // // //         <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: "#000" } }}>
// // // //           {logied ? (
// // // //             <>
// // // //               <Stack.Screen name="ChatList" component={BottomTabNavigator} />
// // // //               <Stack.Screen name="SearchUser" component={SearchBar} />
// // // //               <Stack.Screen name="ChatRoom" component={ChatRoom} />
// // // //               <Stack.Screen name="GroupList" component={GroupsScreen} />
// // // //               <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
// // // //               <Stack.Screen name="Password" component={PasswordScreen} />
// // // //               <Stack.Screen name="Payment" component={PaymentScreen} />
// // // //               <Stack.Screen name="Partner" component={Partner} />
// // // //               <Stack.Screen name="Passcrate" component={Passcrate} />
// // // //               <Stack.Screen name="ChatBot" component={GeminiChatScreen} />
// // // //               <Stack.Screen name="Call" component={NewCall} />
// // // //               <Stack.Screen name="IncomingCall" component={IncomingCall} />
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <Stack.Screen name="Login" component={Login} />
// // // //               <Stack.Screen name="Sing" component={Sing} />
// // // //             </>
// // // //           )}
// // // //         </Stack.Navigator>
// // // //       </AppStateRedirector>
// // // //     </NavigationContainer>
// // // //   );
// // // // }

// // // // // ✅ Root Wrapper
// // // // export default function App() {
// // // //   return (
// // // //     <ErrorBoundary FallbackComponent={ErrorFallback}>
// // // //       <ChatProvider>
// // // //         <MainApp />
// // // //         <Notification />
// // // //       </ChatProvider>
// // // //     </ErrorBoundary>
// // // //   );
// // // // }




















// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   NavigationContainer,
// // //   DefaultTheme,
// // // } from "@react-navigation/native";
// // // import { createNativeStackNavigator } from "@react-navigation/native-stack";
// // // import { View, StyleSheet, AppState } from "react-native";
// // // import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// // // import { ErrorBoundary } from "react-error-boundary";


// // // import ChatListNew from "./src/screen/newcahtlist";

// // // import SearchBar from "./src/sub-componet/searchbar.jsx";
// // // import Sing from "./src/screen/singup.jsx";
// // // import CalculatorScreen from "./src/component/newcal.jsx";
// // // import PasswordScreen from "./src/screen/passwordscrren.jsx";
// // // import Passcrate from "./src/screen/passcrate.jsx";
// // // import { ChatProvider } from "./src/component/contexapi.jsx";
// // // import MyScreen from "./src/screen/test.jsx";
// // // import PaymentScreen from "./src/component/payment.jsx";
// // // import Partner from "./src/component/partner.jsx";
// // // import GeminiChatScreen from "./src/component/chatbot.jsx";
// // // import Home from "./src/screen/tab";
// // // import BottomTabNavigator from "./src/navigation/bottom.js";
// // // import Login from "./src/screen/loging.jsx";
// // // import { Text } from "react-native-paper";
// // // import { ErrorFallback } from "./src/SafeWrapper.jsx";
// // // import newcal from "./src/component/newcal.jsx";
// // // import searchbar from "./src/component/searchbar.jsx";
// // // import IncomingCall from "./src/component/incomming.jsx";

// // // import WhatsApplayout from "./src/component/layout.jsx";
// // // import GroupsScreen from "./src/component/group.jsx";
// // // import GroupChatRoom from "./src/component/groupchatroom.jsx";
// // // import ChatRoom from "./src/screen/chatroom.jsx";

// // // // ✅ AppStateRedirector
// // // function AppStateRedirector({ children }) {
// // //   const [showOverlay, setShowOverlay] = useState(false);

// // //   useEffect(() => {
// // //     const subscription = AppState.addEventListener("change", (nextState) => {
// // //       setShowOverlay(nextState === "background");
// // //     });
// // //     return () => subscription.remove();
// // //   }, []);

// // //   return (
// // //     <>
// // //       {children}
// // //       {showOverlay && (
// // //         <View
// // //           style={{
// // //             ...StyleSheet.absoluteFillObject,
// // //             backgroundColor: "#000",
// // //             opacity: 1,
// // //             zIndex: 999,
// // //           }}
// // //         />
// // //       )}
// // //     </>
// // //   );
// // // }

// // // // ✅ Navigators
// // // const Stack = createNativeStackNavigator();
// // // // const Tab = createBottomTabNavigator();

// // // // // ✅ Custom dark theme
// // // const MyTheme = {
// // //   ...DefaultTheme,
// // //   colors: {
// // //     ...DefaultTheme.colors,
// // //     background: "#fff", // screen background white
// // //     card: "#000",       // header dark
// // //     text: "#000",       // screen text black
// // //   },
// // // };





// // // // function BottomTabNavigator() {
// // // //   return (
// // // //     <Tab.Navigator
// // // //       screenOptions={({ route }) => ({
// // // //         headerShown: false,
// // // //         tabBarStyle: { backgroundColor: "#000" },
// // // //         tabBarActiveTintColor: "#fff",
// // // //         tabBarInactiveTintColor: "gray",
// // // //         tabBarIcon: ({ color, size }) => {
// // // //           let iconName;
// // // //           if (route.name === "Home") iconName = "home";
// // // //           else if (route.name === "ChatList") iconName = "chatbubble";
// // // //           else if (route.name === "Partner") iconName = "people";
// // // //           else if (route.name === "Settings") iconName = "settings";
// // // //           return <Ionicons name={iconName} size={size} color={color} />;
// // // //         },
// // // //       })}
// // // //     >
// // // //       <Tab.Screen name="Home" component={Home} />
// // // //       <Tab.Screen name="ChatList" component={ChatListNew} />
// // // //       <Tab.Screen name="Partner" component={Partner} />
// // // //       <Tab.Screen name="Settings" component={MyScreen} />
// // // //     </Tab.Navigator>
// // // //   );
// // // // }

// // // // ✅ Root App
// // // export default function App() {
// // //   return (

// // //     <ErrorBoundary FallbackComponent={ErrorFallback}>





// // //       <ChatProvider>
// // //         <NavigationContainer theme={MyTheme}>
// // //           <AppStateRedirector>

// // //             <WhatsApplayout />
// // //             <IncomingCall />
// // //             <Stack.Navigator
// // //               screenOptions={{
// // //                 headerShown: false,
// // //                 animation: "slide_from_right",
// // //                 contentStyle: { backgroundColor: "#000" },
// // //               }}
// // //             >
// // //               {/* 🔑Auth Screens  */}
// // //               {/* <Stack.Screen name="loging" component={Login} />
// // //               <Stack.Screen name="singup" component={Sing} /> */}

// // //               <Stack.Screen name="MainTabs" component={BottomTabNavigator} />


// // //               <Stack.Screen name="search" component={searchbar} />
// // //               <Stack.Screen
// // //                 name="chatroom"
// // //                 component={ChatRoom}
// // //                 options={{
// // //                   headerShown: true,
// // //                   headerStyle: { backgroundColor: "#000" },
// // //                   headerTintColor: "#fff",
// // //                   headerTitleAlign: "center",
// // //                 }}
// // //               />

// // //               <Stack.Screen name="pyment" component={PaymentScreen} />
// // //               <Stack.Screen name="password" component={PasswordScreen} />
// // //               <Stack.Screen name="partner" component={Partner} />
// // //               <Stack.Screen name="passcrate" component={Passcrate} />
// // //               <Stack.Screen name="ChatRoom" component={ChatRoom} />
// // //               <Stack.Screen name="GroupList" component={GroupsScreen} />
// // //               <Stack.Screen name="chatbot" component={GeminiChatScreen} />
// // //               <Stack.Screen name="incommingcall" component={IncomingCall} />
// // //               <Stack.Screen name="call" component={newcal} />
// // //               <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
// // //             </Stack.Navigator>
// // //           </AppStateRedirector>
// // //         </NavigationContainer>
// // //       </ChatProvider>

// // //     </ErrorBoundary>
// // //   );
// // // }





















// // // App.js
// // import React, { useContext } from "react";
// // import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
// // import { createNativeStackNavigator } from "@react-navigation/native-stack";
// // import { View, StyleSheet, AppState } from "react-native";
// // import { ErrorBoundary } from "react-error-boundary";

// // import { ChatProvider, ChatContext } from "./src/component/contexapi.jsx";

// // import ChatRoom from "./src/screen/chatroom.jsx";
// // import SearchBar from "./src/sub-componet/searchbar.jsx";
// // import Sing from "./src/screen/singup.jsx";
// // import PasswordScreen from "./src/screen/passwordscrren.jsx";
// // import Passcrate from "./src/screen/passcrate.jsx";
// // import PaymentScreen from "./src/component/payment.jsx";
// // import Partner from "./src/component/partner.jsx";
// // import GeminiChatScreen from "./src/component/chatbot.jsx";
// // import Login from "./src/screen/loging.jsx";
// // import WhatsApplayout from "./src/component/layout.jsx";
// // import GroupsScreen from "./src/component/group.jsx";
// // import GroupChatRoom from "./src/component/groupchatroom.jsx";
// // import IncomingCall from "./src/component/incomming.jsx";
// // import NewCall from "./src/component/newcal.jsx";
// // import BottomTabNavigator from "./src/navigation/bottom.js";
// // import Notification from "./src/component/notification/Notification.jsx";
// // import { ErrorFallback } from "./src/SafeWrapper.jsx";
// // import NotificationHandler from "./src/component/notification/NotificationHandler.jsx";
// // import videoroom from "./src/component/videoroom.jsx";
// // import PopupAd from "./src/component/ads.jsx";

// // const Stack = createNativeStackNavigator();

// // // ✅ Overlay when app goes background
// // function AppStateRedirector({ children }) {
// //   const [showOverlay, setShowOverlay] = React.useState(false);

// //   React.useEffect(() => {
// //     const sub = AppState.addEventListener("change", (next) => {
// //       setShowOverlay(next === "background");
// //     });
// //     return () => sub.remove();
// //   }, []);

// //   return (
// //     <>
// //       {children}
// //       {showOverlay && (
// //         <View
// //           style={{
// //             ...StyleSheet.absoluteFillObject,
// //             backgroundColor: "#000",
// //             opacity: 1,
// //             zIndex: 999,
// //           }}
// //         />
// //       )}
// //     </>
// //   );
// // }

// // // ✅ Custom theme
// // const MyTheme = {
// //   ...DefaultTheme,
// //   colors: {
// //     ...DefaultTheme.colors,
// //     background: "#fff",
// //     card: "#000",
// //     text: "#000",
// //   },
// // };

// // // ✅ MainApp with context awareness
// // function MainApp({ children }) {
// //   const { login, activechatrom, isPremium, premiumExpiry } = useContext(ChatContext);

// //   return (
// //     <NavigationContainer theme={MyTheme}>
// //       <AppStateRedirector>
// //         {activechatrom && <WhatsApplayout />}
// //         {/* {login && <PopupAd />} */}

// //         <Stack.Navigator
// //           screenOptions={{
// //             headerShown: false,
// //             animation: "slide_from_right",
// //             contentStyle: { backgroundColor: "#000" },
// //           }}
// //         >
// //           {login ? (
// //             <>
// //               <Stack.Screen name="ChatList" component={BottomTabNavigator} />
// //               <Stack.Screen name="SearchUser" component={SearchBar} />
// //               <Stack.Screen name="ChatRoom" component={ChatRoom} />
// //               <Stack.Screen name="GroupList" component={GroupsScreen} />
// //               <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
// //               <Stack.Screen name="Password" component={PasswordScreen} />
// //               <Stack.Screen name="Payment" component={PaymentScreen} />
// //               <Stack.Screen name="Partner" component={Partner} />
// //               <Stack.Screen name="Passcrate" component={Passcrate} />
// //               <Stack.Screen name="ChatBot" component={GeminiChatScreen} />
// //               <Stack.Screen name="videoroom" component={videoroom} />
// //               <Stack.Screen name="Call" component={NewCall} />
// //               <Stack.Screen name="IncomingCall" component={IncomingCall} />
// //             </>
// //           ) : (
// //             <>
// //               <Stack.Screen name="Login" component={Login} />
// //               <Stack.Screen name="Sing" component={Sing} />
// //             </>
// //           )}
// //         </Stack.Navigator>

// //         {/* render overlay components inside NavigationContainer */}
// //         {children}
// //       </AppStateRedirector>
// //     </NavigationContainer>
// //   );
// // }

// // export default function App() {
// //   return (
// //     <ErrorBoundary FallbackComponent={ErrorFallback}>
// //       <ChatProvider>
// //         <MainApp>
// //           {/* overlay components inside MainApp */}
// //           <IncomingCall />
// //           <Notification />
// //           {/* <NotificationHandler /> */}
// //         </MainApp>
// //       </ChatProvider>
// //     </ErrorBoundary>
// //   );
// // }















// // App.js
// import React, { useContext, useEffect, useState } from "react";
// import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { View, StyleSheet, AppState } from "react-native";
// import { ErrorBoundary } from "react-error-boundary";

// import { ChatProvider, ChatContext } from "./src/component/contexapi.jsx";

// import ChatRoom from "./src/screen/chatroom.jsx";
// import SearchBar from "./src/sub-componet/searchbar.jsx";
// import Sing from "./src/screen/singup.jsx";
// import PasswordScreen from "./src/screen/passwordscrren.jsx";
// import Passcrate from "./src/screen/passcrate.jsx";
// import PaymentScreen from "./src/component/payment.jsx";
// import Partner from "./src/component/partner.jsx";
// import GeminiChatScreen from "./src/component/chatbot.jsx";
// import Login from "./src/screen/loging.jsx";
// import WhatsApplayout from "./src/component/layout.jsx";
// import GroupsScreen from "./src/component/group.jsx";
// import GroupChatRoom from "./src/component/groupchatroom.jsx";
// import IncomingCall from "./src/component/incomming.jsx";
// import NewCall from "./src/component/newcal.jsx";
// import BottomTabNavigator from "./src/navigation/bottom.js";
// import Notification from "./src/component/notification/Notification.jsx";
// import { ErrorFallback } from "./src/SafeWrapper.jsx";
// import videoroom from "./src/component/videoroom.jsx";
// import PopupAd from "./src/component/ads.jsx";

// const Stack = createNativeStackNavigator();

// // ✅ Overlay when app goes background
// function AppStateRedirector({ children }) {
//   const [showOverlay, setShowOverlay] = useState(false);

//   useEffect(() => {
//     const sub = AppState.addEventListener("change", (next) => {
//       setShowOverlay(next === "background");
//     });
//     return () => sub.remove();
//   }, []);

//   return (
//     <>
//       {children}
//       {showOverlay && (
//         <View
//           style={{
//             ...StyleSheet.absoluteFillObject,
//             backgroundColor: "#000",
//             opacity: 1,
//             zIndex: 999,
//           }}
//         />
//       )}
//     </>
//   );
// }

// // ✅ Custom theme
// const MyTheme = {
//   ...DefaultTheme,
//   colors: {
//     ...DefaultTheme.colors,
//     background: "#fff",
//     card: "#000",
//     text: "#000",
//   },
// };

// // ✅ MainApp with context awareness and premium check
// function MainApp({ children }) {
//   const { login, activechatrom, isPremium, premiumExpiry } = useContext(ChatContext);
//   const [showPopupAd, setShowPopupAd] = useState(false);

//   // 🔹 Check if PopupAd should show
//   useEffect(() => {
//     if (!isPremium) {
//       setShowPopupAd(true);
//     } else if (premiumExpiry) {
//       const now = new Date();
//       const expiryDate = new Date(premiumExpiry);
//       setShowPopupAd(now > expiryDate); // show ad if premium expired
//     } else {
//       setShowPopupAd(true); // fallback
//     }
//   }, [isPremium, premiumExpiry]);

//   return (
//     <NavigationContainer theme={MyTheme}>
//       <AppStateRedirector>
//         {activechatrom && <WhatsApplayout />}
//         {login && showPopupAd && <PopupAd />} {/* ✅ Conditional PopupAd */}

//         <Stack.Navigator
//           screenOptions={{
//             headerShown: false,
//             animation: "slide_from_right",
//             contentStyle: { backgroundColor: "#000" },
//           }}
//         >
//           {login ? (
//             <>
//               <Stack.Screen name="ChatList" component={BottomTabNavigator} />
//               <Stack.Screen name="SearchUser" component={SearchBar} />
//               <Stack.Screen name="ChatRoom" component={ChatRoom} />
//               <Stack.Screen name="GroupList" component={GroupsScreen} />
//               <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
//               <Stack.Screen name="Password" component={PasswordScreen} />
//               <Stack.Screen name="Payment" component={PaymentScreen} />
//               <Stack.Screen name="Partner" component={Partner} />
//               <Stack.Screen name="Passcrate" component={Passcrate} />
//               <Stack.Screen name="ChatBot" component={GeminiChatScreen} />
//               <Stack.Screen name="videoroom" component={videoroom} />
//               <Stack.Screen name="Call" component={NewCall} />
//               <Stack.Screen name="IncomingCall" component={IncomingCall} />
//             </>
//           ) : (
//             <>
//               <Stack.Screen name="Login" component={Login} />
//               <Stack.Screen name="Sing" component={Sing} />
//             </>
//           )}
//         </Stack.Navigator>

//         {children}
//       </AppStateRedirector>
//     </NavigationContainer>
//   );
// }

// export default function App() {
//   return (
//     <ErrorBoundary FallbackComponent={ErrorFallback}>
//       <ChatProvider>
//         <MainApp>
//           <IncomingCall />
//           <Notification />
//         </MainApp>
//       </ChatProvider>
//     </ErrorBoundary>
//   );
// }













// App.js
import React, { useContext, useEffect, useState } from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, StyleSheet, AppState } from "react-native";
import { ErrorBoundary } from "react-error-boundary";

import { ChatProvider, ChatContext } from "./src/component/contexapi.jsx";

import ChatRoom from "./src/screen/chatroom.jsx";
import SearchBar from "./src/sub-componet/searchbar.jsx";
import Sing from "./src/screen/singup.jsx";
import PasswordScreen from "./src/screen/passwordscrren.jsx";
import Passcrate from "./src/screen/passcrate.jsx";
import PaymentScreen from "./src/component/payment.jsx";
import Partner from "./src/component/partner.jsx";
import GeminiChatScreen from "./src/component/chatbot.jsx";
import Login from "./src/screen/loging.jsx";
import WhatsApplayout from "./src/component/layout.jsx";
import GroupsScreen from "./src/component/group.jsx";
import GroupChatRoom from "./src/component/groupchatroom.jsx";
import IncomingCall from "./src/component/incomming.jsx";
import NewCall from "./src/component/newcal.jsx";
import BottomTabNavigator from "./src/navigation/bottom.js";
import Notification from "./src/component/notification/Notification.jsx";
import { ErrorFallback } from "./src/SafeWrapper.jsx";
import videoroom from "./src/component/videoroom.jsx";
import PopupAd from "./src/component/ads.jsx";
import apypatner from "./src/component/apypatner.jsx";
import paypatner from "./src/component/apypatner.jsx";
import VideoCall from "./src/component/videoroom.jsx";
import AudioCall from "./src/screen/audiocall.jsx";

const Stack = createNativeStackNavigator();

// Overlay for background state
function AppStateRedirector({ children }) {
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (next) => {
      setShowOverlay(next === "background");
    });
    return () => sub.remove();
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

// Custom theme
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#fff",
    card: "#000",
    text: "#000",
  },
};

// MainApp
function MainApp({ children }) {
  const { login, activechatrom, isPremium, premiumExpiry } = useContext(ChatContext);
  const [showPopupAd, setShowPopupAd] = useState(false);

  // Determine whether popup ad should show
  useEffect(() => {
    if (!isPremium) {
      // Non-premium user: show ad
      setShowPopupAd(true);
    } else if (premiumExpiry) {
      const now = new Date();
      const expiryDate = new Date(premiumExpiry);
      // Premium expired: show ad
      setShowPopupAd(now > expiryDate);
    } else {
      // Premium user with valid premium: no ad
      setShowPopupAd(false);
    }
  }, [isPremium, premiumExpiry]);

  return (
    <NavigationContainer theme={MyTheme}>
      <AppStateRedirector>
        {activechatrom && <WhatsApplayout />}
        {login && showPopupAd && <PopupAd />} {/* Conditional PopupAd */}

        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#000" },
          }}
        >
          {login ? (
            <>
              <Stack.Screen name="ChatList" component={BottomTabNavigator} />
              <Stack.Screen name="SearchUser" component={SearchBar} />
              <Stack.Screen name="ChatRoom" component={ChatRoom} />
              <Stack.Screen name="GroupList" component={GroupsScreen} />
              <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
              <Stack.Screen name="Password" component={PasswordScreen} />
              <Stack.Screen name="Payment" component={PaymentScreen} />
              <Stack.Screen name="Partner" component={Partner} />
              <Stack.Screen name="Passcrate" component={Passcrate} />
              <Stack.Screen name="AudioCall" component={AudioCall} />
              <Stack.Screen name="ChatBot" component={GeminiChatScreen} />
              <Stack.Screen name="videoroom" component={VideoCall} />
              <Stack.Screen name="paypatner" component={paypatner} />
              <Stack.Screen name="Call" component={NewCall} />
              <Stack.Screen name="IncomingCall" component={IncomingCall} />
            </>
          ) : (
            <>
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Sing" component={Sing} />
            </>
          )}
        </Stack.Navigator>

        {children}
      </AppStateRedirector>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <ChatProvider>
        <MainApp>
          <IncomingCall />
          <Notification />
        </MainApp>
      </ChatProvider>
    </ErrorBoundary>
  );
}
