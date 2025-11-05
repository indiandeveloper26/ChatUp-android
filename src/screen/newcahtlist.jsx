


// // // // import React, { useEffect, useState, useContext } from "react";
// // // // import {
// // // //     View,
// // // //     Text,
// // // //     TouchableOpacity,
// // // //     FlatList,
// // // //     Alert,
// // // //     StyleSheet
// // // // } from "react-native";
// // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // import Icon from "react-native-vector-icons/Ionicons";
// // // // import { ChatContext } from "../component/contexapi";

// // // // export default function ChatList({ navigation }) {
// // // //     const [username, setUsername] = useState("");
// // // //     const [activeTab, setActiveTab] = useState("all"); // all or groups
// // // //     const {
// // // //         visibleChats = [],
// // // //         markChatAsRead,
// // // //         onlineUsers = [],
// // // //         addToDeletedUsers,
// // // //         myUsername
// // // //     } = useContext(ChatContext);

// // // //     useEffect(() => {
// // // //         const loadUsername = async () => {
// // // //             const savedName = await AsyncStorage.getItem("username");
// // // //             setUsername(savedName || "");
// // // //         };
// // // //         loadUsername();
// // // //     }, []);

// // // //     const openChat = async (item) => {
// // // //         if (!item?.adduser) return;
// // // //         await markChatAsRead?.(item.adduser);
// // // //         navigation.navigate("ChatRoom", { user: item.adduser });
// // // //     };

// // // //     const deleteChat = (user) => {
// // // //         if (!user) return;
// // // //         Alert.alert(
// // // //             "Delete Chat",
// // // //             `Delete chat with ${user}?`,
// // // //             [
// // // //                 { text: "Cancel", style: "cancel" },
// // // //                 {
// // // //                     text: "Delete",
// // // //                     style: "destructive",
// // // //                     onPress: () => addToDeletedUsers?.(user),
// // // //                 },
// // // //             ]
// // // //         );
// // // //     };

// // // //     const renderChatItem = ({ item }) => {
// // // //         const user = item.adduser || "Unknown";
// // // //         const firstLetter = user.charAt(0).toUpperCase();
// // // //         const isOnline = onlineUsers.includes(user);

// // // //         return (
// // // //             <View style={styles.chatItem}>
// // // //                 <TouchableOpacity
// // // //                     style={styles.chatLeft}
// // // //                     onPress={() => navigation.navigate("ChatRoom", { id: item.adduser })}
// // // //                 >
// // // //                     <View style={styles.avatar}>
// // // //                         <Text style={styles.avatarText}>{firstLetter}</Text>
// // // //                         <View
// // // //                             style={[
// // // //                                 styles.onlineDot,
// // // //                                 { backgroundColor: isOnline ? "#34D399" : "#9CA3AF" },
// // // //                             ]}
// // // //                         />
// // // //                     </View>
// // // //                     <View style={styles.chatText}>
// // // //                         <Text style={styles.username}>{user}</Text>
// // // //                         <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
// // // //                     </View>
// // // //                     {item.unreadCount > 0 && (
// // // //                         <View style={styles.unreadBadge}>
// // // //                             <Text style={styles.unreadText}>{item.unreadCount}</Text>
// // // //                         </View>
// // // //                     )}
// // // //                 </TouchableOpacity>
// // // //                 <TouchableOpacity
// // // //                     style={styles.deleteButton}
// // // //                     onPress={() => deleteChat(user)}
// // // //                 >
// // // //                     <Icon name="trash-outline" size={20} color="#fff" />
// // // //                 </TouchableOpacity>
// // // //             </View>
// // // //         );
// // // //     };

// // // //     return (
// // // //         <View style={styles.container}>
// // // //             {/* Tabs */}
// // // //             <View style={styles.tabs}>
// // // //                 <TouchableOpacity onPress={() => setActiveTab("all")}>
// // // //                     <Text style={[styles.tabText, activeTab === "all" && styles.activeTab]}>
// // // //                         All
// // // //                     </Text>
// // // //                 </TouchableOpacity>
// // // //                 <TouchableOpacity onPress={() => navigation.navigate("GroupList")}>
// // // //                     <Text style={styles.tabText}>Groups</Text>
// // // //                 </TouchableOpacity>
// // // //             </View>

// // // //             {/* Chat List */}
// // // //             {activeTab === "all" ? (
// // // //                 <FlatList
// // // //                     data={visibleChats}
// // // //                     keyExtractor={(item) => item.adduser || Math.random().toString()}
// // // //                     renderItem={renderChatItem}
// // // //                     contentContainerStyle={{ paddingVertical: 8 }}
// // // //                     ListEmptyComponent={
// // // //                         <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
// // // //                     }
// // // //                 />
// // // //             ) : null}
// // // //         </View>
// // // //     );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //     container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#F3F4F6" },
// // // //     tabs: {
// // // //         flexDirection: "row",
// // // //         justifyContent: "center",
// // // //         marginBottom: 8,
// // // //         borderBottomWidth: 1,
// // // //         borderColor: "#D1D5DB",
// // // //     },
// // // //     tabText: {
// // // //         fontSize: 16,
// // // //         fontWeight: "600",
// // // //         color: "#6B7280",
// // // //         marginHorizontal: 20,
// // // //         paddingBottom: 6,
// // // //     },
// // // //     activeTab: {
// // // //         color: "#10B981",
// // // //         borderBottomWidth: 2,
// // // //         borderColor: "#10B981",
// // // //     },
// // // //     chatItem: {
// // // //         flexDirection: "row",
// // // //         alignItems: "center",
// // // //         backgroundColor: "#FFFFFF",
// // // //         padding: 10,
// // // //         borderRadius: 8,
// // // //         marginBottom: 8,
// // // //         shadowColor: "#000",
// // // //         shadowOpacity: 0.05,
// // // //         shadowOffset: { width: 0, height: 1 },
// // // //         shadowRadius: 2,
// // // //         elevation: 1,
// // // //     },
// // // //     chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
// // // //     avatar: {
// // // //         width: 48,
// // // //         height: 48,
// // // //         borderRadius: 24,
// // // //         backgroundColor: "#E5E7EB",
// // // //         justifyContent: "center",
// // // //         alignItems: "center",
// // // //         marginRight: 10,
// // // //         position: "relative",
// // // //     },
// // // //     avatarText: { fontSize: 18, fontWeight: "bold", color: "#374151" },
// // // //     onlineDot: {
// // // //         width: 10,
// // // //         height: 10,
// // // //         borderRadius: 5,
// // // //         borderWidth: 2,
// // // //         borderColor: "#fff",
// // // //         position: "absolute",
// // // //         bottom: 0,
// // // //         right: 0,
// // // //     },
// // // //     chatText: { flex: 1, minWidth: 0 },
// // // //     username: { fontSize: 14, fontWeight: "600", color: "#111827" },
// // // //     lastMessage: { fontSize: 12, color: "#6B7280" },
// // // //     unreadBadge: {
// // // //         backgroundColor: "#10B981",
// // // //         paddingHorizontal: 6,
// // // //         paddingVertical: 2,
// // // //         borderRadius: 12,
// // // //         marginLeft: 6,
// // // //     },
// // // //     unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
// // // //     deleteButton: {
// // // //         backgroundColor: "#EF4444",
// // // //         padding: 6,
// // // //         borderRadius: 20,
// // // //         marginLeft: 8,
// // // //     },
// // // //     emptyText: { textAlign: "center", color: "#9CA3AF", marginTop: 20, fontSize: 14 },
// // // // });





















// // // import React, { useEffect, useState, useContext } from "react";
// // // import {
// // //     View,
// // //     Text,
// // //     TouchableOpacity,
// // //     FlatList,
// // //     Alert,
// // //     StyleSheet
// // // } from "react-native";
// // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // import Icon from "react-native-vector-icons/Ionicons";
// // // import { ChatContext } from "../component/contexapi";

// // // export default function ChatList({ navigation }) {
// // //     const [username, setUsername] = useState("");
// // //     const { visibleChats = [], onlineUsers = [], addToDeletedUsers } = useContext(ChatContext);




// // //     useEffect(() => {
// // //         const loadUsername = async () => {
// // //             const savedName = await AsyncStorage.getItem("username");
// // //             setUsername(savedName || "");
// // //         };
// // //         loadUsername();
// // //     }, []);

// // //     const openChat = (item) => {
// // //         if (!item?.adduser) return;
// // //         navigation.navigate("ChatRoom", { id: item.adduser });
// // //     };

// // //     const deleteChat = (user) => {
// // //         if (!user) return;
// // //         Alert.alert(
// // //             "Delete Chat",
// // //             `Delete chat with ${user}?`,
// // //             [
// // //                 { text: "Cancel", style: "cancel" },
// // //                 { text: "Delete", style: "destructive", onPress: () => addToDeletedUsers?.(user) },
// // //             ]
// // //         );
// // //     };



// // //     // ... rest of your imports and code

// // //     const renderChatItem = ({ item }) => {
// // //         const user = item.adduser || "Unknown";
// // //         const firstLetter = user.charAt(0).toUpperCase();
// // //         const isOnline = onlineUsers.includes(user);

// // //         const openOptions = () => {
// // //             // 3-dot pe press karne par alert ya menu
// // //             Alert.alert(
// // //                 "Options",
// // //                 `What do you want to do with ${user}?`,
// // //                 [
// // //                     { text: "Cancel", style: "cancel" },
// // //                     { text: "Delete", style: "destructive", onPress: () => addToDeletedUsers?.(user) },
// // //                 ]
// // //             );
// // //         };

// // //         return (
// // //             <View style={styles.chatItem}>
// // //                 <TouchableOpacity style={styles.chatLeft} onPress={() => openChat(item)}>
// // //                     <View style={styles.avatar}>
// // //                         <Text style={styles.avatarText}>{firstLetter}</Text>
// // //                         <View
// // //                             style={[
// // //                                 styles.onlineDot,
// // //                                 { backgroundColor: isOnline ? "#34D399" : "#6B7280" },
// // //                             ]}
// // //                         />
// // //                     </View>
// // //                     <View style={styles.chatText}>
// // //                         <Text style={styles.username}>{user}</Text>
// // //                         <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
// // //                     </View>
// // //                     {item.unreadCount > 0 && (
// // //                         <View style={styles.unreadBadge}>
// // //                             <Text style={styles.unreadText}>{item.unreadCount}</Text>
// // //                         </View>
// // //                     )}
// // //                 </TouchableOpacity>

// // //                 {/* 3-dot menu */}
// // //                 <TouchableOpacity style={styles.optionsButton} onPress={openOptions}>
// // //                     <Icon name="ellipsis-vertical" size={20} color="#fff" />
// // //                 </TouchableOpacity>
// // //             </View>
// // //         );
// // //     };



// // //     return (
// // //         <View style={styles.container}>
// // //             <FlatList
// // //                 data={visibleChats}
// // //                 keyExtractor={(item) => item.adduser || Math.random().toString()}
// // //                 renderItem={renderChatItem}
// // //                 contentContainerStyle={{ paddingVertical: 8 }}
// // //                 ListEmptyComponent={
// // //                     <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
// // //                 }
// // //             />
// // //         </View>
// // //     );
// // // }

// // // const styles = StyleSheet.create({
// // //     container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#121212" },
// // //     chatItem: {
// // //         flexDirection: "row",
// // //         alignItems: "center",
// // //         backgroundColor: "#1F1F1F",
// // //         padding: 12,
// // //         borderRadius: 12,
// // //         marginBottom: 10,
// // //         shadowColor: "#000",
// // //         shadowOpacity: 0.3,
// // //         shadowOffset: { width: 0, height: 2 },
// // //         shadowRadius: 4,
// // //         elevation: 3,
// // //     },
// // //     chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
// // //     avatar: {
// // //         width: 52,
// // //         height: 52,
// // //         borderRadius: 26,
// // //         backgroundColor: "#374151",
// // //         justifyContent: "center",
// // //         alignItems: "center",
// // //         marginRight: 12,
// // //         position: "relative",
// // //     },
// // //     avatarText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
// // //     onlineDot: {
// // //         width: 12,
// // //         height: 12,
// // //         borderRadius: 6,
// // //         borderWidth: 2,
// // //         borderColor: "#121212",
// // //         position: "absolute",
// // //         bottom: 0,
// // //         right: 0,
// // //     },
// // //     optionsButton: {
// // //         padding: 6,
// // //         borderRadius: 20,
// // //         marginLeft: 8,
// // //         backgroundColor: '#1F1F1F', // dark background for contrast
// // //         justifyContent: 'center',
// // //         alignItems: 'center',
// // //     },

// // //     chatText: { flex: 1, minWidth: 0 },
// // //     username: { fontSize: 16, fontWeight: "600", color: "#fff" },
// // //     lastMessage: { fontSize: 13, color: "#A1A1AA", marginTop: 2 },
// // //     unreadBadge: {
// // //         backgroundColor: "#10B981",
// // //         paddingHorizontal: 6,
// // //         paddingVertical: 3,
// // //         borderRadius: 12,
// // //         marginLeft: 6,
// // //     },
// // //     unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
// // //     deleteButton: {
// // //         backgroundColor: "#EF4444",
// // //         padding: 6,
// // //         borderRadius: 20,
// // //         marginLeft: 8,
// // //     },
// // //     emptyText: { textAlign: "center", color: "#A1A1AA", marginTop: 20, fontSize: 14 },
// // // });















// // import React, { useEffect, useState, useContext } from "react";
// // import {
// //     View,
// //     Text,
// //     TouchableOpacity,
// //     FlatList,
// //     StyleSheet,
// //     Animated,
// // } from "react-native";
// // import AsyncStorage from "@react-native-async-storage/async-storage";
// // import Icon from "react-native-vector-icons/Ionicons";
// // import { ChatContext } from "../component/contexapi";

// // export default function ChatList({ navigation }) {
// //     const [username, setUsername] = useState("");
// //     const [activeOptions, setActiveOptions] = useState(null); // Track which chat options are open

// //     const { visibleChats = [], onlineUsers = [], addToDeletedUsers } =
// //         useContext(ChatContext);

// //     useEffect(() => {
// //         const loadUsername = async () => {
// //             const savedName = await AsyncStorage.getItem("username");
// //             setUsername(savedName || "");
// //         };
// //         loadUsername();
// //     }, []);

// //     const openChat = (item) => {
// //         if (!item?.adduser) return;
// //         navigation.navigate("ChatRoom", { id: item.adduser });
// //     };

// //     const renderChatItem = ({ item }) => {
// //         const user = item.adduser || "Unknown";
// //         const firstLetter = user.charAt(0).toUpperCase();
// //         const isOnline = onlineUsers.includes(user);

// //         const toggleOptions = () => {
// //             setActiveOptions(activeOptions === user ? null : user);
// //         };

// //         const handleDelete = () => {
// //             addToDeletedUsers?.(user);
// //             setActiveOptions(null); // Close the menu after delete
// //         };

// //         return (
// //             <View style={styles.chatItem}>
// //                 <TouchableOpacity style={styles.chatLeft} onPress={() => openChat(item)}>
// //                     <View style={styles.avatar}>
// //                         <Text style={styles.avatarText}>{firstLetter}</Text>
// //                         <View
// //                             style={[
// //                                 styles.onlineDot,
// //                                 { backgroundColor: isOnline ? "#34D399" : "#6B7280" },
// //                             ]}
// //                         />
// //                     </View>
// //                     <View style={styles.chatText}>
// //                         <Text style={styles.username}>{user}</Text>
// //                         <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
// //                     </View>
// //                     {item.unreadCount > 0 && (
// //                         <View style={styles.unreadBadge}>
// //                             <Text style={styles.unreadText}>{item.unreadCount}</Text>
// //                         </View>
// //                     )}
// //                 </TouchableOpacity>

// //                 {/* 3-dot menu */}
// //                 <TouchableOpacity style={styles.optionsButton} onPress={toggleOptions}>
// //                     <Icon name="ellipsis-vertical" size={20} color="#fff" />
// //                 </TouchableOpacity>

// //                 {/* Inline delete button */}
// //                 {activeOptions === user && (
// //                     <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
// //                         <Icon name="trash" size={18} color="#fff" />
// //                         <Text style={{ color: "#fff", marginLeft: 5 }}>Delete</Text>
// //                     </TouchableOpacity>
// //                 )}
// //             </View>
// //         );
// //     };

// //     return (
// //         <View style={styles.container}>
// //             <FlatList
// //                 data={visibleChats}
// //                 keyExtractor={(item) => item.adduser || Math.random().toString()}
// //                 renderItem={renderChatItem}
// //                 contentContainerStyle={{ paddingVertical: 8 }}
// //                 ListEmptyComponent={
// //                     <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
// //                 }
// //             />
// //         </View>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#121212" },
// //     chatItem: {
// //         flexDirection: "row",
// //         alignItems: "center",
// //         backgroundColor: "#1F1F1F",
// //         padding: 12,
// //         borderRadius: 12,
// //         marginBottom: 10,
// //         shadowColor: "#000",
// //         shadowOpacity: 0.3,
// //         shadowOffset: { width: 0, height: 2 },
// //         shadowRadius: 4,
// //         elevation: 3,
// //         position: "relative",
// //     },
// //     chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
// //     avatar: {
// //         width: 52,
// //         height: 52,
// //         borderRadius: 26,
// //         backgroundColor: "#374151",
// //         justifyContent: "center",
// //         alignItems: "center",
// //         marginRight: 12,
// //         position: "relative",
// //     },
// //     avatarText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
// //     onlineDot: {
// //         width: 12,
// //         height: 12,
// //         borderRadius: 6,
// //         borderWidth: 2,
// //         borderColor: "#121212",
// //         position: "absolute",
// //         bottom: 0,
// //         right: 0,
// //     },
// //     optionsButton: {
// //         padding: 6,
// //         borderRadius: 20,
// //         marginLeft: 8,
// //         backgroundColor: "#1F1F1F",
// //         justifyContent: "center",
// //         alignItems: "center",
// //     },
// //     chatText: { flex: 1, minWidth: 0 },
// //     username: { fontSize: 16, fontWeight: "600", color: "#fff" },
// //     lastMessage: { fontSize: 13, color: "#A1A1AA", marginTop: 2 },
// //     unreadBadge: {
// //         backgroundColor: "#10B981",
// //         paddingHorizontal: 6,
// //         paddingVertical: 3,
// //         borderRadius: 12,
// //         marginLeft: 6,
// //     },
// //     unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
// //     deleteButton: {
// //         position: "absolute",
// //         right: 50,
// //         top: 12,
// //         flexDirection: "row",
// //         alignItems: "center",
// //         backgroundColor: "#EF4444",
// //         paddingHorizontal: 10,
// //         paddingVertical: 6,
// //         borderRadius: 12,
// //     },
// //     emptyText: { textAlign: "center", color: "#A1A1AA", marginTop: 20, fontSize: 14 },
// // });





















// import React, { useEffect, useState, useContext } from "react";
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     FlatList,
//     StyleSheet,
//     Modal,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import Icon from "react-native-vector-icons/Ionicons";
// import { ChatContext } from "../component/contexapi";

// export default function ChatList({ navigation }) {
//     const [username, setUsername] = useState("");
//     const [modalVisible, setModalVisible] = useState(false);
//     const [selectedUser, setSelectedUser] = useState(null);

//     const { visibleChats = [], onlineUsers = [], addToDeletedUsers } =
//         useContext(ChatContext);

//     useEffect(() => {
//         const loadUsername = async () => {
//             const savedName = await AsyncStorage.getItem("username");
//             setUsername(savedName || "");
//         };
//         loadUsername();
//     }, []);

//     const openChat = (item) => {
//         if (!item?.adduser) return;
//         navigation.navigate("ChatRoom", { id: item.adduser });
//     };

//     const confirmDelete = (user) => {
//         setSelectedUser(user);
//         setModalVisible(true);
//     };

//     const handleDelete = () => {
//         addToDeletedUsers?.(selectedUser);
//         setModalVisible(false);
//         setSelectedUser(null);
//     };

//     const renderChatItem = ({ item }) => {
//         const user = item.adduser || "Unknown";
//         const firstLetter = user.charAt(0).toUpperCase();
//         const isOnline = onlineUsers.includes(user);

//         return (
//             <View style={styles.chatItem}>
//                 <TouchableOpacity style={styles.chatLeft} onPress={() => openChat(item)}>
//                     <View style={styles.avatar}>
//                         <Text style={styles.avatarText}>{firstLetter}</Text>
//                         <View
//                             style={[
//                                 styles.onlineDot,
//                                 { backgroundColor: isOnline ? "#34D399" : "#6B7280" },
//                             ]}
//                         />
//                     </View>
//                     <View style={styles.chatText}>
//                         <Text style={styles.username}>{user}</Text>
//                         <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
//                     </View>
//                     {item.unreadCount > 0 && (
//                         <View style={styles.unreadBadge}>
//                             <Text style={styles.unreadText}>{item.unreadCount}</Text>
//                         </View>
//                     )}
//                 </TouchableOpacity>

//                 {/* 3-dot menu */}
//                 <TouchableOpacity
//                     style={styles.optionsButton}
//                     onPress={() => confirmDelete(user)}
//                 >
//                     <Icon name="ellipsis-vertical" size={20} color="#fff" />
//                 </TouchableOpacity>
//             </View>
//         );
//     };

//     return (
//         <View style={styles.container}>
//             <FlatList
//                 data={visibleChats}
//                 keyExtractor={(item) => item.adduser || Math.random().toString()}
//                 renderItem={renderChatItem}
//                 contentContainerStyle={{ paddingVertical: 8 }}
//                 ListEmptyComponent={
//                     <Text style={styles.emptyText}>No chats yet. Start chatting!</Text>
//                 }
//             />

//             {/* Delete Confirmation Modal */}
//             <Modal
//                 transparent
//                 animationType="fade"
//                 visible={modalVisible}
//                 onRequestClose={() => setModalVisible(false)}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalContent}>
//                         <Text style={styles.modalTitle}>Delete Chat</Text>
//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to delete chat with {selectedUser}?
//                         </Text>
//                         <View style={styles.modalButtons}>
//                             <TouchableOpacity
//                                 style={[styles.modalButton, styles.cancelButton]}
//                                 onPress={() => setModalVisible(false)}
//                             >
//                                 <Text style={styles.modalButtonText}>Cancel</Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity
//                                 style={[styles.modalButton, styles.deleteButtonModal]}
//                                 onPress={handleDelete}
//                             >
//                                 <Text style={styles.modalButtonText}>Delete</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#121212" },
//     chatItem: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#1F1F1F",
//         padding: 12,
//         borderRadius: 12,
//         marginBottom: 10,
//         shadowColor: "#000",
//         shadowOpacity: 0.3,
//         shadowOffset: { width: 0, height: 2 },
//         shadowRadius: 4,
//         elevation: 3,
//         position: "relative",
//     },
//     chatLeft: { flex: 1, flexDirection: "row", alignItems: "center" },
//     avatar: {
//         width: 52,
//         height: 52,
//         borderRadius: 26,
//         backgroundColor: "#374151",
//         justifyContent: "center",
//         alignItems: "center",
//         marginRight: 12,
//         position: "relative",
//     },
//     avatarText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
//     onlineDot: {
//         width: 12,
//         height: 12,
//         borderRadius: 6,
//         borderWidth: 2,
//         borderColor: "#121212",
//         position: "absolute",
//         bottom: 0,
//         right: 0,
//     },
//     optionsButton: {
//         padding: 6,
//         borderRadius: 20,
//         marginLeft: 8,
//         backgroundColor: "#1F1F1F",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     chatText: { flex: 1, minWidth: 0 },
//     username: { fontSize: 16, fontWeight: "600", color: "#fff" },
//     lastMessage: { fontSize: 13, color: "#A1A1AA", marginTop: 2 },
//     unreadBadge: {
//         backgroundColor: "#10B981",
//         paddingHorizontal: 6,
//         paddingVertical: 3,
//         borderRadius: 12,
//         marginLeft: 6,
//     },
//     unreadText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
//     deleteButton: {
//         backgroundColor: "#EF4444",
//         padding: 6,
//         borderRadius: 20,
//         marginLeft: 8,
//     },
//     emptyText: { textAlign: "center", color: "#A1A1AA", marginTop: 20, fontSize: 14 },

//     // Modal styles
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.6)",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     modalContent: {
//         width: "80%",
//         backgroundColor: "#1F1F1F",
//         padding: 20,
//         borderRadius: 12,
//         alignItems: "center",
//     },
//     modalTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 10 },
//     modalMessage: { fontSize: 14, color: "#A1A1AA", textAlign: "center", marginBottom: 20 },
//     modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
//     modalButton: {
//         flex: 1,
//         paddingVertical: 10,
//         borderRadius: 8,
//         marginHorizontal: 5,
//         alignItems: "center",
//     },
//     cancelButton: { backgroundColor: "#6B7280" },
//     deleteButtonModal: { backgroundColor: "#EF4444" },
//     modalButtonText: { color: "#fff", fontWeight: "600" },
// });





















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

    const { visibleChats = [], onlineUsers = [], addToDeletedUsers } =
        useContext(ChatContext);

    useEffect(() => {
        const loadUsername = async () => {
            const savedName = await AsyncStorage.getItem("username");
            setUsername(savedName || "");
        };
        loadUsername();
    }, []);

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
        const user = item.adduser || "Unknown";
        const firstLetter = user.charAt(0).toUpperCase();
        const isOnline = onlineUsers.includes(user);

        return (
            <View style={styles.chatItem}>
                <TouchableOpacity style={styles.chatLeft} onPress={() => openChat(item)}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{firstLetter}</Text>
                        <View
                            style={[
                                styles.onlineDot,
                                { backgroundColor: isOnline ? "#34D399" : "#6B7280" },
                            ]}
                        />
                    </View>
                    <View style={styles.chatText}>
                        <Text style={styles.username}>{user}</Text>
                        <Text style={styles.lastMessage}>{item.lastMessage || "Say hi!"}</Text>
                    </View>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>

                {/* 3-dot menu */}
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
                onPress={() => navigation.navigate("Payment")}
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
    container: { flex: 1, paddingHorizontal: 12, backgroundColor: "#121212" },
    chatItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F1F1F",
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
});
