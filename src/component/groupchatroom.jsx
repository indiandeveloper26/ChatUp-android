import React, { useContext, useState, useEffect, useRef } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Modal,
    Alert,
    SafeAreaView,
} from "react-native";

import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { launchImageLibrary } from "react-native-image-picker";

export default function ChatRoom({ route, navigation }) {
    const { id } = route.params;

    const {
        messages,
        myUsername,
        setactivechatrom,
        sendMessage,
        onlineUsers,
        socket,
        typingUser,
    } = useContext(ChatContext);

    const [input, setInput] = useState("");
    const [previewImg, setPreviewImg] = useState(null);
    const [menuVisible, setMenuVisible] = useState(false);
    const flatListRef = useRef();

    useEffect(() => {
        setactivechatrom(false);
        return () => setactivechatrom(true);
    }, []);

    const filtered = messages.filter(
        (m) =>
            (m.from === myUsername && m.to === id) ||
            (m.from === id && m.to === myUsername)
    );

    const displayMessages =
        typingUser === id
            ? [...filtered, { id: "typing", from: id, message: "" }]
            : filtered;

    useEffect(() => {
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 150);
    }, [displayMessages]);

    const handleSend = () => {
        if (input.trim()) {
            sendMessage(id, input.trim(), "text");
            setInput("");
            socket.emit("stopTyping", { from: myUsername, to: id });
        }
    };

    const handleTyping = (text) => {
        setInput(text);
        if (text.trim()) {
            socket.emit("typing", { from: myUsername, to: id });
        } else {
            socket.emit("stopTyping", { from: myUsername, to: id });
        }
    };

    const pickImage = () => {
        launchImageLibrary(
            {
                mediaType: "photo",
                quality: 0.7,
                includeBase64: true,
            },
            (response) => {
                if (response.didCancel) return;

                if (response.assets && response.assets[0]) {
                    const base64Image =
                        "data:image/jpeg;base64," + response.assets[0].base64;

                    sendMessage(id, base64Image, "image");
                }
            }
        );
    };

    const renderItem = ({ item }) => {
        const isMine = item.from === myUsername;
        const isTyping = item.id === "typing";

        return (
            <View
                style={[
                    styles.messageBubble,
                    isMine ? styles.rightBubble : styles.leftBubble,
                ]}
            >
                {isTyping ? (
                    <View style={styles.typingContainer}>
                        <View style={styles.typingDot} />
                        <View style={[styles.typingDot, { opacity: 0.6 }]} />
                        <View style={[styles.typingDot, { opacity: 0.3 }]} />
                    </View>
                ) : item.type === "image" ? (
                    <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
                        <Image source={{ uri: item.message }} style={styles.imageMsg} />
                    </TouchableOpacity>
                ) : (
                    <Text style={[styles.messageText, isMine && { color: "#fff" }]}>
                        {item.message}
                    </Text>
                )}

                {!isTyping && isMine && (
                    <Text style={styles.seenText}>
                        {item.seen ? "✓✓ Seen" : "✓ Sent"}
                    </Text>
                )}
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#0D0D0D" }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
            enabled
        >
            <SafeAreaView style={{ flex: 1 }}>
                {/* HEADER */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>

                    <Image
                        source={{ uri: "https://placekitten.com/100/100" }}
                        style={styles.avatar}
                    />

                    <View style={{ marginLeft: 10, flex: 1 }}>
                        <Text style={styles.headerName}>{id}</Text>
                        <Text
                            style={[
                                styles.headerStatus,
                                { color: onlineUsers.includes(id) ? "#22C55E" : "#A1A1AA" },
                            ]}
                        >
                            {onlineUsers.includes(id) ? "Online" : "Offline"}
                        </Text>
                    </View>

                    <TouchableOpacity onPress={() => setMenuVisible(true)}>
                        <Icon name="ellipsis-vertical" color="#FFF" size={22} />
                    </TouchableOpacity>
                </View>

                {/* MESSAGES */}
                <FlatList
                    ref={flatListRef}
                    data={displayMessages}
                    keyExtractor={(item, index) => item.id || index.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ padding: 12, flexGrow: 1 }}
                    style={{ flex: 1 }}
                />

                {/* INPUT BAR */}
                <View style={styles.inputBar}>
                    <TouchableOpacity onPress={pickImage}>
                        <Icon name="image" size={26} color="#22C55E" />
                    </TouchableOpacity>

                    <TextInput
                        value={input}
                        onChangeText={handleTyping}
                        style={styles.input}
                        placeholder="Message..."
                        placeholderTextColor="#777"
                    />

                    <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
                        <Icon name="send" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* IMAGE PREVIEW */}
            <Modal visible={!!previewImg} transparent animationType="fade">
                <TouchableOpacity
                    activeOpacity={1}
                    style={styles.previewWrap}
                    onPress={() => setPreviewImg(null)}
                >
                    <Image
                        source={{ uri: previewImg }}
                        style={styles.previewImage}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </Modal>

            {/* MENU */}
            <Modal
                visible={menuVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setMenuVisible(false)}
            >
                <TouchableOpacity
                    style={styles.menuOverlay}
                    activeOpacity={1}
                    onPress={() => setMenuVisible(false)}
                >
                    <View style={styles.menuBox}>
                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() =>
                                navigation.navigate("paypatner", { userId: id })
                            }
                        >
                            <Icon name="person" size={20} color="#22C55E" />
                            <Text style={styles.menuText}>View Profile</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => Alert.alert("Report Submitted")}
                        >
                            <Icon name="flag" size={20} color="#EAB308" />
                            <Text style={styles.menuText}>Report User</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => Alert.alert("User Blocked")}
                        >
                            <Icon name="close-circle" size={20} color="#EF4444" />
                            <Text style={styles.menuText}>Block User</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        padding: 12,
        backgroundColor: "#18181B",
        alignItems: "center",
        elevation: 3,
        marginTop: 33,
    },

    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
    },

    headerName: {
        color: "#FFF",
        fontSize: 17,
        fontWeight: "600",
    },

    headerStatus: {
        fontSize: 12,
        marginTop: 2,
    },

    messageBubble: {
        maxWidth: "75%",
        padding: 10,
        borderRadius: 12,
        marginVertical: 4,
    },

    leftBubble: {
        alignSelf: "flex-start",
        backgroundColor: "#27272A",
        borderBottomLeftRadius: 0,
    },

    rightBubble: {
        alignSelf: "flex-end",
        backgroundColor: "#22C55E",
        borderBottomRightRadius: 0,
    },

    messageText: { color: "#FFF", fontSize: 15 },

    imageMsg: {
        width: 180,
        height: 180,
        borderRadius: 10,
    },

    seenText: {
        marginTop: 4,
        fontSize: 10,
        color: "#E5E5E5",
        textAlign: "right",
    },

    typingContainer: {
        flexDirection: "row",
        gap: 6,
    },

    typingDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: "#DDD",
    },

    inputBar: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#18181B",
        padding: 10,
        paddingBottom: Platform.OS === "ios" ? 18 : 10,
    },

    input: {
        flex: 1,
        backgroundColor: "#27272A",
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        color: "#FFF",
        marginHorizontal: 10,
    },

    sendBtn: {
        backgroundColor: "#22C55E",
        padding: 10,
        borderRadius: 20,
    },

    previewWrap: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.9)",
        justifyContent: "center",
        alignItems: "center",
    },

    previewImage: {
        width: "90%",
        height: "90%",
    },

    menuOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        alignItems: "flex-end",
    },

    menuBox: {
        width: 180,
        backgroundColor: "#18181B",
        borderRadius: 10,
        marginTop: 50,
        marginRight: 10,
        paddingVertical: 6,
    },

    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        borderBottomColor: "#2A2A2A",
        borderBottomWidth: 1,
    },

    menuText: { color: "#FFF", marginLeft: 10 },
});
