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
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { launchImageLibrary } from "react-native-image-picker";
import { useNavigation } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");
const AVATAR_SIZE = Math.round(width * 0.12);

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

  useEffect(() => {
    setactivechatrom(false);
    return () => setactivechatrom(true);
  }, []);

  const avatarColors = [
    "#25D366", "#34B7F1", "#F59E0B", "#EF4444",
    "#8B5CF6", "#EC4899", "#14B8A6", "#F97316",
  ];

  const getAvatarColor = (name = "") => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarColors[Math.abs(hash) % avatarColors.length];
  };

  const firstLetter = id?.charAt(0).toUpperCase();
  const bgColor = getAvatarColor(id);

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
      { mediaType: "photo", includeBase64: true, quality: 0.7 },
      (res) => {
        if (res.assets?.[0]) {
          sendMessage(
            id,
            "data:image/jpeg;base64," + res.assets[0].base64,
            "image"
          );
        }
      }
    );
  };

  const generateUserID = () => {
    let idd = myUsername + id;
    let final = Date.now();
    return idd + final;
  };
  let idd = generateUserID();

  const calling = async () => {
    try {
      socket.emit("call-user", {
        from: myUsername,
        to: id,
        callType: "video",
        roomId: idd,
      });
      navigation.navigate("videoscreen", {
        to: id,
        callType: "video",
        from: myUsername,
        roomid: idd,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const audioo = async () => {

    try {
      socket.emit("call-user", {
        from: myUsername,
        to: id,
        callType: "audio",
      });
      navigation.navigate("AudioCall", {
        toUser: id,
        callType: "audio",
        from: myUsername,
      });
    } catch (error) {
      console.log(error);
    }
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
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate("ChatList")}>
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          <View style={[styles.avatarCircle, { backgroundColor: bgColor }]}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("partnerpremiunchoose", { user: id })
              }
            >
              <Text style={styles.avatarLetter}>{firstLetter}</Text>
            </TouchableOpacity>
          </View>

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

          <TouchableOpacity onPress={calling} style={{ marginRight: 16 }}>
            <Icon name="videocam" size={24} color="#22C55E" />
          </TouchableOpacity>

          <TouchableOpacity onPress={audioo} style={{ marginRight: 8 }}>
            <Icon name="call" size={22} color="#22C55E" />
          </TouchableOpacity>
        </View>

        {/* CHAT LIST */}
        <FlatList
          ref={flatListRef}
          data={displayMessages}
          renderItem={renderItem}
          keyExtractor={(item, index) => item?.id || index.toString()}
          contentContainerStyle={{ padding: 10, flexGrow: 1, justifyContent: "flex-end" }}
          keyboardShouldPersistTaps="handled"
        />

        {/* INPUT */}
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
        <Modal transparent visible={!!previewImg}>
          <TouchableOpacity
            style={styles.previewWrapper}
            onPress={() => setPreviewImg(null)}
          >
            <Image source={{ uri: previewImg }} style={styles.previewImage} />
          </TouchableOpacity>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.04,
    backgroundColor: "#18181B",
    marginTop: Platform.OS === "android" ? 0 : 0,
    marginTop: 29,
  },
  avatarCircle: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLetter: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: AVATAR_SIZE * 0.5,
  },
  headerName: { color: "#fff", fontSize: width * 0.045, fontWeight: "600" },
  headerStatus: { fontSize: width * 0.03, marginTop: 2 },

  messageBubble: {
    maxWidth: width * 0.75,
    padding: width * 0.03,
    marginVertical: height * 0.005,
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
  messageText: { fontSize: width * 0.038, color: "#eee" },
  statusText: {
    textAlign: "right",
    fontSize: width * 0.028,
    marginTop: 3,
    color: "#E5E5E5",
  },
  imageMessage: { width: width * 0.55, height: width * 0.55, borderRadius: 10 },

  typingDots: { flexDirection: "row", gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 7, backgroundColor: "#ccc" },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.03,
  },
  textInput: {
    flex: 1,
    backgroundColor: "#27272A",
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.04,
    borderRadius: 25,
    fontSize: width * 0.038,
    color: "#fff",
    marginHorizontal: width * 0.02,
  },
  sendBtn: {
    backgroundColor: "#22C55E",
    padding: width * 0.035,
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
