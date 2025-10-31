import React, { useEffect, useRef, useState } from "react";
import { View, Text, Image, StyleSheet, Animated, Dimensions } from "react-native";

let triggerNotification; // Global trigger ref
const SCREEN_WIDTH = Dimensions.get("window").width;

export default function Notification() {
    const [data, setData] = useState(null);
    const slideAnim = useRef(new Animated.Value(-150)).current; // Start hidden (above top)
    const hideTimer = useRef(null);

    useEffect(() => {
        triggerNotification = (msgData) => {
            if (hideTimer.current) clearTimeout(hideTimer.current);

            setData({
                name: msgData?.name || "Unknown User",
                message: msgData?.message || "New message received 💬",
                avatar: msgData?.avatar || "https://i.pravatar.cc/150?img=1",
            });

            // 👇 Slide down from top
            Animated.timing(slideAnim, {
                toValue: 40, // visible position
                duration: 300,
                useNativeDriver: true,
            }).start();

            // 👇 Auto hide after 3 seconds
            hideTimer.current = setTimeout(() => {
                Animated.timing(slideAnim, {
                    toValue: -150, // back up
                    duration: 300,
                    useNativeDriver: true,
                }).start(() => setTimeout(() => setData(null), 50));
            }, 3000);
        };

        return () => {
            if (hideTimer.current) clearTimeout(hideTimer.current);
        };
    }, []);

    if (!data) return null;

    return (
        <Animated.View
            style={[
                styles.container,
                { transform: [{ translateY: slideAnim }] },
            ]}
        >
            <Image source={{ uri: data.avatar }} style={styles.avatar} />
            <View style={styles.textContainer}>
                <Text style={styles.name}>{data.name}</Text>
                <Text numberOfLines={2} style={styles.message}>
                    {data.message}
                </Text>
            </View>
        </Animated.View>
    );
}

// 👇 Call this from socket.io or anywhere else
export const showNotification = (data) => {
    if (triggerNotification) triggerNotification(data);
};

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        top: 0,
        alignSelf: "center",
        flexDirection: "row",
        width: SCREEN_WIDTH * 0.9,
        backgroundColor: "#fff",
        borderLeftWidth: 5,
        borderLeftColor: "#2563EB",
        borderRadius: 14,
        padding: 14,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 8,
        zIndex: 9999,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
        backgroundColor: "#ddd",
    },
    textContainer: {
        flex: 1,
        justifyContent: "center",
    },
    name: {
        fontWeight: "700",
        fontSize: 15,
        color: "#111",
        marginBottom: 2,
    },
    message: {
        fontSize: 14,
        color: "#444",
    },
});







// import React, { useEffect, useRef, useState } from "react";
// import { View, Text, Image, StyleSheet, Animated, Dimensions, TouchableOpacity, Alert } from "react-native";
// import { navigationRef } from "./rootnavigton";

// let triggerNotification;

// const SCREEN_WIDTH = Dimensions.get("window").width;

// export default function Notification({ navigation }) {
//     const [data, setData] = useState(null);
//     const slideAnim = useRef(new Animated.Value(-150)).current;
//     const hideTimer = useRef(null);

//     useEffect(() => {
//         // set global nav

//         triggerNotification = (msgData) => {
//             if (hideTimer.current) clearTimeout(hideTimer.current);

//             setData({
//                 name: msgData?.name || "Unknown User",
//                 message: msgData?.message || "New message received 💬",
//                 avatar: msgData?.avatar || "https://i.pravatar.cc/150?img=1",
//                 fromUser: msgData?.fromUser, // save who sent
//             });

//             Animated.timing(slideAnim, {
//                 toValue: 40,
//                 duration: 300,
//                 useNativeDriver: true,
//             }).start();

//             hideTimer.current = setTimeout(() => {
//                 Animated.timing(slideAnim, {
//                     toValue: -150,
//                     duration: 300,
//                     useNativeDriver: true,
//                 }).start(() => setTimeout(() => setData(null), 50));
//             }, 3000);
//         };

//         return () => {
//             if (hideTimer.current) clearTimeout(hideTimer.current);
//         };
//     }, []);

//     if (!data) return null;



//     const handlePress = () => {
//         // Navigate to ChatRoom
//         Alert.alert("hii click")
//         console.log('hiiigo now')
//         if (navigationRef.current?.isReady()) {
//             console.log('hiiigo now444444444')

//             // navigationRef.current.navigate("ChatRoom", { id: data.fromUser, name: data.name });
//         }

//         // Hide notification immediately
//         Animated.timing(slideAnim, {
//             toValue: -150,
//             duration: 800,
//             useNativeDriver: true,
//         }).start(() => setTimeout(() => setData(null), 50));
//     };


//     return (
//         <Animated.View
//             style={[styles.container, { transform: [{ translateY: slideAnim }] }]}
//         >
//             <TouchableOpacity style={{ flexDirection: "row", flex: 1 }} onPress={handlePress}>
//                 <Image source={{ uri: data.avatar }} style={styles.avatar} />
//                 <View style={styles.textContainer}>
//                     <Text style={styles.name}>{data.name}</Text>
//                     <Text numberOfLines={2} style={styles.message}>{data.message}</Text>
//                 </View>
//             </TouchableOpacity>
//         </Animated.View>
//     );
// }

// // Call this from socket.io or anywhere else
// export const showNotification = (data) => {
//     if (triggerNotification) triggerNotification(data);
// };










// const styles = StyleSheet.create({
//     container: {
//         position: "absolute",
//         top: 0,
//         alignSelf: "center",
//         flexDirection: "row",
//         width: SCREEN_WIDTH * 0.9,
//         backgroundColor: "#fff",
//         borderLeftWidth: 5,
//         borderLeftColor: "#2563EB",
//         borderRadius: 14,
//         padding: 14,
//         shadowColor: "#000",
//         shadowOpacity: 0.25,
//         shadowOffset: { width: 0, height: 3 },
//         shadowRadius: 6,
//         elevation: 8,
//         zIndex: 9999,
//     },
//     avatar: {
//         width: 48,
//         height: 48,
//         borderRadius: 24,
//         marginRight: 12,
//         backgroundColor: "#ddd",
//     },
//     textContainer: {
//         flex: 1,
//         justifyContent: "center",
//     },
//     name: {
//         fontWeight: "700",
//         fontSize: 15,
//         color: "#111",
//         marginBottom: 2,
//     },
//     message: {
//         fontSize: 14,
//         color: "#444",
//     },
// });













