import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView, StatusBar, Dimensions } from "react-native";
import { RTCView, mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { useNavigation } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");
const configuration = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

export default function VideoCall() {

    const { socket, roomid } = useContext(ChatContext);
    // const { roomid } = route.params;
    // Note: Maine yahan 'roomid' use kiya hai jo params se aa raha hai, static '123456' nahi.
    const ROOM_ID = roomid



    console.log('roomid here ', roomid)


    const navigation = useNavigation();

    const pc = useRef(new RTCPeerConnection(configuration));
    const [localStream, setLocalStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);

    // UI States
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [isFront, setIsFront] = useState(true);

    // 1️⃣ Logic: Get local media (UNCHANGED)
    useEffect(() => {
        const startMedia = async () => {
            const stream = await mediaDevices.getUserMedia({ video: true, audio: true });
            setLocalStream(stream);
            stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
        };
        startMedia();
    }, []);

    // 2️⃣ Logic: Handle peer connection events (UNCHANGED)
    useEffect(() => {
        if (!socket) return;

        pc.current.ontrack = (event) => {
            setRemoteStream(event.streams[0]);
        };

        pc.current.onicecandidate = (e) => {
            if (e.candidate) {
                socket.emit("webrtc-candidate", { roomId: ROOM_ID, candidate: e.candidate });
            }
        };

        socket.on("webrtc-offer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "offer", sdp });
            const answer = await pc.current.createAnswer();
            await pc.current.setLocalDescription(answer);
            socket.emit("webrtc-answer", { roomId: ROOM_ID, sdp: answer.sdp });
        });

        socket.on("webrtc-answer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "answer", sdp });
        });

        socket.on("webrtc-candidate", async ({ candidate }) => {
            try { await pc.current.addIceCandidate(candidate); } catch { }
        });

        return () => socket.removeAllListeners();
    }, [socket]);

    // 3️⃣ Logic: Join room and auto-call (UNCHANGED)
    useEffect(() => {
        if (!socket) return;
        socket.emit("join-room", { roomId: ROOM_ID });

        const timer = setTimeout(async () => {
            const offer = await pc.current.createOffer();
            await pc.current.setLocalDescription(offer);
            socket.emit("webrtc-offer", { roomId: ROOM_ID, sdp: offer.sdp });
        }, 1000);

        return () => clearTimeout(timer);
    }, [socket]);

    // --- Control Functions ---
    const endCall = () => {
        pc.current.close();
        localStream?.getTracks().forEach(t => t.stop());
        navigation.goBack();
    };

    const toggleMic = () => {
        localStream.getAudioTracks().forEach(track => {
            track.enabled = !track.enabled;
            setIsMuted(!track.enabled);
        });
    };

    const toggleVideo = () => {
        localStream.getVideoTracks().forEach(track => {
            track.enabled = !track.enabled;
            setIsVideoOff(!track.enabled);
        });
    };

    const switchCamera = () => {
        localStream.getVideoTracks().forEach(track => track._switchCamera());
        setIsFront(!isFront);
    };

    return (
        <View style={styles.container}>
            <StatusBar hidden />

            {/* Remote Video (Full Screen) */}
            <View style={styles.remoteContainer}>
                {remoteStream ? (
                    <RTCView streamURL={remoteStream.toURL()} style={styles.remoteVideo} objectFit="cover" />
                ) : (
                    <View style={styles.waitingContainer}>
                        <Text style={styles.waitingText}>Connecting to peer...</Text>
                    </View>
                )}
            </View>

            {/* Local Video (Floating Window) */}
            <View style={styles.localContainer}>
                {localStream && !isVideoOff ? (
                    <RTCView streamURL={localStream.toURL()} style={styles.localVideo} objectFit="cover" />
                ) : (
                    <View style={[styles.localVideo, styles.cameraOffPlaceholder]}>
                        <Icon name="videocam-off" size={30} color="#fff" />
                    </View>
                )}
            </View>

            {/* Top Bar (Room Info) */}
            <SafeAreaView style={styles.topBar}>
                <View style={styles.roomBadge}>
                    <Text style={styles.roomText}>Live Call</Text>
                </View>
            </SafeAreaView>

            {/* Bottom Controls */}
            <View style={styles.controlsContainer}>
                <View style={styles.controlsBg}>
                    <TouchableOpacity style={[styles.iconBtn, isMuted && styles.activeRed]} onPress={toggleMic}>
                        <Icon name={isMuted ? "mic-off" : "mic"} size={24} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.iconBtn, isVideoOff && styles.activeRed]} onPress={toggleVideo}>
                        <Icon name={isVideoOff ? "videocam-off" : "videocam"} size={24} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.iconBtn} onPress={switchCamera}>
                        <Icon name="camera-reverse" size={24} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.endBtn} onPress={endCall}>
                        <Icon name="call" size={28} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#1a1a1a" },

    // Remote Video
    remoteContainer: { flex: 1 },
    remoteVideo: { width: width, height: height },
    waitingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    waitingText: { color: "#94a3b8", fontSize: 16, fontWeight: '500' },

    // Local Video (Floating)
    localContainer: {
        position: "absolute",
        right: 20,
        top: 50,
        width: 110,
        height: 160,
        borderRadius: 15,
        overflow: 'hidden',
        backgroundColor: '#000',
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },
    localVideo: { flex: 1 },
    cameraOffPlaceholder: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#334155' },

    // Top Bar
    topBar: { position: 'absolute', top: 10, left: 20 },
    roomBadge: { backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    roomText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

    // Bottom Controls
    controlsContainer: {
        position: "absolute",
        bottom: 40,
        width: '100%',
        alignItems: 'center'
    },
    controlsBg: {
        flexDirection: "row",
        backgroundColor: "rgba(30, 41, 59, 0.8)",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 40,
        alignItems: 'center'
    },
    iconBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(255,255,255,0.1)",
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 8
    },
    activeRed: { backgroundColor: "#ef4444" },
    endBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#ef4444",
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 15,
        elevation: 5
    }
});