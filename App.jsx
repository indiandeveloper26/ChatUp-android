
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
import CreatePasswordScreen from "./src/screen/passwordscrren.jsx";
import CalculatorScreen from "./src/component/calculator.jsx";
import CalculatorScreenn from "./src/component/calculator.jsx";
import VerifyPasswordScreen from "./src/screen/verfypass.jsx";
import PremiumScreenchoose from "./src/component/permiunpertneroption.jsx";
import TokenPremiumScreen from "./src/component/perimunchoosewithtoken.jsx";
import OutgoingCallScreen from "./src/component/videoscrren.jsx";
// import CalculatorScreen from "./src/component/calculator.jsx";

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
  const { login, activechatrom, isPremium, cureentscren, setscrenname, premiumExpiry } = useContext(ChatContext);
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
        {/* {cureentscren === 'Home' || cureentscren === "ChatRoom" ? null : <WhatsApplayout />} */}



        {/* {login && showPopupAd && <PopupAd />}  */}

        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#000" },
          }}
        >

          <>
            {/* <Stack.Screen name="Home" component={CalculatorScreen} /> */}
            {/* <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Sing" component={Sing} />
            <Stack.Screen name="createpassword" component={CreatePasswordScreen} /> */}
            <Stack.Screen name="ChatList" component={BottomTabNavigator} />
            <Stack.Screen name="SearchUser" component={SearchBar} />
            <Stack.Screen name="ChatRoom" component={ChatRoom}
              options={{
                headerStyle: { backgroundColor: '#18181B' }, // header background
                headerTintColor: '#fff', // back arrow और text color
                title: 'tatafasdfsdt', // title change
              }}
            />
            <Stack.Screen name="GroupList" component={GroupsScreen} />
            <Stack.Screen name="GroupChatRoom" component={GroupChatRoom} />
            <Stack.Screen name="Password" component={PasswordScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="partnerpremiunchoose" component={PremiumScreenchoose} />
            <Stack.Screen name="chooseperimuntoken" component={TokenPremiumScreen} />

            <Stack.Screen name="Partner" component={Partner} />
            <Stack.Screen name="Passcrate" component={Passcrate} />
            <Stack.Screen name="AudioCall" component={AudioCall} />
            <Stack.Screen name="ChatBot" component={GeminiChatScreen} />
            <Stack.Screen name="videoroom" component={VideoCall} />
            <Stack.Screen name="paypatner" component={paypatner} />
            <Stack.Screen name="videoscreen" component={OutgoingCallScreen} />
            <Stack.Screen name="verypass" component={VerifyPasswordScreen} />
            <Stack.Screen name="Call" component={NewCall} />
            <Stack.Screen name="IncomingCall" component={IncomingCall} />
          </>

          <>
            {/* <Stack.Screen name="calculator" component={CalculatorScreenn} /> */}

          </>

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
