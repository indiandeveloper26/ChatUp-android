import React, { useEffect, useState, useContext, useRef } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    Modal,
    StyleSheet,
    KeyboardAvoidingView,
    Platform
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "./contexapi";

export default function GroupChatRoom({ route, navigation }) {
    const { groupId } = route.params;
    const {
        myUsername,
        sendGroupMessage,
        joinGroup,
        groupMessages = {}, // default empty object
        onlineUsers = [],
        socket
    } = useContext(ChatContext);

    const [input, setInput] = useState("");
    const [previewImg, setPreviewImg] = useState(null);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [newUser, setNewUser] = useState("");
    const flatListRef = useRef();

    // Join group on mount
    useEffect(() => {
        joinGroup(groupId);
    }, [groupId]);

    // Correctly get messages array from object
    const filteredMessages = groupMessages[groupId] || [];

    const handleSend = () => {
        if (!input.trim()) return;
        sendGroupMessage(groupId, myUsername, input, "text");
        setInput("");
    };

    const handlePickImage = async (fileUri) => {
        if (!fileUri) return;
        sendGroupMessage(groupId, myUsername, fileUri, "image");
    };

    const handleAddUser = () => {
        if (!newUser.trim()) return;
        socket.emit("addUserToGroup", { groupId, username: newUser });
        setNewUser("");
        setShowAddPopup(false);
    };

    const renderMessage = ({ item }) => {
        const isMine = (item.from || item.username) === myUsername;
        return (
            <View style={[styles.messageContainer, isMine ? styles.mine : styles.theirs]}>
                {item.type === "image" ? (
                    <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
                        <Image source={{ uri: item.message }} style={styles.imageMessage} />
                    </TouchableOpacity>
                ) : (
                    <Text style={[styles.messageText, isMine && { color: "#fff" }]}>{item.message}</Text>
                )}
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <View style={styles.groupAvatar}>
                        <Text style={styles.avatarText}>{groupId.charAt(0).toUpperCase()}</Text>
                    </View>
                    <View>
                        <Text style={styles.groupName}>{groupId}</Text>
                        <Text style={styles.groupStatus}>
                            {onlineUsers.includes(groupId) ? "Online" : "Offline"}
                        </Text>
                    </View>
                </View>
                <View style={styles.headerActions}>
                    <TouchableOpacity onPress={() => setShowAddPopup(true)} style={styles.headerButton}>
                        <Icon name="person-add" size={18} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Messages */}
            <FlatList
                ref={flatListRef}
                data={filteredMessages}
                renderItem={renderMessage}
                keyExtractor={(item, index) => item.id || index.toString()}
                contentContainerStyle={{ padding: 10 }}
                onContentSizeChange={() =>
                    flatListRef.current?.scrollToEnd({ animated: true })
                }
            />

            {/* Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    value={input}
                    onChangeText={setInput}
                    placeholder="Type a message..."
                    style={styles.input}
                />
                <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                    <Text style={styles.sendText}>Send</Text>
                </TouchableOpacity>
            </View>

            {/* Preview Image Modal */}
            <Modal visible={!!previewImg} transparent animationType="fade">
                <TouchableOpacity style={styles.previewContainer} onPress={() => setPreviewImg(null)}>
                    <Image source={{ uri: previewImg }} style={styles.previewImage} />
                </TouchableOpacity>
            </Modal>

            {/* Add User Popup */}
            <Modal visible={showAddPopup} transparent animationType="slide">
                <View style={styles.popupOverlay}>
                    <View style={styles.popup}>
                        <Text style={styles.popupTitle}>Add User to Group</Text>
                        <TextInput
                            value={newUser}
                            onChangeText={setNewUser}
                            placeholder="Enter username"
                            style={styles.popupInput}
                        />
                        <View style={styles.popupButtons}>
                            <TouchableOpacity
                                onPress={handleAddUser}
                                style={[styles.popupButton, { backgroundColor: "#10B981" }]}
                            >
                                <Text style={styles.popupButtonText}>Add</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setShowAddPopup(false)}
                                style={[styles.popupButton, { backgroundColor: "#EF4444" }]}
                            >
                                <Text style={styles.popupButtonText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#F3F4F6" },
    header: { flexDirection: "row", alignItems: "center", padding: 10, backgroundColor: "#075E54" },
    headerInfo: { flexDirection: "row", alignItems: "center", flex: 1, marginLeft: 10 },
    groupAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#10B981", justifyContent: "center", alignItems: "center", marginRight: 10 },
    avatarText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
    groupName: { color: "#fff", fontWeight: "600" },
    groupStatus: { color: "#D1D5DB", fontSize: 12 },
    headerActions: { flexDirection: "row", alignItems: "center" },
    headerButton: { marginLeft: 10, padding: 6, borderRadius: 20, backgroundColor: "#34D399" },
    messageContainer: { padding: 10, borderRadius: 15, marginBottom: 6, maxWidth: "70%" },
    mine: { alignSelf: "flex-end", backgroundColor: "#10B981" },
    theirs: { alignSelf: "flex-start", backgroundColor: "#fff" },
    messageText: { color: "#111827" },
    imageMessage: { width: 150, height: 150, borderRadius: 10 },
    inputContainer: { flexDirection: "row", padding: 8, backgroundColor: "#fff", alignItems: "center" },
    input: { flex: 1, borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 25, paddingHorizontal: 15, paddingVertical: 8, marginRight: 8 },
    sendButton: { backgroundColor: "#10B981", paddingHorizontal: 15, paddingVertical: 10, borderRadius: 25 },
    sendText: { color: "#fff", fontWeight: "bold" },
    previewContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.9)", justifyContent: "center", alignItems: "center" },
    previewImage: { width: "90%", height: "70%", borderRadius: 10 },
    popupOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
    popup: { backgroundColor: "#1F2937", padding: 20, borderRadius: 20, width: "80%" },
    popupTitle: { color: "#fff", fontWeight: "bold", fontSize: 18, marginBottom: 15, textAlign: "center" },
    popupInput: { backgroundColor: "#374151", color: "#fff", borderRadius: 10, padding: 10, marginBottom: 15 },
    popupButtons: { flexDirection: "row", justifyContent: "space-around" },
    popupButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10 },
    popupButtonText: { color: "#fff", fontWeight: "bold" },
});
