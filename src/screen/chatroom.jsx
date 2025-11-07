// // // import React, { useContext, useState, useEffect, useRef } from "react";
// // // import {
// // //   View,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   FlatList,
// // //   Image,
// // //   KeyboardAvoidingView,
// // //   Platform,
// // //   StyleSheet,
// // //   Modal,
// // //   ScrollView,
// // // } from "react-native";
// // // import Icon from "react-native-vector-icons/Ionicons";
// // // import { ChatContext } from "../component/contexapi";


// // // export default function ChatRoom({ route, navigation }) {
// // //   const { id } = route.params;
// // //   const { messages, myUsername, sendMessage, onlineUsers, startCalling, socket, typingUser } =
// // //     useContext(ChatContext);

// // //   const [input, setInput] = useState("");
// // //   const [previewImg, setPreviewImg] = useState(null);
// // //   const flatListRef = useRef();

// // //   const filtered = messages.filter(
// // //     (m) => (m.from === myUsername && m.to === id) || (m.from === id && m.to === myUsername)
// // //   );

// // //   const displayMessages =
// // //     typingUser === id ? [...filtered, { id: "typing", from: id, message: "" }] : filtered;

// // //   useEffect(() => {
// // //     flatListRef.current?.scrollToEnd({ animated: true });
// // //   }, [displayMessages]);

// // //   const handleSend = () => {
// // //     if (input.trim()) {
// // //       sendMessage(id, input.trim(), "text");
// // //       setInput("");
// // //     }
// // //   };

// // //   const handleTyping = (text) => {
// // //     setInput(text);
// // //     if (text.trim()) {
// // //       socket.emit("typing", { from: myUsername, to: id });
// // //     }
// // //   };

// // //   const handlePickImage = async (uri) => {
// // //     // For RN, you can use react-native-image-picker or similar to pick image
// // //     if (!uri) return;
// // //     sendMessage(id, uri, "image");
// // //   };

// // //   const startAudioCall = () => {
// // //     navigation.navigate("AudioCall", { userId: id });
// // //   };

// // //   const startVideoCall = () => {
// // //     try {
// // //       startCalling(id);
// // //     } catch (error) {
// // //       console.log("Error starting call:", error);
// // //     }
// // //   };

// // //   const renderItem = ({ item }) => {
// // //     const isMine = item.from === myUsername;
// // //     const isTyping = item.id === "typing";

// // //     return (
// // //       <View
// // //         style={[
// // //           styles.messageContainer,
// // //           isMine ? styles.messageRight : styles.messageLeft,
// // //         ]}
// // //       >
// // //         {isTyping ? (
// // //           <View style={styles.typingDots}>
// // //             <View style={[styles.dot, { animationDelay: '0ms' }]} />
// // //             <View style={[styles.dot, { animationDelay: '150ms' }]} />
// // //             <View style={[styles.dot, { animationDelay: '300ms' }]} />
// // //           </View>
// // //         ) : item.type === "image" ? (
// // //           <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
// // //             <Image source={{ uri: item.message }} style={styles.imageMessage} />
// // //           </TouchableOpacity>
// // //         ) : (
// // //           <Text style={[styles.messageText, isMine && { color: "#fff" }]}>{item.message}</Text>
// // //         )}
// // //         {isMine && !isTyping && (
// // //           <Text style={styles.statusText}>{item.seen ? "✓✓ Seen" : "✓ Sent"}</Text>
// // //         )}
// // //       </View>
// // //     );
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView
// // //       style={styles.container}
// // //       behavior={Platform.OS === "ios" ? "padding" : undefined}
// // //       keyboardVerticalOffset={90}
// // //     >
// // //       {/* Header */}
// // //       <View style={styles.header}>
// // //         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
// // //           <Icon name="arrow-back" size={24} color="#fff" />
// // //         </TouchableOpacity>
// // //         <Image
// // //           source={{ uri: `https://placekitten.com/40/40` }}
// // //           style={styles.avatar}
// // //         />
// // //         <View style={{ flex: 1 }}>
// // //           <Text style={styles.headerName}>{id}</Text>
// // //           <Text style={[styles.headerStatus, onlineUsers.includes(id) ? { color: "#34D399" } : { color: "#D1D5DB" }]}>
// // //             {onlineUsers.includes(id) ? "Online" : "Offline"}
// // //           </Text>
// // //         </View>
// // //         <View style={styles.headerIcons}>
// // //           <TouchableOpacity onPress={startAudioCall} style={styles.callButton}>
// // //             <Icon name="call" size={18} color="#fff" />
// // //           </TouchableOpacity>
// // //           <TouchableOpacity onPress={startVideoCall} style={[styles.callButton, { backgroundColor: "#3B82F6" }]}>
// // //             <Icon name="videocam" size={18} color="#fff" />
// // //           </TouchableOpacity>
// // //           <Icon name="ellipsis-vertical" size={20} color="#fff" />
// // //         </View>
// // //       </View>

// // //       {/* Messages */}
// // //       <FlatList
// // //         ref={flatListRef}
// // //         data={displayMessages}
// // //         keyExtractor={(item, idx) => item.id || idx.toString()}
// // //         renderItem={renderItem}
// // //         contentContainerStyle={{ padding: 8 }}
// // //       />

// // //       {/* Input Bar */}
// // //       <View style={styles.inputContainer}>
// // //         <TouchableOpacity
// // //           onPress={() => handlePickImage(null)}
// // //           style={styles.imagePickerButton}
// // //         >
// // //           <Icon name="image" size={24} color="#10B981" />
// // //         </TouchableOpacity>
// // //         <TextInput
// // //           value={input}
// // //           onChangeText={handleTyping}
// // //           placeholder="Type a message..."
// // //           style={styles.textInput}
// // //         />
// // //         <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
// // //           <Text style={{ color: "#fff", fontWeight: "600" }}>Send</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       {/* Image Preview Modal */}
// // //       <Modal visible={!!previewImg} transparent={true} animationType="fade">
// // //         <TouchableOpacity
// // //           style={styles.previewContainer}
// // //           onPress={() => setPreviewImg(null)}
// // //         >
// // //           <Image source={{ uri: previewImg }} style={styles.previewImage} resizeMode="contain" />
// // //         </TouchableOpacity>
// // //       </Modal>
// // //     </KeyboardAvoidingView>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, backgroundColor: "#F3F4F6" },
// // //   header: {
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     backgroundColor: "#075E54",
// // //     padding: 12,
// // //   },
// // //   avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
// // //   headerName: { fontSize: 16, fontWeight: "600", color: "#fff" },
// // //   headerStatus: { fontSize: 12 },
// // //   headerIcons: { flexDirection: "row", alignItems: "center", gap: 8 },
// // //   callButton: { backgroundColor: "#10B981", padding: 8, borderRadius: 20, marginHorizontal: 2 },
// // //   messageContainer: {
// // //     maxWidth: "80%",
// // //     borderRadius: 16,
// // //     padding: 10,
// // //     marginVertical: 4,
// // //   },
// // //   messageLeft: { backgroundColor: "#fff", alignSelf: "flex-start", borderBottomLeftRadius: 0 },
// // //   messageRight: { backgroundColor: "#10B981", alignSelf: "flex-end", borderBottomRightRadius: 0 },
// // //   messageText: { fontSize: 14 },
// // //   statusText: { fontSize: 10, marginTop: 2, color: "#E5E7EB" },
// // //   typingDots: { flexDirection: "row", gap: 4 },
// // //   dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#9CA3AF", marginHorizontal: 1 },
// // //   inputContainer: {
// // //     flexDirection: "row",
// // //     padding: 8,
// // //     alignItems: "center",
// // //     backgroundColor: "#fff",
// // //   },
// // //   textInput: {
// // //     flex: 1,
// // //     backgroundColor: "#F3F4F6",
// // //     borderRadius: 20,
// // //     paddingHorizontal: 12,
// // //     paddingVertical: Platform.OS === "ios" ? 10 : 6,
// // //     marginHorizontal: 6,
// // //   },
// // //   sendButton: { backgroundColor: "#10B981", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
// // //   imagePickerButton: { padding: 8 },
// // //   previewContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.9)", justifyContent: "center", alignItems: "center" },
// // //   previewImage: { width: "90%", height: "90%" },
// // // });









// // import React, { useContext, useState, useEffect, useRef } from "react";
// // import {
// //   View,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   FlatList,
// //   Image,
// //   KeyboardAvoidingView,
// //   Platform,
// //   StyleSheet,
// //   Modal,
// // } from "react-native";
// // import Icon from "react-native-vector-icons/Ionicons";
// // import { ChatContext } from "../component/contexapi";

// // export default function ChatRoom({ route, navigation }) {
// //   const { id } = route.params;
// //   const { messages, myUsername, setactivechatrom, sendMessage, onlineUsers, startCalling, socket, typingUser } =
// //     useContext(ChatContext);

// //   const [input, setInput] = useState("");
// //   const [previewImg, setPreviewImg] = useState(null);
// //   const flatListRef = useRef();


// //   useEffect(() => {
// //     setactivechatrom(false)

// //   }, [])
// //   useEffect(() => {
// //     const unsubscribe = navigation.addListener('beforeRemove', (e) => {
// //       // Back button press detect hua
// //       console.log('cakkk')
// //       setactivechatrom(true);
// //     });

// //     return unsubscribe;
// //   }, [navigation]);


// //   const filtered = messages.filter(
// //     (m) => (m.from === myUsername && m.to === id) || (m.from === id && m.to === myUsername)
// //   );

// //   const displayMessages =
// //     typingUser === id ? [...filtered, { id: "typing", from: id, message: "" }] : filtered;

// //   useEffect(() => {
// //     flatListRef.current?.scrollToEnd({ animated: true });
// //   }, [displayMessages]);

// //   const handleSend = () => {
// //     if (input.trim()) {
// //       sendMessage(id, input.trim(), "text");
// //       setInput("");
// //     }
// //   };

// //   const handleTyping = (text) => {
// //     setInput(text);
// //     if (text.trim()) {
// //       socket.emit("typing", { from: myUsername, to: id });
// //     }
// //   };

// //   const renderItem = ({ item }) => {
// //     const isMine = item.from === myUsername;
// //     const isTyping = item.id === "typing";

// //     return (
// //       <View
// //         style={[
// //           styles.messageContainer,
// //           isMine ? styles.messageRight : styles.messageLeft,
// //         ]}
// //       >
// //         {isTyping ? (
// //           <View style={styles.typingDots}>
// //             <View style={styles.dot} />
// //             <View style={styles.dot} />
// //             <View style={styles.dot} />
// //           </View>
// //         ) : item.type === "image" ? (
// //           <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
// //             <Image source={{ uri: item.message }} style={styles.imageMessage} />
// //           </TouchableOpacity>
// //         ) : (
// //           <Text style={[styles.messageText, isMine && { color: "#fff" }]}>{item.message}</Text>
// //         )}
// //         {isMine && !isTyping && (
// //           <Text style={styles.statusText}>{item.seen ? "✓✓ Seen" : "✓ Sent"}</Text>
// //         )}
// //       </View>
// //     );
// //   };

// //   return (
// //     <KeyboardAvoidingView
// //       style={styles.container}
// //       behavior={Platform.OS === "ios" ? "padding" : undefined}
// //       keyboardVerticalOffset={90}
// //     >
// //       {/* Header */}
// //       <View style={styles.header}>
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
// //           <Icon name="arrow-back" size={24} color="#fff" />
// //         </TouchableOpacity>
// //         <Image
// //           source={{ uri: `https://placekitten.com/40/40` }}
// //           style={styles.avatar}
// //         />
// //         <View style={{ flex: 1 }}>
// //           <Text style={styles.headerName}>{id}</Text>
// //           <Text style={[styles.headerStatus, onlineUsers.includes(id) ? { color: "#34D399" } : { color: "#9CA3AF" }]}>
// //             {onlineUsers.includes(id) ? "Online" : "Offline"}
// //           </Text>
// //         </View>
// //         <View style={styles.headerIcons}>
// //           <TouchableOpacity onPress={() => navigation.navigate("AudioCall", { userId: id })} style={styles.callButton}>
// //             <Icon name="call" size={18} color="#fff" />
// //           </TouchableOpacity>
// //           <TouchableOpacity onPress={() => startCalling(id)} style={[styles.callButton, { backgroundColor: "#3B82F6" }]}>
// //             <Icon name="videocam" size={18} color="#fff" />
// //           </TouchableOpacity>
// //           <Icon name="ellipsis-vertical" size={20} color="#fff" />
// //         </View>
// //       </View>

// //       {/* Messages */}
// //       <FlatList
// //         ref={flatListRef}
// //         data={displayMessages}
// //         keyExtractor={(item, idx) => item.id || idx.toString()}
// //         renderItem={renderItem}
// //         contentContainerStyle={{ padding: 8 }}
// //       />

// //       {/* Input Bar */}
// //       <View style={styles.inputContainer}>
// //         <TouchableOpacity style={styles.imagePickerButton}>
// //           <Icon name="image" size={24} color="#10B981" />
// //         </TouchableOpacity>
// //         <TextInput
// //           value={input}
// //           onChangeText={handleTyping}
// //           placeholder="Type a message..."
// //           placeholderTextColor="#9CA3AF"
// //           style={styles.textInput}
// //         />
// //         <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
// //           <Icon name="send" size={20} color="#fff" />
// //         </TouchableOpacity>
// //       </View>

// //       {/* Image Preview Modal */}
// //       <Modal visible={!!previewImg} transparent={true} animationType="fade">
// //         <TouchableOpacity
// //           style={styles.previewContainer}
// //           onPress={() => setPreviewImg(null)}
// //         >
// //           <Image source={{ uri: previewImg }} style={styles.previewImage} resizeMode="contain" />
// //         </TouchableOpacity>
// //       </Modal>
// //     </KeyboardAvoidingView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: "#121212" },
// //   header: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     backgroundColor: "#1F1F1F",
// //     padding: 12,
// //   },
// //   avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
// //   headerName: { fontSize: 16, fontWeight: "600", color: "#fff" },
// //   headerStatus: { fontSize: 12 },
// //   headerIcons: { flexDirection: "row", alignItems: "center", gap: 8 },
// //   callButton: { backgroundColor: "#10B981", padding: 8, borderRadius: 20, marginHorizontal: 2 },
// //   messageContainer: {
// //     maxWidth: "80%",
// //     borderRadius: 16,
// //     padding: 10,
// //     marginVertical: 4,
// //   },
// //   messageLeft: { backgroundColor: "#2C2C2C", alignSelf: "flex-start", borderBottomLeftRadius: 0 },
// //   messageRight: { backgroundColor: "#10B981", alignSelf: "flex-end", borderBottomRightRadius: 0 },
// //   messageText: { fontSize: 14, color: "#E5E7EB" },
// //   statusText: { fontSize: 10, marginTop: 2, color: "#D1D5DB" },
// //   typingDots: { flexDirection: "row", gap: 4 },
// //   dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#9CA3AF", marginHorizontal: 1 },
// //   inputContainer: {
// //     flexDirection: "row",
// //     padding: 8,
// //     alignItems: "center",
// //     backgroundColor: "#1F1F1F",
// //   },
// //   textInput: {
// //     flex: 1,
// //     backgroundColor: "#2C2C2C",
// //     borderRadius: 20,
// //     paddingHorizontal: 12,
// //     paddingVertical: Platform.OS === "ios" ? 10 : 6,
// //     marginHorizontal: 6,
// //     color: "#E5E7EB",
// //   },
// //   sendButton: { backgroundColor: "#10B981", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
// //   imagePickerButton: { padding: 8 },
// //   previewContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.9)", justifyContent: "center", alignItems: "center" },
// //   previewImage: { width: "90%", height: "90%" },
// //   imageMessage: { width: 200, height: 200, borderRadius: 12 },
// // });














// import React, { useContext, useState, useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Image,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Modal,
// } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import { ChatContext } from "../component/contexapi";

// export default function ChatRoom({ route, navigation }) {
//   const { id } = route.params;
//   const {
//     messages,
//     myUsername,
//     setactivechatrom,
//     sendMessage,
//     onlineUsers,
//     startCalling,
//     socket,
//     typingUser,
//   } = useContext(ChatContext);

//   const [input, setInput] = useState("");
//   const [previewImg, setPreviewImg] = useState(null);
//   const [menuVisible, setMenuVisible] = useState(false); // 🔹 3-dot menu state
//   const flatListRef = useRef();

//   useEffect(() => {
//     setactivechatrom(false);
//   }, []);

//   useEffect(() => {
//     const unsubscribe = navigation.addListener("beforeRemove", (e) => {
//       setactivechatrom(true);
//     });
//     return unsubscribe;
//   }, [navigation]);

//   const filtered = messages.filter(
//     (m) =>
//       (m.from === myUsername && m.to === id) ||
//       (m.from === id && m.to === myUsername)
//   );

//   const displayMessages =
//     typingUser === id
//       ? [...filtered, { id: "typing", from: id, message: "" }]
//       : filtered;

//   useEffect(() => {
//     flatListRef.current?.scrollToEnd({ animated: true });
//   }, [displayMessages]);

//   const handleSend = () => {
//     if (input.trim()) {
//       sendMessage(id, input.trim(), "text");
//       setInput("");
//     }
//   };

//   const handleTyping = (text) => {
//     setInput(text);
//     if (text.trim()) {
//       socket.emit("typing", { from: myUsername, to: id });
//     }
//   };

//   const renderItem = ({ item }) => {
//     const isMine = item.from === myUsername;
//     const isTyping = item.id === "typing";

//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isMine ? styles.messageRight : styles.messageLeft,
//         ]}
//       >
//         {isTyping ? (
//           <View style={styles.typingDots}>
//             <View style={styles.dot} />
//             <View style={styles.dot} />
//             <View style={styles.dot} />
//           </View>
//         ) : item.type === "image" ? (
//           <TouchableOpacity onPress={() => setPreviewImg(item.message)}>
//             <Image source={{ uri: item.message }} style={styles.imageMessage} />
//           </TouchableOpacity>
//         ) : (
//           <Text style={[styles.messageText, isMine && { color: "#fff" }]}>
//             {item.message}
//           </Text>
//         )}
//         {isMine && !isTyping && (
//           <Text style={styles.statusText}>
//             {item.seen ? "✓✓ Seen" : "✓ Sent"}
//           </Text>
//         )}
//       </View>
//     );
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//       keyboardVerticalOffset={90}
//     >
//       {/* 🔹 Header */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           style={{ marginRight: 10 }}
//         >
//           <Icon name="arrow-back" size={24} color="#fff" />
//         </TouchableOpacity>

//         <Image
//           source={{ uri: `https://placekitten.com/40/40` }}
//           style={styles.avatar}
//         />

//         <View style={{ flex: 1 }}>
//           <Text style={styles.headerName}>{id}</Text>
//           <Text
//             style={[
//               styles.headerStatus,
//               onlineUsers.includes(id)
//                 ? { color: "#34D399" }
//                 : { color: "#9CA3AF" },
//             ]}
//           >
//             {onlineUsers.includes(id) ? "Online" : "Offline"}
//           </Text>
//         </View>

//         <View style={styles.headerIcons}>
//           <TouchableOpacity
//             onPress={() => navigation.navigate("AudioCall", { userId: id })}
//             style={styles.callButton}
//           >
//             <Icon name="call" size={18} color="#fff" />
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => startCalling(id)}
//             style={[styles.callButton, { backgroundColor: "#3B82F6" }]}
//           >
//             <Icon name="videocam" size={18} color="#fff" />
//           </TouchableOpacity>

//           {/* 🔹 3 Dot Menu Button */}
//           <TouchableOpacity onPress={() => setMenuVisible(true)}>
//             <Icon name="ellipsis-vertical" size={20} color="#fff" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* 🔹 Chat Messages */}
//       <FlatList
//         ref={flatListRef}
//         data={displayMessages}
//         keyExtractor={(item, idx) => item.id || idx.toString()}
//         renderItem={renderItem}
//         contentContainerStyle={{ padding: 8 }}
//       />

//       {/* 🔹 Input Bar */}
//       <View style={styles.inputContainer}>
//         <TouchableOpacity style={styles.imagePickerButton}>
//           <Icon name="image" size={24} color="#10B981" />
//         </TouchableOpacity>
//         <TextInput
//           value={input}
//           onChangeText={handleTyping}
//           placeholder="Type a message..."
//           placeholderTextColor="#9CA3AF"
//           style={styles.textInput}
//         />
//         <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
//           <Icon name="send" size={20} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       {/* 🔹 Image Preview */}
//       <Modal visible={!!previewImg} transparent animationType="fade">
//         <TouchableOpacity
//           style={styles.previewContainer}
//           onPress={() => setPreviewImg(null)}
//         >
//           <Image
//             source={{ uri: previewImg }}
//             style={styles.previewImage}
//             resizeMode="contain"
//           />
//         </TouchableOpacity>
//       </Modal>

//       {/* 🔹 3-dot Menu Modal */}
//       <Modal
//         visible={menuVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setMenuVisible(false)}
//       >
//         <TouchableOpacity
//           activeOpacity={1}
//           onPress={() => setMenuVisible(false)}
//           style={styles.menuOverlay}
//         >
//           <View style={styles.menuBox}>
//             <TouchableOpacity
//               onPress={() => {
//                 setMenuVisible(false);
//                 navigation.navigate("paypatner", { userId: id });
//               }}
//               style={styles.menuItem}
//             >
//               <Icon name="person" size={18} color="#10B981" />
//               <Text style={styles.menuText}>View Profile</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => {
//                 setMenuVisible(false);
//                 alert("Coming soon 🚧");
//               }}
//               style={styles.menuItem}
//             >
//               <Icon name="alert" size={18} color="#F59E0B" />
//               <Text style={styles.menuText}>Report User</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => {
//                 setMenuVisible(false);
//                 alert("User blocked ❌");
//               }}
//               style={styles.menuItem}
//             >
//               <Icon name="hand" size={18} color="#EF4444" />
//               <Text style={styles.menuText}>Block User</Text>
//             </TouchableOpacity>
//           </View>
//         </TouchableOpacity>
//       </Modal>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#121212" },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#1F1F1F",
//     padding: 12,
//   },
//   avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
//   headerName: { fontSize: 16, fontWeight: "600", color: "#fff" },
//   headerStatus: { fontSize: 12 },
//   headerIcons: { flexDirection: "row", alignItems: "center", gap: 8 },
//   callButton: {
//     backgroundColor: "#10B981",
//     padding: 8,
//     borderRadius: 20,
//     marginHorizontal: 2,
//   },
//   messageContainer: {
//     maxWidth: "80%",
//     borderRadius: 16,
//     padding: 10,
//     marginVertical: 4,
//   },
//   messageLeft: {
//     backgroundColor: "#2C2C2C",
//     alignSelf: "flex-start",
//     borderBottomLeftRadius: 0,
//   },
//   messageRight: {
//     backgroundColor: "#10B981",
//     alignSelf: "flex-end",
//     borderBottomRightRadius: 0,
//   },
//   messageText: { fontSize: 14, color: "#E5E7EB" },
//   statusText: { fontSize: 10, marginTop: 2, color: "#D1D5DB" },
//   typingDots: { flexDirection: "row", gap: 4 },
//   dot: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: "#9CA3AF",
//     marginHorizontal: 1,
//   },
//   inputContainer: {
//     flexDirection: "row",
//     padding: 8,
//     alignItems: "center",
//     backgroundColor: "#1F1F1F",
//   },
//   textInput: {
//     flex: 1,
//     backgroundColor: "#2C2C2C",
//     borderRadius: 20,
//     paddingHorizontal: 12,
//     paddingVertical: Platform.OS === "ios" ? 10 : 6,
//     marginHorizontal: 6,
//     color: "#E5E7EB",
//   },
//   sendButton: {
//     backgroundColor: "#10B981",
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     borderRadius: 20,
//   },
//   imagePickerButton: { padding: 8 },
//   previewContainer: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.9)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   previewImage: { width: "90%", height: "90%" },
//   imageMessage: { width: 200, height: 200, borderRadius: 12 },

//   // 🔹 Menu styles
//   menuOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.4)",
//     justifyContent: "flex-start",
//     alignItems: "flex-end",
//   },
//   menuBox: {
//     backgroundColor: "#1F1F1F",
//     width: 180,
//     marginTop: 55,
//     marginRight: 10,
//     borderRadius: 8,
//     paddingVertical: 6,
//     elevation: 6,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderBottomColor: "#2C2C2C",
//     borderBottomWidth: 1,
//   },
//   menuText: { color: "#E5E7EB", fontSize: 14, marginLeft: 10 },
// });


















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
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchImageLibrary } from "react-native-image-picker";
import { ChatContext } from "../component/contexapi";
import api from "../component/basaxiosapi";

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
  const [menuVisible, setMenuVisible] = useState(false);
  const flatListRef = useRef();

  useEffect(() => setactivechatrom(false), []);
  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", () => setactivechatrom(true));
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

  useEffect(() => flatListRef.current?.scrollToEnd({ animated: true }), [displayMessages]);

  // Send text message
  const handleSend = () => {
    if (input.trim()) {
      sendMessage(id, input.trim(), "text");
      setInput("");
    }
  };

  const handleTyping = (text) => {
    setInput(text);
    if (text.trim()) socket.emit("typing", { from: myUsername, to: id });
  };

  // Pick image from device
  const pickImage = () => {
    launchImageLibrary(
      { mediaType: "photo", quality: 0.7 },
      (response) => {
        if (response.didCancel) return;
        if (response.errorCode) return console.log("Picker error:", response.errorMessage);
        const asset = response.assets[0];
        uploadImage(asset);
      }
    );
  };

  // Upload image to Node.js server
  const uploadImage = async (image) => {
    const formData = new FormData();
    formData.append("image", {
      uri: image.uri,
      name: image.fileName || "photo.jpg",
      type: image.type || "image/jpeg",
    });

    try {
      // Axios POST request to Node.js server
      const res = await api.post("/upload",

        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(res.data.url)

      const data = res.data;
      if (data.url) {
        // send the image URL via your chat socket
        sendMessage(id, data.url, "image");
      }
    } catch (err) {
      console.log("Upload error:", err);
    }
  };
  const renderItem = ({ item }) => {
    const isMine = item.from === myUsername;
    const isTyping = item.id === "typing";

    return (
      <View style={[styles.messageContainer, isMine ? styles.messageRight : styles.messageLeft]}>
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
          <Text style={[styles.messageText, isMine && { color: "#fff" }]}>{item.message}</Text>
        )}

        {isMine && !isTyping && (
          <Text style={styles.statusText}>{item.seen ? "✓✓ Seen" : "✓ Sent"}</Text>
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Image source={{ uri: `https://placekitten.com/40/40` }} style={styles.avatar} />

        <View style={{ flex: 1 }}>
          <Text style={styles.headerName}>{id}</Text>
          <Text
            style={[
              styles.headerStatus,
              onlineUsers.includes(id) ? { color: "#34D399" } : { color: "#9CA3AF" },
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

          <TouchableOpacity onPress={() => startCalling(id)} style={[styles.callButton, { backgroundColor: "#3B82F6" }]}>
            <Icon name="videocam" size={18} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Icon name="ellipsis-vertical" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={displayMessages}
        keyExtractor={(item, idx) => item.id || idx.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 8 }}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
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

      {/* Image Preview */}
      <Modal visible={!!previewImg} transparent animationType="fade">
        <TouchableOpacity style={styles.previewContainer} onPress={() => setPreviewImg(null)}>
          <Image source={{ uri: previewImg }} style={styles.previewImage} resizeMode="contain" />
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: { flexDirection: "row", alignItems: "center", backgroundColor: "#1F1F1F", padding: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  headerName: { fontSize: 16, fontWeight: "600", color: "#fff" },
  headerStatus: { fontSize: 12 },
  headerIcons: { flexDirection: "row", alignItems: "center", gap: 8 },
  callButton: { backgroundColor: "#10B981", padding: 8, borderRadius: 20, marginHorizontal: 2 },
  messageContainer: { maxWidth: "80%", borderRadius: 16, padding: 10, marginVertical: 4 },
  messageLeft: { backgroundColor: "#2C2C2C", alignSelf: "flex-start", borderBottomLeftRadius: 0 },
  messageRight: { backgroundColor: "#10B981", alignSelf: "flex-end", borderBottomRightRadius: 0 },
  messageText: { fontSize: 14, color: "#E5E7EB" },
  statusText: { fontSize: 10, marginTop: 2, color: "#D1D5DB" },
  typingDots: { flexDirection: "row", gap: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#9CA3AF", marginHorizontal: 1 },
  inputContainer: { flexDirection: "row", padding: 8, alignItems: "center", backgroundColor: "#1F1F1F" },
  textInput: { flex: 1, backgroundColor: "#2C2C2C", borderRadius: 20, paddingHorizontal: 12, paddingVertical: Platform.OS === "ios" ? 10 : 6, marginHorizontal: 6, color: "#E5E7EB" },
  sendButton: { backgroundColor: "#10B981", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  imagePickerButton: { padding: 8 },
  previewContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.9)", justifyContent: "center", alignItems: "center" },
  previewImage: { width: "90%", height: "90%" },
  imageMessage: { width: 200, height: 200, borderRadius: 12 },
});







