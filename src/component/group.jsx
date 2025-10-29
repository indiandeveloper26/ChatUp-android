import React, { useEffect, useState, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

import api from "./basaxiosapi";
import { ChatContext } from "./contexapi";


export default function GroupsScreen({ navigation }) {
    const [groups, setGroups] = useState([]);
    const { myUsername } = useContext(ChatContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const res = await api.post("/crategroup/usergrouplist", { username: myUsername });
                setGroups(res.data.userWithGroups.grouparr || []);
            } catch (err) {
                console.error("Error fetching groups:", err);
            } finally {
                setLoading(false);
            }
        };

        if (myUsername) fetchGroups();
    }, [myUsername]);

    const openGroup = (group) => {

        console.log(group.name)
        navigation.navigate("GroupChatRoom", { groupId: group.name });
    };

    const renderGroupItem = ({ item }) => (
        <TouchableOpacity style={styles.groupItem} onPress={() => openGroup(item)}>
            <View style={styles.groupLeft}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
                </View>
                <View>
                    <Text style={styles.groupName}>{item.name}</Text>
                    <Text style={styles.membersText}>
                        {item.usersgroup?.length || 0} members
                    </Text>
                </View>
            </View>
            <Icon name="chevron-forward" size={24} color="#9CA3AF" />
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#10B981" />
                <Text style={styles.loadingText}>Loading groups...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Your Groups</Text>
            <TouchableOpacity
                style={styles.allChatsButton}
                onPress={() => navigation.navigate("MainTabs")}
            >
                <Text style={styles.allChatsText}>All Chat List</Text>
            </TouchableOpacity>

            <FlatList
                data={groups}
                keyExtractor={(item) => item._id}
                renderItem={renderGroupItem}
                contentContainerStyle={{ paddingVertical: 8 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#F9FAFB", paddingHorizontal: 12 },
    header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginVertical: 16, color: "#111827" },
    allChatsButton: { marginBottom: 12, alignSelf: "center" },
    allChatsText: { color: "#10B981", fontWeight: "600" },
    groupItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 1,
    },
    groupLeft: { flexDirection: "row", alignItems: "center" },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#10B981",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    avatarText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    groupName: { fontSize: 16, fontWeight: "600", color: "#111827" },
    membersText: { fontSize: 12, color: "#6B7280" },
    loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
    loadingText: { marginTop: 8, color: "#6B7280" },
});
