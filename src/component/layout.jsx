// // // import React, { useContext, useState, useRef } from "react";
// // // import {
// // //     View,
// // //     Text,
// // //     TouchableOpacity,
// // //     Modal,
// // //     TextInput,
// // //     FlatList,
// // //     StyleSheet,
// // //     useColorScheme,
// // //     KeyboardAvoidingView,
// // //     Platform,
// // // } from "react-native";
// // // import Ionicons from "react-native-vector-icons/Ionicons";
// // // import { useNavigation } from "@react-navigation/native";
// // // import { ChatContext } from "./contexapi";
// // // import api from "./basaxiosapi";

// // // export default function WhatsAppLayout() {
// // //     const [menuOpen, setMenuOpen] = useState(false);
// // //     const [searchOpen, setSearchOpen] = useState(false);
// // //     const [searchQuery, setSearchQuery] = useState("");
// // //     const [users, setUsers] = useState([]);
// // //     const navigation = useNavigation();
// // //     const scheme = useColorScheme();
// // //     const isDark = scheme === "dark";
// // //     const inputRef = useRef(null);
// // //     const { setlogin } = useContext(ChatContext);

// // //     const logout = async () => {
// // //         await AsyncStorage.clear();
// // //         setlogin(false);
// // //     };

// // //     const searchUsers = async (query) => {
// // //         setSearchQuery(query);
// // //         if (!query) {
// // //             setUsers([]);
// // //             return;
// // //         }
// // //         try {
// // //             const response = await api.get(`/search?query=${query}`);
// // //             console.log("API Response:", response.data); // Check this
// // //             const result = response.data?.users || response.data?.results || [];
// // //             setUsers(result);
// // //         } catch (error) {
// // //             console.log("Search error:", error);
// // //             setUsers([]);
// // //         }
// // //     };

// // //     const handleUserClick = (userId) => {
// // //         navigation.navigate("ChatRoom", { id: userId });
// // //         setSearchOpen(false);
// // //         setSearchQuery("");
// // //         setUsers([]);
// // //     };

// // //     return (
// // //         <View style={[styles.container, { backgroundColor: isDark ? "#0F172A" : "#075E54" }]}>
// // //             <Text style={[styles.title, { color: "#fff" }]}>ChatApp</Text>

// // //             <View style={styles.iconsContainer}>
// // //                 <TouchableOpacity
// // //                     onPress={() => {
// // //                         setSearchOpen(true);
// // //                         setTimeout(() => inputRef.current?.focus(), 100);
// // //                     }}
// // //                 >
// // //                     <Ionicons name="search-outline" size={26} color="#fff" />
// // //                 </TouchableOpacity>

// // //                 <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
// // //                     <Ionicons name="ellipsis-vertical" size={26} color="#fff" />
// // //                 </TouchableOpacity>
// // //             </View>

// // //             {/* Dropdown Menu */}
// // //             <Modal visible={menuOpen} transparent animationType="fade">
// // //                 <TouchableOpacity style={styles.modalOverlay} onPress={() => setMenuOpen(false)}>
// // //                     <View style={[styles.menu, { backgroundColor: isDark ? "#1E293B" : "#fff" }]}>
// // //                         {["New group", "New broadcast", "Linked devices", "Settings"].map((item, idx) => (
// // //                             <TouchableOpacity key={idx} style={styles.menuItem}>
// // //                                 <Text style={{ color: isDark ? "#E2E8F0" : "#111827" }}>{item}</Text>
// // //                             </TouchableOpacity>
// // //                         ))}
// // //                         <TouchableOpacity style={styles.menuItem} onPress={logout}>
// // //                             <Text style={{ color: "#EF4444", fontWeight: "700" }}>Logout</Text>
// // //                         </TouchableOpacity>
// // //                     </View>
// // //                 </TouchableOpacity>
// // //             </Modal>

// // //             {/* Search Modal */}
// // //             <Modal visible={searchOpen} animationType="slide">
// // //                 <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null} style={{ flex: 1, backgroundColor: isDark ? "#0F172A" : "#fff" }}>
// // //                     <View style={[styles.searchHeader, { backgroundColor: isDark ? "#0F172A" : "#075E54" }]}>
// // //                         <TouchableOpacity onPress={() => setSearchOpen(false)}>
// // //                             <Ionicons name="arrow-back-outline" size={28} color="#fff" />
// // //                         </TouchableOpacity>
// // //                         <TextInput
// // //                             ref={inputRef}
// // //                             value={searchQuery}
// // //                             onChangeText={searchUsers}
// // //                             placeholder="Search users..."
// // //                             placeholderTextColor="#9CA3AF"
// // //                             style={[styles.searchInput, { backgroundColor: isDark ? "#1E293B" : "#F3F4F6", color: isDark ? "#F9FAFB" : "#111827" }]}
// // //                         />
// // //                     </View>

// // //                     <FlatList
// // //                         data={users}
// // //                         keyExtractor={(item) => item.id.toString()}
// // //                         renderItem={({ item }) => (
// // //                             <TouchableOpacity style={[styles.userItem, { borderBottomColor: isDark ? "#334155" : "#ccc" }]} onPress={() => handleUserClick(item.id)}>
// // //                                 <Text style={{ color: isDark ? "#F9FAFB" : "#111827" }}>{item.name || item.username}</Text>
// // //                             </TouchableOpacity>
// // //                         )}
// // //                     />
// // //                 </KeyboardAvoidingView>
// // //             </Modal>
// // //         </View>
// // //     );
// // // }

// // // const styles = StyleSheet.create({
// // //     container: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingTop: 50 },
// // //     title: { fontSize: 22, fontWeight: "700" },
// // //     iconsContainer: { flexDirection: "row", alignItems: "center", gap: 15 },
// // //     modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.2)", justifyContent: "flex-start", alignItems: "flex-end" },
// // //     menu: { width: 220, borderRadius: 12, marginTop: 60, marginRight: 12, paddingVertical: 10 },
// // //     menuItem: { paddingVertical: 14, paddingHorizontal: 18 },
// // //     searchHeader: { flexDirection: "row", alignItems: "center", padding: 15 },
// // //     searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, marginLeft: 10 },
// // //     userItem: { padding: 15, borderBottomWidth: 1 },
// // // });














// // import React, { useContext, useState, useRef } from "react";
// // import {
// //     View,
// //     Text,
// //     TouchableOpacity,
// //     Modal,
// //     TextInput,
// //     FlatList,
// //     StyleSheet,
// //     useColorScheme,
// //     KeyboardAvoidingView,
// //     Platform,
// //     ActivityIndicator,
// // } from "react-native";
// // import Ionicons from "react-native-vector-icons/Ionicons";
// // import { useNavigation } from "@react-navigation/native";
// // import AsyncStorage from "@react-native-async-storage/async-storage";
// // import { ChatContext } from "./contexapi";
// // import api from "./basaxiosapi";

// // export default function WhatsAppLayout() {
// //     const [menuOpen, setMenuOpen] = useState(false);
// //     const [searchOpen, setSearchOpen] = useState(false);
// //     const [searchQuery, setSearchQuery] = useState("");
// //     const [users, setUsers] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     const navigation = useNavigation();
// //     const scheme = useColorScheme();
// //     const isDark = scheme === "dark";
// //     const inputRef = useRef(null);
// //     const debounceTimeout = useRef(null);
// //     const { setlogin } = useContext(ChatContext);

// //     const logout = async () => {
// //         await AsyncStorage.clear();
// //         setlogin(false);
// //     };
// //     // Replace your searchUsers function with this
// //     const searchUsers = async (query) => {
// //         setSearchQuery(query);

// //         if (!query.trim()) {
// //             setUsers([]);
// //             setLoading(false);
// //             return;
// //         }

// //         setLoading(true);

// //         try {
// //             // POST request with username in body
// //             const response = await api.post('/search', { username: query });
// //             // Make sure the response structure matches what your API returns
// //             const result = response ? response.data : [];
// //             setUsers(result);
// //             console.log('sata', result)
// //         } catch (error) {
// //             console.log('Search error:', error);
// //             setUsers([]);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };


// //     const handleSearchInput = (text) => {
// //         setSearchQuery(text);
// //         if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
// //         debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
// //     };

// //     const handleUserClick = (userId) => {
// //         navigation.navigate("ChatRoom", { id: userId });
// //         setSearchOpen(false);
// //         setSearchQuery("");
// //         setUsers([]);
// //     };

// //     const closeSearchModal = () => {
// //         setSearchOpen(false);
// //         setSearchQuery("");
// //         setUsers([]);
// //         if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
// //     };

// //     return (
// //         <View style={[styles.container, { backgroundColor: isDark ? "#0F172A" : "#075E54" }]}>
// //             <Text style={[styles.title, { color: "#fff" }]}>ChatApp</Text>

// //             <View style={styles.iconsContainer}>
// //                 <TouchableOpacity onPress={() => setSearchOpen(true)}>
// //                     <Ionicons name="search-outline" size={26} color="#fff" />
// //                 </TouchableOpacity>

// //                 <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
// //                     <Ionicons name="ellipsis-vertical" size={26} color="#fff" />
// //                 </TouchableOpacity>
// //             </View>

// //             {/* Dropdown Menu */}
// //             <Modal visible={menuOpen} transparent animationType="fade">
// //                 <TouchableOpacity
// //                     style={styles.modalOverlay}
// //                     onPress={() => setMenuOpen(false)}
// //                 >
// //                     <View style={[styles.menu, { backgroundColor: isDark ? "#1E293B" : "#fff" }]}>
// //                         {["New group", "New broadcast", "Linked devices", "Settings"].map((item, idx) => (
// //                             <TouchableOpacity key={idx} style={styles.menuItem}>
// //                                 <Text style={{ color: isDark ? "#E2E8F0" : "#111827" }}>{item}</Text>
// //                             </TouchableOpacity>
// //                         ))}
// //                         <TouchableOpacity style={styles.menuItem} onPress={logout}>
// //                             <Text style={{ color: "#EF4444", fontWeight: "700" }}>Logout</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 </TouchableOpacity>
// //             </Modal>

// //             {/* Search Modal */}
// //             <Modal
// //                 visible={searchOpen}
// //                 animationType="slide"
// //                 onShow={() => inputRef.current?.focus()}
// //             >
// //                 <KeyboardAvoidingView
// //                     behavior={Platform.OS === "ios" ? "padding" : null}
// //                     style={{ flex: 1, backgroundColor: isDark ? "#0F172A" : "#fff" }}
// //                 >
// //                     <View style={[styles.searchHeader, { backgroundColor: isDark ? "#0F172A" : "#075E54" }]}>
// //                         <TouchableOpacity onPress={closeSearchModal}>
// //                             <Ionicons name="arrow-back-outline" size={28} color="#fff" />
// //                         </TouchableOpacity>
// //                         <TextInput
// //                             ref={inputRef}
// //                             value={searchQuery}
// //                             onChangeText={handleSearchInput}
// //                             placeholder="Search users..."
// //                             placeholderTextColor="#9CA3AF"
// //                             style={[styles.searchInput, { backgroundColor: isDark ? "#1E293B" : "#F3F4F6", color: isDark ? "#F9FAFB" : "#111827" }]}
// //                         />
// //                     </View>

// //                     {loading ? (
// //                         <ActivityIndicator size="large" color={isDark ? "#fff" : "#075E54"} style={{ marginTop: 20 }} />
// //                     ) : (
// //                         <FlatList
// //                             data={users}
// //                             keyExtractor={(item) => item.id.toString()}
// //                             renderItem={({ item }) => (
// //                                 <TouchableOpacity
// //                                     style={[styles.userItem, { borderBottomColor: isDark ? "#334155" : "#ccc" }]}
// //                                     onPress={() => handleUserClick(item.id)}
// //                                 >
// //                                     <Text style={{ color: "red" }}>{item.username || item.username}{JSON.stringify(users)}</Text>
// //                                 </TouchableOpacity>
// //                             )}
// //                         />
// //                     )}
// //                 </KeyboardAvoidingView>
// //             </Modal>
// //         </View>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     container: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingTop: 50 },
// //     title: { fontSize: 22, fontWeight: "700" },
// //     iconsContainer: { flexDirection: "row", alignItems: "center", gap: 15 },
// //     modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.2)", justifyContent: "flex-start", alignItems: "flex-end" },
// //     menu: { width: 220, borderRadius: 12, marginTop: 60, marginRight: 12, paddingVertical: 10 },
// //     menuItem: { paddingVertical: 14, paddingHorizontal: 18 },
// //     searchHeader: { flexDirection: "row", alignItems: "center", padding: 15 },
// //     searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, marginLeft: 10 },
// //     userItem: { padding: 15, borderBottomWidth: 1 },
// // });
















// import React, { useContext, useState, useRef } from "react";
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     Modal,
//     TextInput,
//     FlatList,
//     StyleSheet,
//     useColorScheme,
//     KeyboardAvoidingView,
//     Platform,
//     ActivityIndicator,
// } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { ChatContext } from "./contexapi";
// import api from "./basaxiosapi";

// export default function WhatsAppLayout() {
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [searchOpen, setSearchOpen] = useState(false);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const navigation = useNavigation();
//     const scheme = useColorScheme();
//     const isDark = scheme === "dark";
//     const inputRef = useRef(null);
//     const debounceTimeout = useRef(null);
//     const { setlogin } = useContext(ChatContext);

//     const logout = async () => {
//         await AsyncStorage.clear();
//         setlogin(false);
//     };

//     const searchUsers = async (query) => {
//         setSearchQuery(query);

//         if (!query.trim()) {
//             setUsers([]);
//             setLoading(false);
//             return;
//         }

//         setLoading(true);

//         try {
//             const response = await api.post("/search", { username: query });
//             const result = response?.data || [];
//             setUsers(result);
//             console.log("Search result:", result);
//         } catch (error) {
//             console.log("Search error:", error);
//             setUsers([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     console.log('dtaUSER', users)

//     const handleSearchInput = (text) => {
//         setSearchQuery(text);
//         if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
//         debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
//     };

//     const handleUserClick = (userId) => {
//         navigation.navigate("ChatRoom", { id: userId });
//         closeSearchModal();
//     };

//     const closeSearchModal = () => {
//         setSearchOpen(false);
//         setSearchQuery("");
//         setUsers([]);
//         if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
//     };

//     return (
//         <View
//             style={[
//                 styles.container,
//                 { backgroundColor: isDark ? "#0F172A" : "#075E54" },
//             ]}
//         >
//             <Text style={[styles.title, { color: "#fff" }]}>ChatApp</Text>

//             <View style={styles.iconsContainer}>
//                 <TouchableOpacity onPress={() => setSearchOpen(true)}>
//                     <Ionicons name="search-outline" size={26} color="#fff" />
//                 </TouchableOpacity>

//                 <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
//                     <Ionicons name="ellipsis-vertical" size={26} color="#fff" />
//                 </TouchableOpacity>
//             </View>

//             {/* Dropdown Menu */}
//             <Modal visible={menuOpen} transparent animationType="fade">
//                 <TouchableOpacity
//                     style={styles.modalOverlay}
//                     onPress={() => setMenuOpen(false)}
//                 >
//                     <View
//                         style={[styles.menu, { backgroundColor: isDark ? "#1E293B" : "#fff" }]}
//                     >
//                         {["New group", "New broadcast", "Linked devices", "Settings"].map(
//                             (item, idx) => (
//                                 <TouchableOpacity key={idx} style={styles.menuItem}>
//                                     <Text style={{ color: isDark ? "#E2E8F0" : "#111827" }}>
//                                         {item}
//                                     </Text>
//                                 </TouchableOpacity>
//                             )
//                         )}
//                         <TouchableOpacity style={styles.menuItem} onPress={logout}>
//                             <Text style={{ color: "#EF4444", fontWeight: "700" }}>Logout</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </TouchableOpacity>
//             </Modal>

//             {/* Search Modal */}
//             <Modal visible={searchOpen} animationType="slide" onShow={() => inputRef.current?.focus()}>
//                 <KeyboardAvoidingView
//                     behavior={Platform.OS === "ios" ? "padding" : null}
//                     style={{ flex: 1, backgroundColor: isDark ? "#0F172A" : "#fff" }}
//                 >
//                     <View
//                         style={[
//                             styles.searchHeader,
//                             { backgroundColor: isDark ? "#0F172A" : "#075E54" },
//                         ]}
//                     >
//                         <TouchableOpacity onPress={closeSearchModal}>
//                             <Ionicons name="arrow-back-outline" size={28} color="#fff" />
//                         </TouchableOpacity>
//                         <TextInput
//                             ref={inputRef}
//                             value={searchQuery}
//                             onChangeText={handleSearchInput}
//                             placeholder="Search users..."
//                             placeholderTextColor="#9CA3AF"
//                             style={[
//                                 styles.searchInput,
//                                 {
//                                     backgroundColor: isDark ? "#1E293B" : "#F3F4F6",
//                                     color: isDark ? "#F9FAFB" : "#111827",
//                                 },
//                             ]}
//                         />
//                     </View>

//                     {loading ? (
//                         <ActivityIndicator
//                             size="large"
//                             color={isDark ? "#fff" : "#075E54"}
//                             style={{ marginTop: 20 }}
//                         />
//                     ) : users.length > 0 ? (
//                         <FlatList
//                             data={users}
//                             keyExtractor={(item, index) => item.id?.toString() || item.username + index}
//                             renderItem={({ item }) => (
//                                 <TouchableOpacity
//                                     style={[
//                                         styles.userItem,
//                                         { borderBottomColor: isDark ? "#334155" : "#ccc" },
//                                     ]}
//                                     onPress={() => handleUserClick(item.id || item.username)}
//                                 >
//                                     <Text style={{ color: "red" }}>hahah
//                                         {JSON.stringify(item)}
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                             keyboardShouldPersistTaps="handled"
//                         />
//                     ) : searchQuery.trim().length > 0 ? (
//                         <Text
//                             style={{
//                                 textAlign: "center",
//                                 marginTop: 20,
//                                 color: isDark ? "#F9FAFB" : "#111827",
//                             }}
//                         >
//                             No users found.{JSON.stringify(users.username)}
//                         </Text>
//                     ) : null}
//                 </KeyboardAvoidingView>
//             </Modal>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: 20,
//         paddingTop: 50,
//     },
//     title: { fontSize: 22, fontWeight: "700" },
//     iconsContainer: { flexDirection: "row", alignItems: "center", gap: 15 },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.2)",
//         justifyContent: "flex-start",
//         alignItems: "flex-end",
//     },
//     menu: { width: 220, borderRadius: 12, marginTop: 60, marginRight: 12, paddingVertical: 10 },
//     menuItem: { paddingVertical: 14, paddingHorizontal: 18 },
//     searchHeader: { flexDirection: "row", alignItems: "center", padding: 15 },
//     searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, marginLeft: 10 },
//     userItem: { padding: 15, borderBottomWidth: 1 },
// });





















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
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatContext } from "./contexapi";
import api from "./basaxiosapi";

export default function WhatsAppLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const navigation = useNavigation();
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const inputRef = useRef(null);
    const debounceTimeout = useRef(null);

    const { setlogin } = useContext(ChatContext);

    const logout = async () => {
        await AsyncStorage.clear();
        setlogin(false);
    };

    // Search users API
    const searchUsers = async (query) => {
        setSearchQuery(query);

        if (!query.trim()) {
            setUsers([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/search", { username: query });
            const result = response?.data || []; // Make sure this is the array from API
            setUsers(result);
            console.log("Search result:", result);
        } catch (error) {
            console.log("Search error:", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchInput = (text) => {
        setSearchQuery(text);
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => searchUsers(text), 400);
    };

    const handleUserClick = (userId) => {
        navigation.navigate("ChatRoom", { id: userId });
        closeSearchModal();
    };

    const closeSearchModal = () => {
        setSearchOpen(false);
        setSearchQuery("");
        setUsers([]);
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? "#0F172A" : "#075E54" },
            ]}
        >
            <Text style={[styles.title, { color: "#fff" }]}>ChatApp</Text>

            <View style={styles.iconsContainer}>
                <TouchableOpacity onPress={() => setSearchOpen(true)}>
                    <Ionicons name="search-outline" size={26} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
                    <Ionicons name="ellipsis-vertical" size={26} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* Dropdown Menu */}
            <Modal visible={menuOpen} transparent animationType="fade">
                <TouchableOpacity
                    style={styles.modalOverlay}
                    onPress={() => setMenuOpen(false)}
                >
                    <View
                        style={[styles.menu, { backgroundColor: isDark ? "#1E293B" : "#fff" }]}
                    >
                        {["New group", "New broadcast", "Linked devices", "Settings"].map(
                            (item, idx) => (
                                <TouchableOpacity key={idx} style={styles.menuItem}>
                                    <Text style={{ color: isDark ? "#E2E8F0" : "#111827" }}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )
                        )}
                        <TouchableOpacity style={styles.menuItem} onPress={logout}>
                            <Text style={{ color: "#EF4444", fontWeight: "700" }}>Logout</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Search Modal */}
            <Modal
                visible={searchOpen}
                animationType="slide"
                onShow={() => inputRef.current?.focus()}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : null}
                    style={{ flex: 1, backgroundColor: isDark ? "#0F172A" : "#fff" }}
                >
                    <View
                        style={[
                            styles.searchHeader,
                            { backgroundColor: isDark ? "#0F172A" : "#075E54" },
                        ]}
                    >
                        <TouchableOpacity onPress={closeSearchModal}>
                            <Ionicons name="arrow-back-outline" size={28} color="#fff" />
                        </TouchableOpacity>
                        <TextInput
                            ref={inputRef}
                            value={searchQuery}
                            onChangeText={handleSearchInput}
                            placeholder="Search users..."
                            placeholderTextColor="#9CA3AF"
                            style={[
                                styles.searchInput,
                                {
                                    backgroundColor: isDark ? "#1E293B" : "#F3F4F6",
                                    color: isDark ? "#F9FAFB" : "#111827",
                                },
                            ]}
                        />
                    </View>

                    {loading ? (
                        <ActivityIndicator
                            size="large"
                            color={isDark ? "#fff" : "#075E54"}
                            style={{ marginTop: 20 }}
                        />
                    ) : users.length > 0 ? (
                        <FlatList
                            data={users}
                            keyExtractor={(item) => item._id || item.username}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.userItem,
                                        { borderBottomColor: isDark ? "#334155" : "#ccc" },
                                    ]}
                                    onPress={() => handleUserClick(item._id || item.username)}
                                >
                                    <Text style={{ color: isDark ? "#F9FAFB" : "#111827" }}>
                                        {item.username || item.name}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            keyboardShouldPersistTaps="handled"
                        />
                    ) : searchQuery.trim().length > 0 ? (
                        <Text
                            style={{
                                textAlign: "center",
                                marginTop: 20,
                                color: isDark ? "#F9FAFB" : "#111827",
                            }}
                        >
                            No users found
                        </Text>
                    ) : null}
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        paddingTop: 50,
    },
    title: { fontSize: 22, fontWeight: "700" },
    iconsContainer: { flexDirection: "row", alignItems: "center", gap: 15 },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.2)",
        justifyContent: "flex-start",
        alignItems: "flex-end",
    },
    menu: { width: 220, borderRadius: 12, marginTop: 60, marginRight: 12, paddingVertical: 10 },
    menuItem: { paddingVertical: 14, paddingHorizontal: 18 },
    searchHeader: { flexDirection: "row", alignItems: "center", padding: 15 },
    searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, marginLeft: 10 },
    userItem: { padding: 15, borderBottomWidth: 1 },
});
