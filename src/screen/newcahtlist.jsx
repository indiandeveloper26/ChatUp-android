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
    ActivityIndicator,
    SafeAreaView,
    StatusBar,
    Platform,
    Dimensions,
    Alert // Confirmation ke liye Alert best rehta hai
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi";
import api from "../component/basaxiosapi";

const { width } = Dimensions.get("window");
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 44 : StatusBar.currentHeight;

export default function WhatsAppLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchedUsers, setSearchedUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const navigation = useNavigation();
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const debounceTimeout = useRef(null);

    // Yahan Context se addToDeletedUsers nikal lo
    const { clearAll, visibleChats = [], onlineUsers = [], addToDeletedUsers } = useContext(ChatContext);

    const logout = async () => {
        setMenuOpen(false);
        await clearAll();
        navigation.navigate('Home');
    };

    // --- DELETE LOGIC ---
    const confirmDelete = (user) => {
        Alert.alert(
            "Delete Chat",
            `Kya aap ${user} ki chat ko list se hatana chahte hain?`,
            [
                { text: "Nahi", style: "cancel" },
                {
                    text: "Haan, Delete",
                    style: "destructive",
                    onPress: () => addToDeletedUsers?.(user)
                }
            ]
        );
    };

    const handleSearchInput = (text) => {
        setSearchQuery(text);
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
    };

    const searchUsers = async (query) => {
        if (!query.trim()) { setSearchedUsers([]); return; }
        setLoading(true);
        try {
            const response = await api.post("/search", { username: query });
            if (Array.isArray(response?.data)) setSearchedUsers(response.data);
            else if (response?.data && !response?.data.error) setSearchedUsers([response.data]);
        } catch (e) { console.log(e); }
        finally { setLoading(false); }
    };

    const renderChatItem = ({ item }) => {
        const user = item?.adduser || "Unknown";
        const isOnline = onlineUsers.includes(user);
        return (
            <TouchableOpacity
                style={[styles.chatItem, { borderBottomColor: isDark ? "#1E293B" : "#E5E7EB" }]}
                onPress={() => navigation.navigate("ChatRoom", { id: user })}
                // --- LONG PRESS SE DELETE OPTION ---
                onLongPress={() => confirmDelete(user)}
                delayLongPress={500}
            >
                <View style={styles.avatarContainer}>
                    <View style={[styles.mainAvatar, { backgroundColor: isDark ? "#6366F1" : "#075E54" }]}>
                        <Text style={styles.avatarText}>{user.charAt(0).toUpperCase()}</Text>
                    </View>
                    {isOnline && <View style={styles.onlineDot} />}
                </View>
                <View style={styles.chatInfo}>
                    <View style={styles.chatHeaderRow}>
                        <Text style={[styles.userName, { color: isDark ? "#F9FAFB" : "#111827" }]}>{user}</Text>
                        <Text style={styles.chatTime}>10:45 PM</Text>
                    </View>
                    <View style={styles.lastMsgRow}>
                        <Text style={styles.lastMsg} numberOfLines={1}>{item.lastMessage || "No messages yet"}</Text>

                        {/* Option: Chhota sa delete icon right mein */}
                        <TouchableOpacity onPress={() => confirmDelete(user)} style={{ paddingLeft: 10 }}>
                            <Ionicons name="trash-outline" size={16} color={isDark ? "#475569" : "#94A3B8"} />
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.mainContainer, { backgroundColor: isDark ? "#0F172A" : "#fff" }]}>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
            <View style={{ height: STATUSBAR_HEIGHT, backgroundColor: isDark ? "#0F172A" : "#075E54" }} />

            <View style={[styles.header, { backgroundColor: isDark ? "#0F172A" : "#075E54" }]}>
                <Text style={styles.title}>ChatApp</Text>
                <View style={styles.iconsContainer}>
                    <TouchableOpacity onPress={() => setSearchOpen(true)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Ionicons name="search-outline" size={24} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setMenuOpen(true)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={visibleChats}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderChatItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListEmptyComponent={
                    <View style={styles.emptyBox}>
                        <MaterialCommunityIcons name="message-text-outline" size={50} color="#94A3B8" />
                        <Text style={styles.emptyText}>No conversations yet</Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={() => setSearchOpen(true)}>
                <MaterialCommunityIcons name="message-plus" size={26} color="#fff" />
            </TouchableOpacity>

            {/* Menu Modal (Logout etc) */}
            <Modal visible={menuOpen} transparent animationType="fade">
                <TouchableOpacity style={styles.modalOverlay} onPress={() => setMenuOpen(false)} activeOpacity={1}>
                    <View style={[styles.menu, { backgroundColor: isDark ? "#1E293B" : "#fff", top: STATUSBAR_HEIGHT + 40 }]}>
                        <TouchableOpacity style={styles.menuItem} onPress={logout}>
                            <Text style={{ color: "#EF4444", fontWeight: "700" }}>Logout</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Search Modal */}
            <Modal visible={searchOpen} animationType="slide">
                <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#0F172A" : "#fff" }}>
                    <View style={[styles.searchHeader, { backgroundColor: isDark ? "#1E293B" : "#075E54" }]}>
                        <TouchableOpacity onPress={() => setSearchOpen(false)}>
                            <Ionicons name="arrow-back" size={26} color="#fff" />
                        </TouchableOpacity>
                        <TextInput
                            autoFocus
                            value={searchQuery}
                            onChangeText={handleSearchInput}
                            placeholder="Search users..."
                            placeholderTextColor="#CBD5E1"
                            style={styles.searchInput}
                        />
                    </View>
                    {loading ? <ActivityIndicator style={{ marginTop: 20 }} color="#075E54" /> :
                        <FlatList data={searchedUsers} keyExtractor={(i, idx) => idx.toString()} renderItem={({ item }) => (
                            <TouchableOpacity style={styles.userItem} onPress={() => { setSearchOpen(false); navigation.navigate("ChatRoom", { id: item.username }) }}>
                                <View style={styles.avatarSmall}><Text style={{ color: '#fff' }}>{item.username?.charAt(0).toUpperCase()}</Text></View>
                                <Text style={{ color: isDark ? '#fff' : '#000' }}>{item.username}</Text>
                            </TouchableOpacity>
                        )} />
                    }
                </SafeAreaView>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: { flex: 1 },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingBottom: 15,
        paddingTop: 5,
    },
    title: { fontSize: 22, fontWeight: "700", color: "#fff" },
    iconsContainer: { flexDirection: "row", gap: 20 },
    chatItem: { flexDirection: "row", padding: 15, alignItems: "center", borderBottomWidth: 0.5 },
    avatarContainer: { position: "relative" },
    mainAvatar: { width: 52, height: 52, borderRadius: 26, justifyContent: "center", alignItems: "center" },
    avatarText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    onlineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#22C55E", position: "absolute", bottom: 2, right: 0, borderWidth: 2, borderColor: "#fff" },
    chatInfo: { flex: 1, marginLeft: 15 },
    chatHeaderRow: { flexDirection: "row", justifyContent: "space-between" },
    lastMsgRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    userName: { fontSize: 16, fontWeight: "600" },
    chatTime: { fontSize: 11, color: "#94A3B8" },
    lastMsg: { fontSize: 13, color: "#64748B", marginTop: 2, flex: 1 },
    fab: { position: "absolute", bottom: 30, right: 20, backgroundColor: "#22C55E", width: 56, height: 56, borderRadius: 28, justifyContent: "center", alignItems: "center", elevation: 5 },
    emptyBox: { flex: 1, alignItems: "center", justifyContent: "center", marginTop: 100 },
    emptyText: { color: "#94A3B8", marginTop: 10 },
    modalOverlay: { flex: 1, backgroundColor: "transparent" },
    menu: { position: "absolute", right: 10, width: 160, borderRadius: 8, elevation: 5, padding: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
    menuItem: { padding: 15 },
    searchHeader: { flexDirection: "row", alignItems: "center", padding: 10 },
    searchInput: { flex: 1, color: "#fff", marginLeft: 15, fontSize: 18, height: 45 },
    userItem: { flexDirection: "row", alignItems: "center", padding: 15, gap: 15 },
    avatarSmall: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#94A3B8', justifyContent: 'center', alignItems: 'center' }
});