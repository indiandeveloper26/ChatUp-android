import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useColorScheme, View, StyleSheet, Platform, Dimensions } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

import ChatListNew from "../screen/newcahtlist";
import ProfileScreen from "../component/profile";

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

export default function BottomTabNavigator() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    return (
        <Tab.Navigator
            initialRouteName="chatlist"
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: true,

                // --- RESPONSIVE & NON-BLOCKING STYLE ---
                tabBarStyle: {
                    backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
                    borderTopWidth: 0,
                    // Height dynamic rakhi hai taaki content na chhupe
                    height: Platform.OS === 'ios' ? 85 : 65,
                    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
                    paddingTop: 10,
                    elevation: 20,
                    shadowColor: "#000",
                    shadowOpacity: 0.1,
                    shadowOffset: { width: 0, height: -5 },
                    shadowRadius: 15,
                    // Neeche se gap hataya hai taaki content overlap na ho
                    position: 'relative',
                },

                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "700",
                    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
                },

                tabBarActiveTintColor: isDark ? "#6366F1" : "#4F46E5",
                tabBarInactiveTintColor: isDark ? "#64748B" : "#94A3B8",

                tabBarIcon: ({ focused, color }) => {
                    let iconName;
                    if (route.name === "chatlist") {
                        iconName = focused ? "chatbubbles" : "chatbubbles-outline";
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person-circle" : "person-circle-outline";
                    }

                    return (
                        <View style={focused ? styles.activeIconContainer : null}>
                            <Icon name={iconName} size={focused ? 26 : 24} color={color} />
                        </View>
                    );
                },
            })}
        >
            <Tab.Screen
                name="chatlist"
                component={ChatListNew}
                options={{
                    tabBarLabel: "Chats",
                }}
            />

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

const styles = StyleSheet.create({
    activeIconContainer: {
        // Halka sa scale up effect bina layout bigade
        transform: [{ scale: 1.1 }],
        alignItems: 'center',
        justifyContent: 'center',
    }
});