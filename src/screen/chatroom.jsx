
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
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";

export default function ChatRoom({ route, navigation }) {
  const { id } = route.params;
  const {
    messages,
    myUsername,
    setactivechatrom,
    sendMessage,
    onlineUsers,
    startCalling,
    socket,
    typingUser,
  } = useContext(ChatContext);

  const [input, setInput] = useState("");
  const [previewImg, setPreviewImg] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false); // 🔹 3-dot menu state
  const flatListRef = useRef();



  const videocall = async () => {

    socket.emit("call-user", { from: myUsername, to: id });
    navigation.navigate("videoroom", { userId: id })

  }

  useEffect(() => {
    setactivechatrom(false);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      setactivechatrom(true);
    });
    return unsubscribe;
  }, [navigation]);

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
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [displayMessages]);

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(id, input.trim(), "text");
      setInput("");
    }
  };

  const handleTyping = (text) => {
    setInput(text);
    if (text.trim()) {
      socket.emit("typing", { from: myUsername, to: id });
    }
  };

  const renderItem = ({ item }) => {
    const isMine = item.from === myUsername;
    const isTyping = item.id === "typing";

    return (
      <View
        style={[
          styles.messageContainer,
          isMine ? styles.messageRight : styles.messageLeft,
        ]}
      >
        {isTyping ? (
          <View style={styles.typingDots}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        ) : item.type === "image" ? (
          <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
            <Image source={{ uri: item.message }} style={styles.imageMessage} />
          </TouchableOpacity>
        ) : (
          <Text style={[styles.messageText, isMine && { color: "#fff" }]}>
            {item.message}
          </Text>
        )}
        {isMine && !isTyping && (
          <Text style={styles.statusText}>
            {item.seen ? "✓✓ Seen" : "✓ Sent"}
          </Text>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={90}
    >
      {/* 🔹 Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginRight: 10 }}
        >
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Image
          source={{ uri: `https://placekitten.com/40/40` }}
          style={styles.avatar}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.headerName}>{id}</Text>
          <Text
            style={[
              styles.headerStatus,
              onlineUsers.includes(id)
                ? { color: "#34D399" }
                : { color: "#9CA3AF" },
            ]}
          >
            {onlineUsers.includes(id) ? "Online" : "Offline"}
          </Text>
        </View>

        <View style={styles.headerIcons}>
          <TouchableOpacity
            onPress={() => navigation.navigate("AudioCall", { userId: id })}
            style={styles.callButton}
          >
            <Icon name="call" size={18} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => videocall()}
            style={[styles.callButton, { backgroundColor: "#3B82F6" }]}
          >
            <Icon name="videocam" size={18} color="#fff" />
          </TouchableOpacity>

          {/* 🔹 3 Dot Menu Button */}
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Icon name="ellipsis-vertical" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔹 Chat Messages */}
      <FlatList
        ref={flatListRef}
        data={displayMessages}
        keyExtractor={(item, idx) => item.id || idx.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 8 }}
      />

      {/* 🔹 Input Bar */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.imagePickerButton}>
          <Icon name="image" size={24} color="#10B981" />
        </TouchableOpacity>
        <TextInput
          value={input}
          onChangeText={handleTyping}
          placeholder="Type a message..."
          placeholderTextColor="#9CA3AF"
          style={styles.textInput}
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Icon name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* 🔹 Image Preview */}
      <Modal visible={!!previewImg} transparent animationType="fade">
        <TouchableOpacity
          style={styles.previewContainer}
          onPress={() => setPreviewImg(null)}
        >
          <Image
            source={{ uri: previewImg }}
            style={styles.previewImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </Modal>

      {/* 🔹 3-dot Menu Modal */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
          style={styles.menuOverlay}
        >
          <View style={styles.menuBox}>
            <TouchableOpacity
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate("paypatner", { userId: id });
              }}
              style={styles.menuItem}
            >
              <Icon name="person" size={18} color="#10B981" />
              <Text style={styles.menuText}>View Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setMenuVisible(false);
                alert("Coming soon 🚧");
              }}
              style={styles.menuItem}
            >
              <Icon name="alert" size={18} color="#F59E0B" />
              <Text style={styles.menuText}>Report User</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setMenuVisible(false);
                alert("User blocked ❌");
              }}
              style={styles.menuItem}
            >
              <Icon name="hand" size={18} color="#EF4444" />
              <Text style={styles.menuText}>Block User</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F1F1F",
    padding: 12,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  headerName: { fontSize: 16, fontWeight: "600", color: "#fff" },
  headerStatus: { fontSize: 12 },
  headerIcons: { flexDirection: "row", alignItems: "center", gap: 8 },
  callButton: {
    backgroundColor: "#10B981",
    padding: 8,
    borderRadius: 20,
    marginHorizontal: 2,
  },
  messageContainer: {
    maxWidth: "80%",
    borderRadius: 16,
    padding: 10,
    marginVertical: 4,
  },
  messageLeft: {
    backgroundColor: "#2C2C2C",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  messageRight: {
    backgroundColor: "#10B981",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  messageText: { fontSize: 14, color: "#E5E7EB" },
  statusText: { fontSize: 10, marginTop: 2, color: "#D1D5DB" },
  typingDots: { flexDirection: "row", gap: 4 },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#9CA3AF",
    marginHorizontal: 1,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 8,
    alignItems: "center",
    backgroundColor: "#1F1F1F",
  },
  textInput: {
    flex: 1,
    backgroundColor: "#2C2C2C",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === "ios" ? 10 : 6,
    marginHorizontal: 6,
    color: "#E5E7EB",
  },
  sendButton: {
    backgroundColor: "#10B981",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  imagePickerButton: { padding: 8 },
  previewContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: { width: "90%", height: "90%" },
  imageMessage: { width: 200, height: 200, borderRadius: 12 },

  // 🔹 Menu styles
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  menuBox: {
    backgroundColor: "#1F1F1F",
    width: 180,
    marginTop: 55,
    marginRight: 10,
    borderRadius: 8,
    paddingVertical: 6,
    elevation: 6,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomColor: "#2C2C2C",
    borderBottomWidth: 1,
  },
  menuText: { color: "#E5E7EB", fontSize: 14, marginLeft: 10 },
});














