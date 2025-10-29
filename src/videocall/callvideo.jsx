// import React, { useContext, useEffect, useRef, useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Modal, Platform } from "react-native";
// import Sound from "react-native-sound";
// import { ChatContext } from "../component/contexapi";


// export default function IncomingCall({ navigation }) {
//     const { socket } = useContext(ChatContext);
//     const [incomingCall, setIncomingCall] = useState(null);
//     const ringtoneRef = useRef(null);

//     // Listen for incoming call
//     useEffect(() => {
//         if (!socket) return;

//         socket.on("incoming-call", (data) => {
//             console.log("📞 Incoming call:", data);
//             setIncomingCall(data);
//         });

//         return () => {
//             socket.off("incoming-call");
//         };
//     }, [socket]);

//     // Play ringtone
//     useEffect(() => {
//         if (incomingCall) {
//             const fileName = Platform.OS === "android" ? "incoming_call.mp3" : "incoming_call.mp3";
//             const sound = new Sound(fileName, Sound.MAIN_BUNDLE, (error) => {
//                 if (error) return console.log(error);
//                 sound.setNumberOfLoops(-1);
//                 sound.play();
//                 ringtoneRef.current = sound;
//             });
//         } else {
//             stopRingtone();
//         }
//         return () => stopRingtone();
//     }, [incomingCall]);

//     const stopRingtone = () => {
//         if (ringtoneRef.current) {
//             ringtoneRef.current.stop();
//             ringtoneRef.current = null;
//         }
//     };

//     const acceptCall = () => {
//         stopRingtone();
//         // Navigate to VideoCallScreen with WebRTC
//         navigation.navigate("VideoCallScreen", {
//             withUser: incomingCall.from,
//             isCaller: false,
//         });
//         setIncomingCall(null);
//     };

//     const rejectCall = () => {
//         stopRingtone();
//         socket.emit("reject-call", { to: incomingCall.from });
//         setIncomingCall(null);
//     };

//     if (!incomingCall) return null;

//     return (
//         <Modal transparent animationType="fade" visible={!!incomingCall}>
//             <View style={styles.overlay}>
//                 <View style={styles.card}>
//                     <Text style={styles.title}>
//                         {incomingCall.from} is calling you ({incomingCall.type})
//                     </Text>

//                     <View style={styles.buttons}>
//                         <TouchableOpacity style={[styles.button, styles.accept]} onPress={acceptCall}>
//                             <Text style={styles.buttonText}>Accept</Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity style={[styles.button, styles.reject]} onPress={rejectCall}>
//                             <Text style={styles.buttonText}>Reject</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>
//         </Modal>
//     );
// }

// const styles = StyleSheet.create({
//     overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center", alignItems: "center" },
//     card: { backgroundColor: "#fff", padding: 30, borderRadius: 20, width: "85%", alignItems: "center" },
//     title: { fontSize: 20, marginBottom: 20 },
//     buttons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
//     button: { flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 12, alignItems: "center" },
//     accept: { backgroundColor: "#4CAF50" },
//     reject: { backgroundColor: "#f44336" },
//     buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
// });














import { View, Text } from 'react-native'
import React from 'react'

const callvideo = () => {
    return (
        <View>
            <Text>callvideo</Text>
        </View>
    )
}

export default callvideo