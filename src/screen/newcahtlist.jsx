import React, { useEffect, useState, useContext, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Modal,
    StatusBar,
    Dimensions,
    TextInput,
    ActivityIndicator,
    SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";


const { width } = Dimensions.get("window");

export default function ChatList({ navigation }) {
    // --- States ---
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchedUsers, setSearchedUsers] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false); // Long press delete modal
    const [selectedUser, setSelectedUser] = useState(null);

    const debounceTimeout = useRef(null);
    const {
        visibleChats = [],
        myUsername,
        onlineUsers = [],
        addToDeletedUsers,
        clearAll
    } = useContext(ChatContext);

    // --- Logout ---
    const logout = async () => {
        setMenuOpen(false);
        await clearAll();
        navigation.navigate('Home');
    };

    // --- Search Logic ---
    const searchUsers = async (query) => {
        if (!query.trim()) {
            setSearchedUsers([]);
            setSearchLoading(false);
            return;
        }
        setSearchLoading(true);
        try {
            const response = await api.post("/search", { username: query });
            const data = response?.data;
            if (Array.isArray(data)) setSearchedUsers(data);
            else if (data && !data.error) setSearchedUsers([data]);
            else setSearchedUsers([]);
        } catch (e) {
            setSearchedUsers([]);
        } finally {
            setSearchLoading(false);
        }
    };

    const handleSearchInput = (text) => {
        setSearchQuery(text);
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
    };

    const avatarColors = ["#075E54", "#128C7E", "#25D366", "#34B7F1", "#F59E0B", "#8B5CF6", "#EC4899"];
    const getAvatarColor = (name = "") => {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return avatarColors[Math.abs(hash) % avatarColors.length];
    };

    const renderChatItem = ({ item }) => {
        const user = item?.adduser || "Unknown";
        const firstLetter = user.charAt(0).toUpperCase();
        const isOnline = onlineUsers.includes(user);
        const bgColor = getAvatarColor(user);

        return (
            <TouchableOpacity
                style={styles.chatRow}
                activeOpacity={0.7}
                onPress={() => navigation.navigate("ChatRoom", { id: user })}
                onLongPress={() => {
                    setSelectedUser(user);
                    setModalVisible(true);
                }}
            >
                <View style={styles.avatarWrapper}>
                    <View style={[styles.avatar, { backgroundColor: bgColor }]}>
                        <Text style={styles.avatarText}>{firstLetter}</Text>
                    </View>
                    {isOnline && <View style={styles.onlineStatus} />}
                </View>
                <View style={styles.infoContainer}>
                    <View style={styles.topRow}>
                        <Text style={styles.usernameText} numberOfLines={1}>{user}</Text>
                        <Text style={styles.timeText}>10:42 PM</Text>
                    </View>
                    <View style={styles.bottomRow}>
                        <View style={styles.msgWrapper}>
                            <Icon name="check-all" size={16} color="#34B7F1" style={{ marginRight: 4 }} />
                            <Text style={styles.messageText} numberOfLines={1}>
                                {item.lastMessage || "Start a new conversation..."}
                            </Text>
                        </View>
                        {item.unreadCount > 0 && (
                            <View style={styles.unreadBadge}>
                                <Text style={styles.unreadText}>{item.unreadCount}</Text>
                            </View>
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0B141B" />

            {/* --- Header Section --- */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>ChatApp</Text>
                <View style={styles.headerIcons}>
                    <TouchableOpacity onPress={() => setSearchOpen(true)}>
                        <Ionicons name="search-outline" size={24} color="#8596A0" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setMenuOpen(true)}>
                        <Ionicons name="ellipsis-vertical" size={24} color="#8596A0" style={{ marginLeft: 15 }} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* --- Chat List --- */}
            <FlatList
                data={visibleChats}
                keyExtractor={(item) => item.adduser || Math.random().toString()}
                renderItem={renderChatItem}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Icon name="message-plus-outline" size={60} color="#233138" />
                        <Text style={styles.emptyText}>No chats available</Text>
                    </View>
                }
            />

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("Payment", { myUsername })}>
                <Icon name="message-text" size={26} color="#fff" />
            </TouchableOpacity>

            {/* --- 3-Dot Menu Modal --- */}
            <Modal visible={menuOpen} transparent animationType="fade">
                <TouchableOpacity style={styles.menuOverlay} onPress={() => setMenuOpen(false)} activeOpacity={1}>
                    <View style={styles.dropdownMenu}>
                        {["New group", "Settings"].map((item, idx) => (
                            <TouchableOpacity key={idx} style={styles.menuItem} onPress={() => setMenuOpen(false)}>
                                <Text style={styles.menuItemText}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity style={styles.menuItem} onPress={logout}>
                            <Text style={[styles.menuItemText, { color: "#EF4444" }]}>Logout</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* --- Search Modal --- */}
            <Modal visible={searchOpen} animationType="slide">
                <SafeAreaView style={styles.searchContainer}>
                    <View style={styles.searchHeader}>
                        <TouchableOpacity onPress={() => setSearchOpen(false)}>
                            <Ionicons name="arrow-back" size={26} color="#E9EDEF" />
                        </TouchableOpacity>
                        <TextInput
                            autoFocus
                            placeholder="Search users..."
                            placeholderTextColor="#8596A0"
                            style={styles.searchInputField}
                            value={searchQuery}
                            onChangeText={handleSearchInput}
                        />
                    </View>

                    {searchLoading ? (
                        <ActivityIndicator style={{ marginTop: 20 }} color="#25D366" />
                    ) : (
                        <FlatList
                            data={searchedUsers}
                            keyExtractor={(item) => item._id || item.username}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.searchResultItem}
                                    onPress={() => {
                                        setSearchOpen(false);
                                        navigation.navigate("ChatRoom", { id: item.username });
                                    }}
                                >
                                    <View style={[styles.avatarSmall, { backgroundColor: getAvatarColor(item.username) }]}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>{item.username.charAt(0).toUpperCase()}</Text>
                                    </View>
                                    <Text style={styles.usernameText}>{item.username}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    )}
                </SafeAreaView>
            </Modal>

            {/* --- Delete Modal --- */}
            <Modal transparent visible={modalVisible} animationType="slide">
                <TouchableOpacity style={styles.deleteOverlay} activeOpacity={1} onPress={() => setModalVisible(false)}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Chat with {selectedUser}</Text>
                        <TouchableOpacity style={styles.modalOption} onPress={() => {
                            addToDeletedUsers?.(selectedUser);
                            setModalVisible(false);
                        }}>
                            <Icon name="delete-outline" size={24} color="#EF4444" />
                            <Text style={[styles.modalOptionText, { color: '#EF4444' }]}>Delete Conversation</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0B141B" },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 15,
        backgroundColor: "#0B141B"
    },
    headerTitle: { fontSize: 22, fontWeight: '700', color: '#E9EDEF' },
    headerIcons: { flexDirection: 'row', alignItems: 'center' },

    // Chat Row
    chatRow: { flexDirection: "row", paddingHorizontal: 16, paddingVertical: 12, alignItems: "center" },
    avatarWrapper: { position: 'relative' },
    avatar: { width: 54, height: 54, borderRadius: 27, justifyContent: "center", alignItems: "center", marginRight: 15 },
    avatarText: { fontSize: 22, fontWeight: "bold", color: "#fff" },
    onlineStatus: { width: 14, height: 14, borderRadius: 7, backgroundColor: "#25D366", position: "absolute", bottom: 2, right: 15, borderWidth: 2, borderColor: "#0B141B" },
    infoContainer: { flex: 1, justifyContent: "center" },
    topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
    usernameText: { fontSize: 17, fontWeight: "600", color: "#E9EDEF" },
    timeText: { fontSize: 12, color: "#8596A0" },
    bottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    msgWrapper: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    messageText: { fontSize: 14, color: "#8596A0", flex: 1 },
    unreadBadge: { backgroundColor: "#25D366", minWidth: 22, height: 22, borderRadius: 11, justifyContent: "center", alignItems: "center", marginLeft: 10 },
    unreadText: { color: "#0B141B", fontSize: 11, fontWeight: "bold" },
    separator: { height: 0.5, backgroundColor: "#233138", marginLeft: 85 },

    // FAB
    fab: { position: "absolute", bottom: 25, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: "#25D366", justifyContent: "center", alignItems: "center", elevation: 8 },

    // Dropdown Menu
    menuOverlay: { flex: 1, backgroundColor: 'transparent' },
    dropdownMenu: { position: 'absolute', top: 50, right: 15, width: 180, borderRadius: 12, paddingVertical: 10, backgroundColor: "#233138", elevation: 10 },
    menuItem: { paddingVertical: 12, paddingHorizontal: 20 },
    menuItemText: { color: "#E9EDEF", fontSize: 16 },

    // Search Section
    searchContainer: { flex: 1, backgroundColor: "#0B141B" },
    searchHeader: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: "#233138" },
    searchInputField: { flex: 1, marginLeft: 15, fontSize: 17, color: '#E9EDEF' },
    searchResultItem: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 0.5, borderBottomColor: '#233138' },
    avatarSmall: { width: 45, height: 45, borderRadius: 22.5, justifyContent: 'center', alignItems: 'center', marginRight: 15 },

    // Modals
    emptyContainer: { flex: 1, alignItems: "center", marginTop: 150 },
    emptyText: { color: "#8596A0", marginTop: 10, fontSize: 16 },
    deleteOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.8)", justifyContent: "flex-end" },
    modalCard: { backgroundColor: "#233138", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 25, paddingBottom: 40 },
    modalTitle: { color: "#E9EDEF", fontSize: 18, fontWeight: '700', marginBottom: 20 },
    modalOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
    modalOptionText: { fontSize: 16, marginLeft: 15, fontWeight: '600' }
});