// optional, mostly for web Next.js; React Native me ignore

import React, { useState, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, Alert, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function WhatsApplayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigation = useNavigation();

    const logout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => {
                        // Clear storage
                        // AsyncStorage.clear(); // uncomment if using AsyncStorage
                        setMenuOpen(false);
                        navigation.navigate("Login"); // adjust screen name
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.header}>
            {/* Left side - Title */}
            <Text style={styles.title}>ChatApp</Text>

            {/* Right side - Icons */}
            <View style={styles.iconsContainer}>
                {/* Search */}
                <TouchableOpacity onPress={() => navigation.navigate("search")} style={styles.iconButton}>
                    <Text style={styles.icon}>🔍</Text>
                </TouchableOpacity>

                {/* New Chat */}
                <TouchableOpacity style={styles.iconButton}>
                    <Text style={styles.icon}>➕</Text>
                </TouchableOpacity>

                {/* Menu */}
                <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)} style={styles.iconButton}>
                    <Text style={styles.icon}>⋮</Text>
                </TouchableOpacity>
            </View>

            {/* Dropdown Menu */}
            <Modal visible={menuOpen} transparent animationType="fade">
                <TouchableOpacity style={styles.modalOverlay} onPress={() => setMenuOpen(false)}>
                    <View style={styles.menu}>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text>New group</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text>New broadcast</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text>Linked devices</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text>Settings</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem} onPress={logout}>
                            <Text>Logout</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: "#075E54",
    },
    title: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    iconsContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconButton: {
        marginLeft: 16,
    },
    icon: {
        color: "white",
        fontSize: 20,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.2)",
        justifyContent: "flex-start",
        alignItems: "flex-end",
    },
    menu: {
        width: 180,
        backgroundColor: "white",
        borderRadius: 8,
        marginTop: 50,
        marginRight: 10,
        paddingVertical: 8,
        elevation: 5,
    },
    menuItem: {
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
});
