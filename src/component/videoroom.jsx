import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { RTCView, mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";
import { useNavigation, useRoute } from "@react-navigation/native";


const configuration = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

export default function VideoCall({ route }) {


    const { roomid } = route.params;

    console.log('rrom id', roomid)


    const ROOM_ID = '123456'

    const { socket } = useContext(ChatContext);
    const navigation = useNavigation();

    const pc = useRef(new RTCPeerConnection(configuration));
    const [localStream, setLocalStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);

    // 1️⃣ Get local media
    useEffect(() => {
        const startMedia = async () => {
            const stream = await mediaDevices.getUserMedia({ video: true, audio: true });
            setLocalStream(stream);
            stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
        };
        startMedia();
    }, []);

    // 2️⃣ Handle peer connection events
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

        // Socket events
        socket.on("webrtc-offer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "offer", sdp });
            const answer = await pc.current.createAnswer();
            await pc.current.setLocalDescription(answer);
            socket.emit("webrtc-answer", { roomId: ROOM_ID, sdp: answer.sdp });
            console.log('ansergo offer comir')
        });

        socket.on("webrtc-answer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "answer", sdp });
        });

        socket.on("webrtc-candidate", async ({ candidate }) => {
            try { await pc.current.addIceCandidate(candidate); } catch { }
        });

        return () => socket.removeAllListeners();
    }, [socket]);

    // 3️⃣ Join room and auto-call
    useEffect(() => {
        if (!socket) return;

        socket.emit("join-room", { roomId: ROOM_ID });

        // Small delay to let the other peer join
        const timer = setTimeout(async () => {
            const offer = await pc.current.createOffer();
            await pc.current.setLocalDescription(offer);
            socket.emit("webrtc-offer", { roomId: ROOM_ID, sdp: offer.sdp });
        }, 1000);

        return () => clearTimeout(timer);
    }, [socket]);

    const endCall = () => {
        pc.current.close();
        localStream?.getTracks().forEach(t => t.stop());
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            {remoteStream ? (
                <RTCView streamURL={remoteStream.toURL()} style={styles.remote} />
            ) : (
                <Text style={{ color: "#fff", textAlign: "center", marginTop: 20 }}>Waiting for user...</Text>
            )}
            {localStream && <RTCView streamURL={localStream.toURL()} style={styles.local} />}
            <TouchableOpacity style={styles.end} onPress={endCall}>
                <Icon name="call" size={28} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000" },
    remote: { flex: 1 },
    local: { width: 120, height: 160, position: "absolute", right: 20, top: 20 },
    end: { position: "absolute", bottom: 40, alignSelf: "center", backgroundColor: "red", padding: 18, borderRadius: 50 },
});
