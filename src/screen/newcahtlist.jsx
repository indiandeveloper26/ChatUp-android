


import React, { useEffect, useState, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import AnimatedAdsScreen from "../component/ads";

export default function ChatList({ navigation }) {
    const [username, setUsername] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const { visibleChats = [], cureentscren, myUsername, setscrenname, login, onlineUsers = [], addToDeletedUsers } =
        useContext(ChatContext);
    const avatarColors = [
        "#25D366",
        "#34B7F1",
        "#F59E0B",
        "#EF4444",
        "#8B5CF6",
        "#EC4899",
        "#14B8A6",
        "#F97316",
    ];

    const getAvatarColor = (name = "") => {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return avatarColors[Math.abs(hash) % avatarColors.length];
    };






    useEffect(() => {


        console.log('login', login, cureentscren)
        const loadUsername = async () => {
            const savedName = await AsyncStorage.getItem("username");
            const password = await AsyncStorage.getItem("userPassword");
            const loginnn = await AsyncStorage.getItem("login");
            setUsername(savedName || "");

            console.log('passs', password, loginnn)
        };
        loadUsername();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('state', (e) => {
            const routes = e.data.state.routes;
            const currentRoute = routes[routes.length - 1].name;
            console.log("Current screen changed to:", currentRoute);
        });

        return unsubscribe;
    }, [navigation]);


    const openChat = (item) => {
        if (!item?.adduser) return;
        navigation.navigate("ChatRoom", { id: item.adduser });
    };

    const confirmDelete = (user) => {
        setSelectedUser(user);
        setModalVisible(true);
    };

    const handleDelete = () => {
        addToDeletedUsers?.(selectedUser);
        setModalVisible(false);
        setSelectedUser(null);
    };
    const renderChatItem = ({ item }) => {
        const user = item?.adduser || "Unknown";
        const firstLetter = user.charAt(0).toUpperCase();
        const isOnline = onlineUsers.includes(user);
        const bgColor = getAvatarColor(user); // ✅ YAHIN PE

        return (
            <View style={styles.chatItem}>
                <TouchableOpacity style={styles.chatLeft} onPress={() => openChat(item)}>

                    <View style={[styles.avatar, { backgroundColor: bgColor }]}>
                        <Text style={styles.avatarText}>{firstLetter}</Text>
                        <View
                            style={[
                                styles.onlineDot,
                                { backgroundColor: isOnline ? "#22C55E" : "#9CA3AF" },
                            ]}
                        />
                    </View>

                    <View style={styles.chatText}>
                        <Text style={styles.username}>{user}</Text>
                        <Text style={styles.lastMessage}>
                            {item.lastMessage || "Say hi!"}
                        </Text>
                    </View>

                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.optionsButton}
                    onPress={() => confirmDelete(user)}
                >
                    <Icon name="ellipsis-vertical" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        );
    };



    return (
        <View style={styles.container}>
            <FlatList
                data={visibleChats}
                keyExtractor={(item) => item.adduser || Math.random().toString()}
                renderItem={renderChatItem}
                contentContainerStyle={{ paddingVertical: 8, paddingBottom: 100 }} // extra space for sticky button
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
                }
            />
            {/* <AnimatedAdsScreen /> */}

            {/* Sticky New Chat Button */}
            <TouchableOpacity
                style={styles.stickyButton}
                onPress={() => navigation.navigate("Payment", { 'myUsername': myUsername })}
            >
                <Icon name="chatbubble-ellipses" size={28} color="#fff" />
            </TouchableOpacity>

            {/* Delete Confirmation Modal */}
            <Modal
                transparent
                animationType="fade"
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Delete Chat</Text>
                        <Text style={styles.modalMessage}>
                            Are you sure you want to delete chat with {selectedUser}?
                        </Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.deleteButtonModal]}
                                onPress={handleDelete}
                            >
                                <Text style={styles.modalButtonText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#0f172a" },
    chatItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#0f172a",
        padding: 12,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
        position: "relative",
    },
    chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "#374151",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
        position: "relative",
    },
    avatarText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
    onlineDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: "#121212",
        position: "absolute",
        bottom: 0,
        right: 0,
    },
    optionsButton: {
        padding: 6,
        borderRadius: 20,
        marginLeft: 8,
        backgroundColor: "#1F1F1F",
        justifyContent: "center",
        alignItems: "center",
    },
    chatText: { flex: 1, minWidth: 0 },
    username: { fontSize: 16, fontWeight: "600", color: "#fff" },
    lastMessage: { fontSize: 13, color: "#A1A1AA", marginTop: 2 },
    unreadBadge: {
        backgroundColor: "#10B981",
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 12,
        marginLeft: 6,
    },
    unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
    emptyText: { textAlign: "center", color: "#A1A1AA", marginTop: 20, fontSize: 14 },

    // Sticky button style
    stickyButton: {
        position: "absolute",
        bottom: 25,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#25D366",
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },

    // Modal styles
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "80%",
        backgroundColor: "#1F1F1F",
        padding: 20,
        borderRadius: 12,
        alignItems: "center",
    },
    modalTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 10 },
    modalMessage: { fontSize: 14, color: "#A1A1AA", textAlign: "center", marginBottom: 20 },
    modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
    modalButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        marginHorizontal: 5,
        alignItems: "center",
    },
    cancelButton: { backgroundColor: "#6B7280" },
    deleteButtonModal: { backgroundColor: "#EF4444" },
    modalButtonText: { color: "#fff", fontWeight: "600" },
    avatarText: {
        fontSize: 22,
        fontWeight: "700",
        color: "#fff",
    },

});
