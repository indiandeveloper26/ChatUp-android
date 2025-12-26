

// // import React, { useContext, useEffect, useRef } from "react";
// // import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
// // import { ChatContext } from "../component/contexapi";
// // import Sound from "react-native-sound"; // local audio ke liye

// // export default function IncomingCall() {
// //     const { incomingCall, setIncomingCall, myUsername, socket } = useContext(ChatContext);
// //     const ringtoneRef = useRef(null);

// //     // Play ringtone jab incoming call aaye
// //     useEffect(() => {
// //         if (incomingCall) {
// //             // Audio initialize karo
// //             const ringtone = new Sound('incoming_call', Sound.MAIN_BUNDLE, (error) => {
// //                 if (error) {
// //                     console.log('Failed to load sound', error);
// //                     return;
// //                 }
// //                 ringtone.setNumberOfLoops(-1); // loop
// //                 ringtone.play();
// //             });

// //             ringtoneRef.current = ringtone; // <- Ye line missing thi

// //         } else {
// //             // Stop ringtone jab call accept/reject ho
// //             if (ringtoneRef.current) {
// //                 ringtoneRef.current.stop(() => ringtoneRef.current.release());
// //                 ringtoneRef.current = null;
// //             }
// //         }

// //         return () => {
// //             if (ringtoneRef.current) {
// //                 ringtoneRef.current.stop(() => ringtoneRef.current.release());
// //                 ringtoneRef.current = null;
// //             }
// //         };
// //     }, [incomingCall]);


// //     const acceptCall = () => {
// //         console.log("Call accepted from", incomingCall.from);
// //         setIncomingCall(null);
// //         if (ringtoneRef.current) {
// //             ringtoneRef.current.stop(() => ringtoneRef.current.release());
// //         }
// //         // navigation.navigate('CallScreen', { withUser: incomingCall.from });
// //     };

// //     const rejectCall = () => {
// //         socket.emit("reject-call", { from: myUsername, to: incomingCall.from });
// //         setIncomingCall(null);
// //         if (ringtoneRef.current) {
// //             ringtoneRef.current.stop(() => ringtoneRef.current.release());
// //         }
// //     };

// //     if (!incomingCall) return null;

// //     return (
// //         <Modal transparent={true} animationType="fade" visible={!!incomingCall}>
// //             <View style={styles.overlay}>
// //                 <View style={styles.card}>
// //                     <Text style={styles.title}>
// //                         {incomingCall.from} is calling you ({incomingCall.type})
// //                     </Text>

// //                     <View style={styles.buttons}>
// //                         <TouchableOpacity style={[styles.button, styles.accept]} onPress={acceptCall}>
// //                             <Text style={styles.buttonText}>Accept</Text>
// //                         </TouchableOpacity>

// //                         <TouchableOpacity style={[styles.button, styles.reject]} onPress={rejectCall}>
// //                             <Text style={styles.buttonText}>Reject</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 </View>
// //             </View>
// //         </Modal>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     overlay: {
// //         flex: 1,
// //         backgroundColor: "rgba(0,0,0,0.7)",
// //         justifyContent: "center",
// //         alignItems: "center",
// //     },
// //     card: {
// //         backgroundColor: "#fff",
// //         padding: 30,
// //         borderRadius: 20,
// //         width: "85%",
// //         alignItems: "center",
// //         shadowColor: "#000",
// //         shadowOpacity: 0.3,
// //         shadowRadius: 10,
// //         shadowOffset: { width: 0, height: 5 },
// //         elevation: 10,
// //     },
// //     title: {
// //         fontSize: 18,
// //         color: "#000",
// //         textAlign: "center",
// //         marginBottom: 20,
// //         fontWeight: "600",
// //     },
// //     buttons: {
// //         flexDirection: "row",
// //         justifyContent: "space-between",
// //         width: "100%",
// //     },
// //     button: {
// //         flex: 1,
// //         paddingVertical: 12,
// //         marginHorizontal: 5,
// //         borderRadius: 12,
// //         alignItems: "center",
// //     },
// //     accept: { backgroundColor: "#4CAF50" },
// //     reject: { backgroundColor: "#f44336" },
// //     buttonText: {
// //         color: "#fff",
// //         fontWeight: "bold",
// //         fontSize: 16,
// //     },
// // });






















// import React, { useContext, useEffect, useRef } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
// import { ChatContext } from "../component/contexapi";
// import Sound from "react-native-sound"; // local audio ke liye

// export default function IncomingCall() {
//     const { incomingCall, setIncomingCall, myUsername, socket } = useContext(ChatContext);
//     const ringtoneRef = useRef(null);

//     // Play ringtone jab incoming call aaye
//     useEffect(() => {
//         if (incomingCall) {
//             // Ensure file 'incoming_call.mp3' Android me: android/app/src/main/res/raw/incoming_call.mp3
//             // iOS: Xcode project me include
//             const ringtone = new Sound('incoming_call.mp3', Sound.MAIN_BUNDLE, (error) => {
//                 if (error) {
//                     console.log('Failed to load sound', error);
//                     return;
//                 }
//                 ringtone.setNumberOfLoops(-1); // loop
//                 ringtone.play();
//             });

//             ringtoneRef.current = ringtone;

//         } else {
//             if (ringtoneRef.current) {
//                 ringtoneRef.current.stop(() => ringtoneRef.current.release());
//                 ringtoneRef.current = null;
//             }
//         }

//         return () => {
//             if (ringtoneRef.current) {
//                 ringtoneRef.current.stop(() => ringtoneRef.current.release());
//                 ringtoneRef.current = null;
//             }
//         };
//     }, [incomingCall]);

//     const acceptCall = () => {
//         console.log("Call accepted from", incomingCall.from);
//         setIncomingCall(null);

//         if (ringtoneRef.current) {
//             ringtoneRef.current.stop(() => ringtoneRef.current.release());
//             ringtoneRef.current = null;
//         }

//         // Navigation to call screen example
//         // navigation.navigate('CallScreen', { withUser: incomingCall.from });
//     };

//     const rejectCall = () => {
//         socket.emit("reject-call", { from: myUsername, to: incomingCall.from });
//         setIncomingCall(null);

//         if (ringtoneRef.current) {
//             ringtoneRef.current.stop(() => ringtoneRef.current.release());
//             ringtoneRef.current = null;
//         }
//     };

//     if (!incomingCall) return null;

//     return (
//         <Modal transparent={true} animationType="fade" visible={!!incomingCall}>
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
//     overlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.7)",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     card: {
//         backgroundColor: "#fff",
//         padding: 30,
//         borderRadius: 20,
//         width: "85%",
//         alignItems: "center",
//         shadowColor: "#000",
//         shadowOpacity: 0.3,
//         shadowRadius: 10,
//         shadowOffset: { width: 0, height: 5 },
//         elevation: 10,
//     },
//     title: {
//         fontSize: 18,
//         color: "#000",
//         textAlign: "center",
//         marginBottom: 20,
//         fontWeight: "600",
//     },
//     buttons: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         width: "100%",
//     },
//     button: {
//         flex: 1,
//         paddingVertical: 12,
//         marginHorizontal: 5,
//         borderRadius: 12,
//         alignItems: "center",
//     },
//     accept: { backgroundColor: "#4CAF50" },
//     reject: { backgroundColor: "#f44336" },
//     buttonText: {
//         color: "#fff",
//         fontWeight: "bold",
//         fontSize: 16,
//     },
// });






















// import React, { useContext, useEffect, useRef } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Modal, Platform } from "react-native";
// import { ChatContext } from "../component/contexapi";
// import Sound from "react-native-sound";

// export default function IncomingCall() {
//     const { incomingCall, setIncomingCall, myUsername, socket } = useContext(ChatContext);
//     const ringtoneRef = useRef(null);

//     useEffect(() => {
//         if (incomingCall) {
//             const fileName = Platform.OS === "android" ? "ringtone.mp3" : "ringtone.mp3";

//             const sound = new Sound(fileName, Sound.MAIN_BUNDLE, (error) => {
//                 if (error) {
//                     console.log("❌ Failed to load sound", error);
//                     return;
//                 }
//                 sound.setNumberOfLoops(-1); // infinite loop
//                 sound.play((success) => {
//                     if (!success) console.log("Playback failed");
//                 });
//                 ringtoneRef.current = sound;
//             });
//         } else {
//             // Stop ringtone when no call
//             stopRingtone();
//         }

//         return () => stopRingtone();
//     }, [incomingCall]);

//     const stopRingtone = () => {
//         if (ringtoneRef.current) {
//             ringtoneRef.current.stop(() => {
//                 ringtoneRef.current.release();
//                 ringtoneRef.current = null;
//             });
//         }
//     };

//     const acceptCall = () => {
//         console.log("✅ Call accepted from", incomingCall.from);
//         stopRingtone();
//         setIncomingCall(null);

//         // Example: navigate to call screen
//         // navigation.navigate("VideoCall", { withUser: incomingCall.from });
//     };

//     const rejectCall = () => {
//         console.log("❌ Call rejected from", myUsername);
//         socket.emit("reject-call", { from: myUsername, to: incomingCall.from });
//         stopRingtone();
//         setIncomingCall(null);
//     };

//     if (!incomingCall) return null;

//     return (
//         <Modal transparent animationType="fade" visible={!!incomingCall}>
//             <View style={styles.overlay}>
//                 <View style={styles.card}>
//                     <Text style={styles.title}>
//                         📞 {incomingCall.from} is calling you ({incomingCall.type})
//                     </Text>

//                     <View style={styles.buttons}>
//                         <TouchableOpacity
//                             style={[styles.button, styles.accept]}
//                             onPress={acceptCall}
//                         >
//                             <Text style={styles.buttonText}>Accept</Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             style={[styles.button, styles.reject]}
//                             onPress={rejectCall}
//                         >
//                             <Text style={styles.buttonText}>Reject</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>
//         </Modal>
//     );
// }

// const styles = StyleSheet.create({
//     overlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.6)",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     card: {
//         backgroundColor: "#fff",
//         padding: 30,
//         borderRadius: 20,
//         width: "85%",
//         alignItems: "center",
//         shadowColor: "#000",
//         shadowOpacity: 0.3,
//         shadowRadius: 10,
//         shadowOffset: { width: 0, height: 5 },
//         elevation: 10,
//     },
//     title: {
//         fontSize: 20,
//         color: "#111",
//         textAlign: "center",
//         marginBottom: 25,
//         fontWeight: "600",
//     },
//     buttons: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         width: "100%",
//     },
//     button: {
//         flex: 1,
//         paddingVertical: 14,
//         marginHorizontal: 8,
//         borderRadius: 12,
//         alignItems: "center",
//     },
//     accept: {
//         backgroundColor: "#4CAF50",
//     },
//     reject: {
//         backgroundColor: "#f44336",
//     },
//     buttonText: {
//         color: "#fff",
//         fontWeight: "bold",
//         fontSize: 16,
//     },
// });





















import React, { useContext, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, Platform } from "react-native";
import { ChatContext } from "../component/contexapi";
import Sound from "react-native-sound";
import { useNavigation } from "@react-navigation/native";


export default function IncomingCall() {
    const { incomingCall, setIncomingCall, incomingUser, myUsername, socket } = useContext(ChatContext);
    const ringtoneRef = useRef(null);


    // In useEffect cleanup, call with true

    const navigation = useNavigation();
    useEffect(() => {
        if (incomingCall) {
            const fileName = Platform.OS === "android" ? "ringtone.mp3" : "ringtone.mp3";
            const sound = new Sound(fileName, Sound.MAIN_BUNDLE, (error) => {
                if (error) {
                    console.log("❌ Failed to load sound", error);
                    return;
                }
                sound.setNumberOfLoops(-1);
                sound.play();
                ringtoneRef.current = sound;
            });
        } else {
            stopRingtone();
        }

        return () => stopRingtone(true); // release only on unmount
    }, [incomingCall]);
    const stopRingtone = (shouldRelease = false) => {
        if (ringtoneRef.current) {
            try {
                ringtoneRef.current.stop(() => {
                    if (shouldRelease) {
                        ringtoneRef.current.release();
                        ringtoneRef.current = null;
                    }
                });
            } catch (e) {
                console.log("⚠️ Stop error ignored:", e.message);
            }
        }
    };

    const acceptCall = () => {
        try {
            console.log("✅ Call accepted from", { from: myUsername, to: incomingUser });
            socket.emit("accept-call", { from: myUsername, to: incomingUser });
            stopRingtone();
            setIncomingCall(null);
            navigation.navigate('videoroom', { userId: incomingUser })
        } catch (error) {
            console.log(error)
        }

        // Example: navigate to video call screen
        // navigation.navigate("VideoCall", { withUser: incomingCall.from });
    };

    const rejectCall = () => {
        // console.log("❌ Call rejected by", myUsername);
        // console.log(JSON.stringify(incomingUser))
        socket.emit("end-call", { from: myUsername, to: incomingUser });
        // stopRingtone();
        setIncomingCall(null);
    };

    if (!incomingCall) return null;

    return (
        <Modal transparent animationType="fade" visible={!!incomingCall}>
            <View style={styles.overlay}>
                <View style={styles.card}>
                    <Text style={styles.title}>
                        📞 {incomingCall.from} is calling you ({incomingUser})
                    </Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={[styles.button, styles.accept]} onPress={acceptCall}>
                            <Text style={styles.buttonText}>Accept</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.button, styles.reject]} onPress={rejectCall}>
                            <Text style={styles.buttonText}>Reject</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        backgroundColor: "#fff",
        padding: 30,
        borderRadius: 20,
        width: "85%",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
        elevation: 10,
    },
    title: {
        fontSize: 20,
        color: "#111",
        textAlign: "center",
        marginBottom: 25,
        fontWeight: "600",
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        marginHorizontal: 8,
        borderRadius: 12,
        alignItems: "center",
    },
    accept: { backgroundColor: "#4CAF50" },
    reject: { backgroundColor: "#f44336" },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
});
