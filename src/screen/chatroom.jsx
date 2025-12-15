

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
  SafeAreaView,
  Dimensions,
  Alert
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { launchImageLibrary } from "react-native-image-picker";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function ChatRoom({ route }) {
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

  let navigation = useNavigation()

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
    }, 100);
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
    } else {
      socket.emit("stopTyping", { from: myUsername, to: id });
    }
  };

  const pickImage = () => {
    launchImageLibrary(
      { mediaType: "photo", quality: 0.7, includeBase64: true },
      (response) => {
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

        {!isTyping && isMine && (
          <Text style={styles.statusText}>
            {item.seen ? "✓✓ Seen" : "✓ Sent"}
          </Text>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#000" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 110 : 110} // <- input ऊपरी position
      enabled
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* HEADER */}
        <TouchableOpacity onPress={() => navigation.navigate('partnerpremiunchoose', { 'user': id })}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={26} color="#fff" />
            </TouchableOpacity>

            <Image
              source={{ uri: `https://placekitten.com/40/40` }}
              style={styles.avatar}
            />

            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.headerName}>{id}</Text>
              <Text
                style={[
                  styles.headerStatus,
                  onlineUsers.includes(id)
                    ? { color: "#4ADE80" }
                    : { color: "#9CA3AF" },
                ]}
              >
                {onlineUsers.includes(id) ? "Online" : "Offline"}
              </Text>
            </View>

            <TouchableOpacity onPress={() => setMenuVisible(true)}>
              <Icon name="ellipsis-vertical" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        {/* CHAT MESSAGES */}
        <FlatList
          ref={flatListRef}
          data={displayMessages}
          renderItem={renderItem}
          keyExtractor={(item, index) => item?.id || index.toString()}
          contentContainerStyle={{ padding: 10, flexGrow: 1 }}
          style={{ flex: 1 }}
        />

        {/* MESSAGE INPUT */}
        <View style={styles.inputBar}>
          <TouchableOpacity onPress={pickImage}>
            <Icon name="image" size={26} color="#22C55E" />
          </TouchableOpacity>

          <TextInput
            placeholder="Message..."
            value={input}
            onChangeText={handleTyping}
            placeholderTextColor="#A1A1AA"
            style={styles.textInput}
          />

          <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
            <Icon name="send" color="#fff" size={18} />
          </TouchableOpacity>
        </View>

        {/* IMAGE PREVIEW */}
        <Modal transparent visible={!!previewImg} animationType="fade">
          <TouchableOpacity
            style={styles.previewWrapper}
            onPress={() => setPreviewImg(null)}
          >
            <Image
              source={{ uri: previewImg }}
              style={styles.previewImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#18181B",
    alignItems: "center",
  },
  avatar: { width: 42, height: 42, borderRadius: 21 },
  headerName: { color: "#fff", fontSize: 17, fontWeight: "600" },
  headerStatus: { fontSize: 12, marginTop: 2 },

  messageBubble: {
    maxWidth: width * 0.75,
    padding: 10,
    marginVertical: 4,
    borderRadius: 14,
  },
  leftBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#262626",
    borderBottomLeftRadius: 0,
  },
  rightBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#22C55E",
    borderBottomRightRadius: 0,
  },
  messageText: { fontSize: 15, color: "#eee" },
  statusText: {
    textAlign: "right",
    fontSize: 10,
    marginTop: 3,
    color: "#E5E5E5",
  },
  imageMessage: { width: width * 0.55, height: width * 0.55, borderRadius: 10 },
  typingDots: { flexDirection: "row", gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 7, backgroundColor: "#ccc" },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#18181B",
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: "#27272A",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 25,
    fontSize: 15,
    color: "#fff",
    marginHorizontal: 10,
  },
  sendBtn: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 25,
  },

  previewWrapper: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: { width: "90%", height: "90%" },
});




















