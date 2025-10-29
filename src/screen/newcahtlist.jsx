









import React, { useEffect, useState, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    Alert,
    StyleSheet
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";

export default function ChatList({ navigation }) {
    const [username, setUsername] = useState("");
    const [activeTab, setActiveTab] = useState("all"); // all or groups
    const {
        visibleChats = [],
        markChatAsRead,
        onlineUsers = [],
        addToDeletedUsers,
        myUsername
    } = useContext(ChatContext);

    useEffect(() => {
        const loadUsername = async () => {
            const savedName = await AsyncStorage.getItem("username");
            setUsername(savedName || "");
        };
        loadUsername();
    }, []);

    const openChat = async (item) => {
        if (!item?.adduser) return;
        await markChatAsRead?.(item.adduser);
        navigation.navigate("ChatRoom", { user: item.adduser });
    };

    const deleteChat = (user) => {
        if (!user) return;
        Alert.alert(
            "Delete Chat",
            `Delete chat with ${user}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => addToDeletedUsers?.(user),
                },
            ]
        );
    };

    const renderChatItem = ({ item }) => {
        const user = item.adduser || "Unknown";
        const firstLetter = user.charAt(0).toUpperCase();
        const isOnline = onlineUsers.includes(user);

        return (
            <View style={styles.chatItem}>
                <TouchableOpacity
                    style={styles.chatLeft}
                    onPress={() => navigation.navigate("ChatRoom", { id: item.adduser })}
                >
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{firstLetter}</Text>
                        <View
                            style={[
                                styles.onlineDot,
                                { backgroundColor: isOnline ? "#34D399" : "#9CA3AF" },
                            ]}
                        />
                    </View>
                    <View style={styles.chatText}>
                        <Text style={styles.username}>{user}</Text>
                        <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
                    </View>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteChat(user)}
                >
                    <Icon name="trash-outline" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            {/* Tabs */}
            <View style={styles.tabs}>
                <TouchableOpacity onPress={() => setActiveTab("all")}>
                    <Text style={[styles.tabText, activeTab === "all" && styles.activeTab]}>
                        All
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("GroupList")}>
                    <Text style={styles.tabText}>Groups</Text>
                </TouchableOpacity>
            </View>

            {/* Chat List */}
            {activeTab === "all" ? (
                <FlatList
                    data={visibleChats}
                    keyExtractor={(item) => item.adduser || Math.random().toString()}
                    renderItem={renderChatItem}
                    contentContainerStyle={{ paddingVertical: 8 }}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
                    }
                />
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#F3F4F6" },
    tabs: {
        flexDirection: "row",
        justifyContent: "center",
        marginBottom: 8,
        borderBottomWidth: 1,
        borderColor: "#D1D5DB",
    },
    tabText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#6B7280",
        marginHorizontal: 20,
        paddingBottom: 6,
    },
    activeTab: {
        color: "#10B981",
        borderBottomWidth: 2,
        borderColor: "#10B981",
    },
    chatItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 1,
    },
    chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#E5E7EB",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
        position: "relative",
    },
    avatarText: { fontSize: 18, fontWeight: "bold", color: "#374151" },
    onlineDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: "#fff",
        position: "absolute",
        bottom: 0,
        right: 0,
    },
    chatText: { flex: 1, minWidth: 0 },
    username: { fontSize: 14, fontWeight: "600", color: "#111827" },
    lastMessage: { fontSize: 12, color: "#6B7280" },
    unreadBadge: {
        backgroundColor: "#10B981",
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 12,
        marginLeft: 6,
    },
    unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
    deleteButton: {
        backgroundColor: "#EF4444",
        padding: 6,
        borderRadius: 20,
        marginLeft: 8,
    },
    emptyText: { textAlign: "center", color: "#9CA3AF", marginTop: 20, fontSize: 14 },
});
