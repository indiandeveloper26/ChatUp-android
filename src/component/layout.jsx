import React, { useContext, useState, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    TextInput,
    FlatList,
    StyleSheet,
    useColorScheme,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    SafeAreaView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatContext } from "./contexapi";
import api from "./basaxiosapi";

export default function WhatsAppLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const navigation = useNavigation();
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const inputRef = useRef(null);
    const debounceTimeout = useRef(null);

    const { setlogin, clearAll } = useContext(ChatContext);

    // 🔓 Logout function
    const logout = async () => {
        navigation.navigate('Home')
        await clearAll();


    };

    // 🔍 Search users API
    const searchUsers = async (query) => {
        setSearchQuery(query);
        if (!query.trim()) {
            setUsers([]);
            setLoading(false);
            return;
        }
        setLoading(true);
        try {
            const response = await api.post("/search", { username: query });
            const data = response?.data;
            console.log("🔍 Search result:", data);

            if (data?.error) {
                setUsers([]);
            } else if (data && typeof data === "object" && !Array.isArray(data)) {
                setUsers([data]);
            } else if (Array.isArray(data)) {
                setUsers(data);
            } else {
                setUsers([]);
            }
        } catch (e) {
            console.log("❌ Search error:", e);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchInput = (text) => {
        setSearchQuery(text);
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
    };

    const handleUserClick = (userId) => {
        navigation.navigate("ChatRoom", { id: userId });
        closeSearchModal();
    };

    const closeSearchModal = () => {
        setSearchOpen(false);
        setSearchQuery("");
        setUsers([]);
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? "#0F172A" : "#075E54" },
            ]}
        >
            <Text style={[styles.title, { color: "#fff" }]}>ChatApp</Text>

            <View style={styles.iconsContainer}>
                <TouchableOpacity onPress={() => setSearchOpen(true)}>
                    <Ionicons name="search-outline" size={26} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
                    <Ionicons name="ellipsis-vertical" size={26} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* ⋮  Dropdown Menu (Logout included) */}
            <Modal visible={menuOpen} transparent animationType="fade">
                <TouchableOpacity
                    style={styles.modalOverlay}
                    onPress={() => setMenuOpen(false)}
                    activeOpacity={1}
                >
                    <View
                        style={[
                            styles.menu,
                            { backgroundColor: isDark ? "#1E293B" : "#fff" },
                        ]}
                    >
                        {["New group", "New broadcast", "Linked devices", "Settings"].map(
                            (item, idx) => (
                                <TouchableOpacity
                                    key={idx}
                                    style={styles.menuItem}
                                    onPress={() => setMenuOpen(false)}
                                >
                                    <Text
                                        style={{
                                            color: isDark ? "#E2E8F0" : "#111827",
                                            fontSize: 15,
                                        }}
                                    >
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )
                        )}

                        {/* 🔓 Logout Button */}
                        <TouchableOpacity style={styles.menuItem} onPress={logout}>
                            <Text
                                style={{
                                    color: "#EF4444",
                                    fontWeight: "700",
                                    fontSize: 15,
                                }}
                            >
                                Logout
                            </Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* 🔍 Search Modal */}
            <Modal visible={searchOpen} animationType="slide">
                <SafeAreaView
                    style={{
                        flex: 1,
                        backgroundColor: isDark ? "#0F172A" : "#fff",
                    }}
                >
                    {/* Header */}
                    <View
                        style={[
                            styles.searchHeader,
                            { backgroundColor: isDark ? "#0F172A" : "#075E54" },
                        ]}
                    >
                        <TouchableOpacity onPress={closeSearchModal}>
                            <Ionicons name="arrow-back-outline" size={28} color="#fff" />
                        </TouchableOpacity>
                        <TextInput
                            ref={inputRef}
                            value={searchQuery}
                            onChangeText={handleSearchInput}
                            placeholder="Search users..."
                            placeholderTextColor="#9CA3AF"
                            style={[
                                styles.searchInput,
                                {
                                    backgroundColor: isDark ? "#1E293B" : "#F3F4F6",
                                    color: isDark ? "#F9FAFB" : "#111827",
                                },
                            ]}
                        />
                    </View>

                    {/* Search Results */}
                    {loading ? (
                        <ActivityIndicator
                            size="large"
                            color={isDark ? "#fff" : "#075E54"}
                            style={{ marginTop: 20 }}
                        />
                    ) : users.length > 0 ? (
                        <FlatList
                            data={users}
                            keyExtractor={(item, index) =>
                                item._id?.toString() || item.username || index.toString()
                            }
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.userItem,
                                        {
                                            backgroundColor: isDark ? "#1E293B" : "#F9FAFB",
                                            borderBottomColor: isDark ? "#334155" : "#E5E7EB",
                                        },
                                    ]}
                                    onPress={() => handleUserClick(item._id || item.username)}
                                >
                                    <View
                                        style={[
                                            styles.avatar,
                                            { backgroundColor: isDark ? "#475569" : "#D1D5DB" },
                                        ]}
                                    >
                                        <Text
                                            style={{
                                                color: isDark ? "#F9FAFB" : "#111827",
                                                fontWeight: "bold",
                                                fontSize: 18,
                                            }}
                                        >
                                            {item.username?.charAt(0).toUpperCase()}
                                        </Text>
                                    </View>
                                    <View style={styles.userInfo}>
                                        <Text
                                            style={{
                                                color: isDark ? "#F9FAFB" : "#111827",
                                                fontSize: 16,
                                                fontWeight: "600",
                                            }}
                                        >
                                            {item.username || item.name}
                                        </Text>
                                        <Text
                                            style={{
                                                color: isDark ? "#9CA3AF" : "#6B7280",
                                                fontSize: 13,
                                                marginTop: 3,
                                            }}
                                        >
                                            Tap to start chat
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    ) : searchQuery.trim().length > 0 ? (
                        <Text
                            style={{
                                textAlign: "center",
                                marginTop: 40,
                                color: isDark ? "#F9FAFB" : "#111827",
                                fontSize: 16,
                            }}
                        >
                            No users found 😕
                        </Text>
                    ) : (
                        <Text
                            style={{
                                textAlign: "center",
                                marginTop: 40,
                                color: isDark ? "#F9FAFB" : "#111827",
                                fontSize: 16,
                            }}
                        >
                            Type to search users 🔍
                        </Text>
                    )}
                </SafeAreaView>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        paddingTop: 50,
    },
    title: { fontSize: 22, fontWeight: "700" },
    iconsContainer: { flexDirection: "row", alignItems: "center", gap: 15 },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.2)",
        justifyContent: "flex-start",
        alignItems: "flex-end",
    },
    menu: {
        width: 220,
        borderRadius: 12,
        marginTop: 60,
        marginRight: 12,
        paddingVertical: 10,
    },
    menuItem: { paddingVertical: 14, paddingHorizontal: 18 },
    searchHeader: { flexDirection: "row", alignItems: "center", padding: 15 },
    searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, marginLeft: 10 },
    userItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 18, borderBottomWidth: 1 },
    avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center", marginRight: 14 },
    userInfo: { flex: 1, justifyContent: "center" },
});
