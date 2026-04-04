import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Animated, SafeAreaView, StatusBar, Dimensions } from "react-native";
import { mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi";

const { width, height } = Dimensions.get("window");
const configuration = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

export default function AudioCall({ route }) {
    const { fromUser, toUser } = route.params;
    const { socket, myUsername } = useContext(ChatContext);
    const navigation = useNavigation();

    const roomId = '123456';
    const pc = useRef(new RTCPeerConnection(configuration));
    const [localStream, setLocalStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const [connected, setConnected] = useState(false);
    const [callTime, setCallTime] = useState(0);

    // UI States
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaker, setIsSpeaker] = useState(false);

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const pulseLoop = useRef(null);

    // 1️⃣ Logic: Start microphone (UNCHANGED)
    useEffect(() => {
        const startMedia = async () => {
            const stream = await mediaDevices.getUserMedia({ audio: true, video: false });
            setLocalStream(stream);
            stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
        };
        startMedia();
    }, []);

    // 2️⃣ Logic: Peer connection events (UNCHANGED)
    useEffect(() => {
        if (!socket) return;

        pc.current.ontrack = (event) => {
            setRemoteStream(event.streams[0]);
            setConnected(true);
            stopPulseAnimation();
        };

        pc.current.onicecandidate = (e) => {
            if (e.candidate) socket.emit("webrtc-candidate", { roomId, candidate: e.candidate });
        };

        socket.on("webrtc-offer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "offer", sdp });
            const answer = await pc.current.createAnswer();
            await pc.current.setLocalDescription(answer);
            socket.emit("webrtc-answer", { roomId, sdp: answer.sdp });
        });

        socket.on("webrtc-answer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "answer", sdp });
        });

        socket.on("webrtc-candidate", async ({ candidate }) => {
            try { await pc.current.addIceCandidate(candidate); } catch { }
        });

        return () => socket.removeAllListeners();
    }, [socket]);

    // 3️⃣ Logic: Join room & auto-call (UNCHANGED)
    useEffect(() => {
        if (!socket) return;
        socket.emit("join-room", { roomId });

        const timer = setTimeout(async () => {
            const offer = await pc.current.createOffer();
            await pc.current.setLocalDescription(offer);
            socket.emit("webrtc-offer", { roomId, sdp: offer.sdp });
        }, 1000);

        return () => clearTimeout(timer);
    }, [socket]);

    // 4️⃣ Logic: Pulse animation (UNCHANGED)
    useEffect(() => {
        startPulseAnimation();
    }, []);

    const startPulseAnimation = () => {
        pulseLoop.current = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.4, duration: 1200, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
            ])
        );
        pulseLoop.current.start();
    };

    const stopPulseAnimation = () => {
        if (pulseLoop.current) pulseLoop.current.stop();
    };

    // 5️⃣ Logic: Call timer (UNCHANGED)
    useEffect(() => {
        let interval;
        if (connected) {
            interval = setInterval(() => setCallTime(prev => prev + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [connected]);

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60).toString().padStart(2, "0");
        const s = (sec % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    const endCall = () => {
        pc.current.close();
        localStream?.getTracks().forEach(t => t.stop());
        navigation.navigate("ChatRoom", { id: toUser });
    };

    const toggleMute = () => {
        localStream.getAudioTracks().forEach(track => {
            track.enabled = !track.enabled;
            setIsMuted(!track.enabled);
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Top Section: Info */}
            <View style={styles.topSection}>
                <Icon name="lock-closed" size={14} color="#94a3b8" />
                <Text style={styles.encryptionText}>End-to-end encrypted</Text>
            </View>

            {/* Middle Section: Avatar & Pulse */}
            <View style={styles.avatarSection}>
                {!connected && (
                    <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]} />
                )}
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarLetter}>{toUser?.charAt(0).toUpperCase()}</Text>
                </View>

                <Text style={styles.userName}>{toUser}</Text>
                <Text style={styles.statusText}>
                    {connected ? formatTime(callTime) : "Calling..."}
                </Text>
            </View>

            {/* Bottom Section: Controls */}
            <View style={styles.bottomSection}>
                <View style={styles.controlsRow}>
                    {/* Speaker Button */}
                    <TouchableOpacity
                        style={[styles.iconBtn, isSpeaker && styles.activeBtn]}
                        onPress={() => setIsSpeaker(!isSpeaker)}
                    >
                        <Icon name={isSpeaker ? "volume-high" : "volume-medium-outline"} size={26} color={isSpeaker ? "#000" : "#fff"} />
                    </TouchableOpacity>

                    {/* End Call Button */}
                    <TouchableOpacity style={styles.endCallBtn} onPress={endCall}>
                        <Icon name="call" size={32} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
                    </TouchableOpacity>

                    {/* Mute Button */}
                    <TouchableOpacity
                        style={[styles.iconBtn, isMuted && styles.activeBtn]}
                        onPress={toggleMute}
                    >
                        <Icon name={isMuted ? "mic-off" : "mic-outline"} size={26} color={isMuted ? "#000" : "#fff"} />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0f172a" }, // Darker premium navy
    topSection: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
    encryptionText: { color: "#94a3b8", fontSize: 12, marginLeft: 5 },

    avatarSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    pulseCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: "rgba(99, 102, 241, 0.2)", // Indigo pulse
        position: "absolute"
    },
    avatarContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: "#6366f1",
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    avatarLetter: { color: "#fff", fontSize: 60, fontWeight: 'bold' },
    userName: { color: "#fff", fontSize: 28, fontWeight: "700", marginTop: 25 },
    statusText: { color: "#94a3b8", fontSize: 18, marginTop: 10, fontWeight: '500' },

    bottomSection: {
        paddingBottom: 50,
        paddingHorizontal: 30,
        backgroundColor: "rgba(30, 41, 59, 0.8)",
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        paddingTop: 30
    },
    controlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    iconBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#334155",
        justifyContent: 'center',
        alignItems: 'center'
    },
    activeBtn: { backgroundColor: "#fff" }, // Jab active ho to white background
    endCallBtn: {
        width: 75,
        height: 75,
        borderRadius: 37.5,
        backgroundColor: "#ef4444",
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    }
});