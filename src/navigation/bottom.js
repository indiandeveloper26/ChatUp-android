import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useColorScheme } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

import ChatListNew from "../screen/newcahtlist";
import PaymentScreen from "../component/payment";
import Notification from "../component/payment";
import SearchBar from "../sub-componet/searchbar";
import EnterPasswordScreen from "../screen/passcrate";
import CreatePasswordScreen from "../screen/passwordscrren";
import VerifyPasswordScreen from "../screen/passwordscrren";
import verfypass from "../screen/verfypass";
import TestPaymentScreen from "../component/payment";
import payment from "../component/payment";
import profile from "../component/profile";
import ProfileScreen from "../component/profile";
import AdsScreen from "../component/ads";
import DummyAdsScreen from "../component/ads";
import AnimatedAdsScreen from "../component/ads";
import StackNavigator from "./stack";
// import PopupAd from "../component/ads";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    return (
        <Tab.Navigator
            initialRouteName="chatlist"
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: true,
                tabBarStyle: {
                    backgroundColor: isDark ? "#0F172A" : "#075E54",
                    borderTopWidth: 0,
                    height: 60,
                    paddingBottom: 5,
                    elevation: 8,
                    shadowColor: "#000",
                    shadowOpacity: 0.3,
                    shadowOffset: { width: 0, height: -2 },
                    shadowRadius: 4,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "600",
                    marginBottom: 4,
                },
                tabBarActiveTintColor: isDark ? "#22C55E" : "#fff",
                tabBarInactiveTintColor: isDark ? "#94A3B8" : "#D1D5DB",
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === "chatlist") {
                        iconName = focused ? "chatbubble" : "chatbubble-outline";
                    } else if (route.name === "Status") {
                        iconName = focused ? "ellipse" : "ellipse-outline";
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    }

                    return <Icon name={iconName} size={24} color={color} />;
                },
            })}
        >
            {/* Chats */}
            <Tab.Screen
                name="chatlist"
                component={ChatListNew}
                options={{
                    tabBarLabel: "Chats",
                }}
            />


            {/* 
            <Tab.Screen
                name="pass"
                component={CreatePasswordScreen}
                options={{
                    tabBarLabel: "cratepasss",
                }}
            /> */}
            {/* <Tab.Screen
                name="verfy"
                component={PopupAd}
                options={{
                    tabBarLabel: "verifycratepasss",
                }}
            /> */}

            {/* Profile */}
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: "Profile",
                }}
            />
        </Tab.Navigator>


    );
}
