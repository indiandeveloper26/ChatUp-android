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
  StatusBar,
  Animated,
  Keyboard // Keyboard listener ke liye import kiya
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { launchImageLibrary } from "react-native-image-picker";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");
const AVATAR_SIZE = 42;

export default function ChatRoom({ route }) {
  const { id } = route.params;
  const navigation = useNavigation();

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
  const flatListRef = useRef();
  const sendBtnScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setactivechatrom(false);

    // Keyboard open hone par list ko end tak scroll karne ke liye listener
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }
    );

    return () => {
      setactivechatrom(true);
      keyboardDidShowListener.remove();
    };
  }, []);

  const firstLetter = id?.charAt(0).toUpperCase() || "?";
  const isOnline = onlineUsers.includes(id);

  const filteredMessages = messages.filter(
    (m) => (m.from === myUsername && m.to === id) || (m.from === id && m.to === myUsername)
  );

  const displayMessages = typingUser === id
    ? [...filteredMessages, { id: "typing", from: id, type: "typing" }]
    : filteredMessages;

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(id, input.trim(), "text");
      setInput("");
      socket.emit("stopTyping", { from: myUsername, to: id });
    }
  };

  const handleTyping = (text) => {
    setInput(text);
    Animated.spring(sendBtnScale, {
      toValue: text.length > 0 ? 1.1 : 1,
      useNativeDriver: true,
    }).start();
    socket.emit(text.trim() ? "typing" : "stopTyping", { from: myUsername, to: id });
  };

  const pickImage = () => {
    launchImageLibrary({ mediaType: "photo", includeBase64: true, quality: 0.7 }, (res) => {
      if (res.assets?.[0]) {
        sendMessage(id, "data:image/jpeg;base64," + res.assets[0].base64, "image");
      }
    });
  };

  const calling = () => {
    let idd = myUsername + id + Date.now();
    socket.emit("call-user", { from: myUsername, to: id, callType: "video", roomId: idd });
    navigation.navigate("videoscreen", { to: id, callType: "video", from: myUsername, roomid: idd });
  };

  const audioo = () => {
    socket.emit("call-user", { from: myUsername, to: id, callType: "audio" });
    navigation.navigate("AudioCall", { toUser: id, callType: "audio", from: myUsername });
  };

  const renderItem = ({ item }) => {
    const isMine = item.from === myUsername;
    const isTyping = item.type === "typing";

    return (
      <View style={[styles.msgWrapper, isMine ? { alignItems: "flex-end" } : { alignItems: "flex-start" }]}>
        <View style={[styles.bubble, isMine ? styles.myBubble : styles.theirBubble]}>
          {isTyping ? (
            <Text style={styles.typingText}>typing...</Text>
          ) : item.type === "image" ? (
            <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
              <Image source={{ uri: item.message }} style={styles.imageMsg} />
            </TouchableOpacity>
          ) : (
            <Text style={[styles.msgText, { color: isMine ? "#fff" : "#f1f5f9" }]}>{item.message}</Text>
          )}

          <View style={styles.meta}>
            <Text style={styles.time}>10:45 PM</Text>
            {isMine && !isTyping && (
              <Icon
                name={item.seen ? "checkmark-done" : "checkmark"}
                size={15}
                color={item.seen ? "#38bdf8" : "#94a3b8"}
                style={{ marginLeft: 4 }}
              />
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1e293b" />

      {/* Wrapper View taaki keyboard avoid sahi se kaam kare */}
      <View style={{ flex: 1 }}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate("ChatList")} style={styles.backBtn}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("partnerpremiunchoose", { user: id })}
            style={styles.headerProfile}
          >
            <View style={[styles.avatar, { backgroundColor: isOnline ? "#22c55e" : "#6366f1" }]}>
              <Text style={styles.avatarLetter}>{firstLetter}</Text>
            </View>
            <View style={styles.headerText}>
              <Text style={styles.headerName} numberOfLines={1}>{id}</Text>
              <Text style={[styles.headerStatus, { color: isOnline ? "#4ade80" : "#94a3b8" }]}>
                {isOnline ? "Online" : "Offline"}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={calling} style={styles.hIcon}><Icon name="videocam-outline" size={24} color="#fff" /></TouchableOpacity>
            <TouchableOpacity onPress={audioo} style={styles.hIcon}><Icon name="call-outline" size={22} color="#fff" /></TouchableOpacity>
          </View>
        </View>

        <Image
          source={{ uri: 'https://i.pinimg.com/originals/ab/ab/60/abab600fbc968600bcc5e3478e1784c0.jpg' }}
          style={styles.bgPattern}
          opacity={0.04}
        />

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          // Android ke liye null ya height use karein, iOS ke liye padding
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          // Header ki height ke barabar offset de taaki input bar na dabe
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        >
          <FlatList
            ref={flatListRef}
            data={displayMessages}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={styles.listContent}
            // Jab content badhe toh automatically scroll kare niche
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            // Jab layout change ho (keyboard khule) tab scroll kare
            onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />

          {/* INPUT BAR */}
          <View style={styles.inputArea}>
            <View style={styles.inputContainer}>
              <TouchableOpacity style={styles.utilBtn}>
                <Icon name="happy-outline" size={24} color="#94a3b8" />
              </TouchableOpacity>

              <TextInput
                placeholder="Message..."
                value={input}
                onChangeText={handleTyping}
                placeholderTextColor="#64748b"
                style={styles.textInput}
                multiline
              />

              <TouchableOpacity onPress={pickImage} style={styles.utilBtn}>
                <Icon name="camera-outline" size={24} color="#94a3b8" />
              </TouchableOpacity>
            </View>

            <Animated.View style={{ transform: [{ scale: sendBtnScale }] }}>
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                <Icon name={input.trim() ? "send" : "mic"} color="#fff" size={20} />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </KeyboardAvoidingView>
      </View>

      {/* FULL IMAGE MODAL */}
      <Modal transparent visible={!!previewImg} animationType="fade">
        <View style={styles.previewContainer}>
          <TouchableOpacity style={styles.closeModal} onPress={() => setPreviewImg(null)}>
            <Icon name="close" size={35} color="#fff" />
          </TouchableOpacity>
          <Image source={{ uri: previewImg }} style={styles.fullImage} resizeMode="contain" />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0f172a" },
  bgPattern: { ...StyleSheet.absoluteFillObject },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: Platform.OS === 'ios' ? 10 : StatusBar.currentHeight + 10,
    paddingBottom: 12,
    paddingHorizontal: 15,
    backgroundColor: "#1e293b",
    zIndex: 10,
  },
  backBtn: { paddingRight: 10 },
  headerProfile: { flex: 1, flexDirection: "row", alignItems: "center" },
  avatar: { width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: 21, justifyContent: "center", alignItems: "center" },
  avatarLetter: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  headerText: { marginLeft: 12 },
  headerName: { color: "#fff", fontSize: 17, fontWeight: "700" },
  headerStatus: { fontSize: 11, fontWeight: "500" },
  headerIcons: { flexDirection: "row" },
  hIcon: { paddingHorizontal: 10 },

  listContent: { paddingHorizontal: 15, paddingBottom: 20, paddingTop: 10 },
  msgWrapper: { marginVertical: 5 },
  bubble: { maxWidth: width * 0.78, padding: 12, borderRadius: 20 },
  myBubble: { backgroundColor: "#6366f1", borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: "#1e293b", borderBottomLeftRadius: 4 },
  msgText: { fontSize: 15, lineHeight: 22 },
  imageMsg: { width: width * 0.65, height: 250, borderRadius: 15 },
  typingText: { color: "#94a3b8", fontStyle: "italic" },
  meta: { flexDirection: "row", alignSelf: "flex-end", marginTop: 4, alignItems: "center" },
  time: { fontSize: 10, color: "rgba(255,255,255,0.5)" },

  inputArea: {
    flexDirection: "row",
    padding: 10,
    alignItems: "flex-end",
    backgroundColor: "#0f172a" // Background zaroori hai taaki list piche dikhe
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 25,
    alignItems: "center",
    paddingHorizontal: 10,
    marginRight: 8,
    minHeight: 48
  },
  textInput: { flex: 1, color: "#fff", fontSize: 16, paddingVertical: 8, maxHeight: 100 },
  utilBtn: { padding: 8 },
  sendBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: "#6366f1", justifyContent: "center", alignItems: "center", elevation: 5 },

  previewContainer: { flex: 1, backgroundColor: "#000", justifyContent: "center" },
  fullImage: { width: "100%", height: "80%" },
  closeModal: { position: "absolute", top: 50, right: 20, zIndex: 10 }
});