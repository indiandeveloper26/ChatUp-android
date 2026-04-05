import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Animated, SafeAreaView, StatusBar, Dimensions, Platform } from "react-native";
import { mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi";

const { width, height } = Dimensions.get("window");
const configuration = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

export default function AudioCall({ route }) {
    const { fromUser, toUser } = route.params;
    const { socket, myUsername, roomid, incomingUser } = useContext(ChatContext);
    const navigation = useNavigation();

    const roomId = roomid;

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
                Animated.timing(pulseAnim, { toValue: 1.5, duration: 1500, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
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
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Top Bar */}
            <View style={styles.header}>
                <View style={styles.secureBadge}>
                    <Icon name="shield-checkmark" size={12} color="#10b981" />
                    <Text style={styles.encryptionText}>SECURE CALL</Text>
                </View>
            </View>

            {/* Middle Section: Premium Avatar Design */}
            <View style={styles.avatarSection}>
                <View style={styles.mainCircleContainer}>
                    {!connected && (
                        <>
                            <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }], opacity: 0.3 }]} />
                            <Animated.View style={[styles.pulseCircle, { transform: [{ scale: Animated.multiply(pulseAnim, 0.8) }], opacity: 0.5 }]} />
                        </>
                    )}
                    <View style={styles.avatarGlowBorder}>
                        <View style={styles.avatarContainer}>
                            <Text style={styles.avatarLetter}>
                                {(incomingUser || toUser)?.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.userName}>{incomingUser || toUser}</Text>
                    <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>
                            {connected ? formatTime(callTime) : "RINGING..."}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Bottom Controls: Sleek Panel */}
            <View style={styles.bottomSection}>
                <View style={styles.glassPanel}>
                    <View style={styles.controlsRow}>
                        {/* Speaker */}
                        <TouchableOpacity
                            style={[styles.iconBtn, isSpeaker && styles.activeBtn]}
                            onPress={() => setIsSpeaker(!isSpeaker)}
                        >
                            <Icon name={isSpeaker ? "volume-high" : "volume-medium-outline"} size={24} color={isSpeaker ? "#000" : "#fff"} />
                        </TouchableOpacity>

                        {/* End Call (Center & Large) */}
                        <TouchableOpacity style={styles.endCallBtn} onPress={endCall}>
                            <Icon name="call" size={32} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
                        </TouchableOpacity>

                        {/* Mute */}
                        <TouchableOpacity
                            style={[styles.iconBtn, isMuted && styles.activeBtn]}
                            onPress={toggleMute}
                        >
                            <Icon name={isMuted ? "mic-off" : "mic-outline"} size={24} color={isMuted ? "#000" : "#fff"} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#020617" }, // Pure deep navy/black
    header: { alignItems: 'center', marginTop: 20 },
    secureBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20
    },
    encryptionText: { color: "#64748b", fontSize: 10, fontWeight: '800', marginLeft: 6, letterSpacing: 1 },

    avatarSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    mainCircleContainer: {
        width: 260,
        height: 260,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pulseCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: "#6366f1",
        position: "absolute"
    },
    avatarGlowBorder: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.3)',
    },
    avatarContainer: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: "#1e1b4b", // Dark indigo
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: "#6366f1",
        ...Platform.select({
            ios: { shadowColor: "#6366f1", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 20 },
            android: { elevation: 20 },
        }),
    },
    avatarLetter: { color: "#fff", fontSize: 60, fontWeight: '200' },

    infoContainer: { alignItems: 'center', marginTop: 40 },
    userName: { color: "#fff", fontSize: 32, fontWeight: "300", letterSpacing: 1 },
    statusBadge: { marginTop: 10 },
    statusText: { color: "#6366f1", fontSize: 14, fontWeight: '700', letterSpacing: 3 },

    bottomSection: {
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    glassPanel: {
        backgroundColor: "rgba(30, 41, 59, 0.5)",
        borderRadius: 40,
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    controlsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
    iconBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "rgba(255,255,255,0.1)",
        justifyContent: 'center',
        alignItems: 'center'
    },
    activeBtn: { backgroundColor: "#fff" },
    endCallBtn: {
        width: 75,
        height: 75,
        borderRadius: 40,
        backgroundColor: "#ef4444",
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#ef4444",
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 10
    }
});