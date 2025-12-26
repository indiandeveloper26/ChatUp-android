import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Animated } from "react-native";
import { mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { ChatContext } from "../component/contexapi";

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

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const pulseLoop = useRef(null);

    // 1️⃣ Start microphone only
    useEffect(() => {
        const startMedia = async () => {
            const stream = await mediaDevices.getUserMedia({ audio: true, video: false });
            setLocalStream(stream);
            stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
        };
        startMedia();
    }, []);

    // 2️⃣ Peer connection events
    useEffect(() => {
        if (!socket) return;

        pc.current.ontrack = (event) => {
            setRemoteStream(event.streams[0]);
            setConnected(true); // Call picked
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

    // 3️⃣ Join room & auto-call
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

    // 4️⃣ Pulse animation
    useEffect(() => {
        startPulseAnimation();
    }, []);

    const startPulseAnimation = () => {
        pulseLoop.current = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            ])
        );
        pulseLoop.current.start();
    };

    const stopPulseAnimation = () => {
        if (pulseLoop.current) {
            pulseLoop.current.stop();
        }
    };

    // 5️⃣ Call timer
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

    return (
        <View style={styles.container}>
            {!connected && <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]} />}
            <Text style={styles.title}>{myUsername} ➔ {toUser}</Text>
            <Text style={styles.subtitle}>
                {connected ? `Audio call connected 🎧 • ${formatTime(callTime)}` : "Connecting..."}
            </Text>

            <TouchableOpacity style={styles.end} onPress={endCall}>
                <Icon name="call" size={28} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" },
    pulseCircle: { width: 150, height: 150, borderRadius: 75, backgroundColor: "#1DB954", opacity: 0.3, position: "absolute" },
    title: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 10 },
    subtitle: { color: "#fff", fontSize: 16, marginBottom: 50 },
    end: { position: "absolute", bottom: 40, alignSelf: "center", backgroundColor: "red", padding: 18, borderRadius: 50 },
});
