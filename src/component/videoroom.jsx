import React, { useEffect, useRef, useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { RTCView, mediaDevices, RTCPeerConnection } from "react-native-webrtc";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "../component/contexapi";

const configuration = {
    iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" },
    ],
};

export default function VideoCall({ route, navigation }) {
    const { userId } = route.params;
    const { socket, myUsername, currentCall } = useContext(ChatContext);

    console.log('userfrom', userId)

    const [localStream, setLocalStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const [isMuted, setIsMuted] = useState(false);

    const pc = useRef(new RTCPeerConnection(configuration));

    // 1️⃣ Local Stream Start
    useEffect(() => {
        const startLocalStream = async () => {
            try {
                const stream = await mediaDevices.getUserMedia({ audio: true, video: true });
                setLocalStream(stream);
                stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
            } catch (e) {
                console.log("Camera/Mic Error:", e);
            }
        };
        startLocalStream();
    }, []);
    const endCall = () => {
        socket.emit("end-call", { to: userId }); // remote user ko notify karo
        pc.current.close();
        localStream?.getTracks().forEach(t => t.stop());
    };

    // 2️⃣ Handle Remote Stream & ICE
    useEffect(() => {
        pc.current.ontrack = (event) => setRemoteStream(event.streams[0]);
        pc.current.onicecandidate = (event) => {
            if (event.candidate) socket.emit("webrtc-candidate", { to: userId, candidate: event.candidate });
        };

        socket.on("webrtc-offer", async ({ from, sdp }) => {
            await pc.current.setRemoteDescription({ type: "offer", sdp });
            const answer = await pc.current.createAnswer();
            await pc.current.setLocalDescription(answer);
            socket.emit("webrtc-answer", { to: from, sdp: answer.sdp });
        });

        socket.on("webrtc-answer", async ({ sdp }) => {
            await pc.current.setRemoteDescription({ type: "answer", sdp });
        });

        socket.on("webrtc-candidate", async ({ candidate }) => {
            try { await pc.current.addIceCandidate(candidate); } catch (e) { console.log("ICE Error", e); }
        });

        return () => {
            pc.current.close();
            localStream?.getTracks().forEach(t => t.stop());
            socket.off("webrtc-offer");
            socket.off("webrtc-answer");
            socket.off("webrtc-candidate");
        };
    }, [localStream]);

    // 3️⃣ Start Call (if initiator)
    useEffect(() => {
        if (currentCall?.from === myUsername && localStream) {
            const startCall = async () => {
                const offer = await pc.current.createOffer();
                await pc.current.setLocalDescription(offer);
                socket.emit("webrtc-offer", { to: userId, sdp: offer.sdp });
            };
            startCall();
        }
    }, [localStream]);

    // 4️⃣ Toggle Mic
    const toggleMic = () => {
        if (!localStream) return;
        const audioTrack = localStream.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setIsMuted(!isMuted);
        }
    };

    return (
        <View style={styles.container}>
            {remoteStream ? (
                <RTCView streamURL={remoteStream.toURL()} style={styles.remoteVideo} objectFit="cover" />
            ) : (
                <View style={styles.waiting}><Text style={styles.waitingText}>Waiting for peer...</Text></View>
            )}

            {localStream && <RTCView streamURL={localStream.toURL()} style={styles.localVideo} objectFit="cover" />}

            <TouchableOpacity style={styles.endCallBtn} onPress={() => { endCall(); navigation.goBack(); }}>
                <Icon name="call" size={28} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.micBtn} onPress={toggleMic}>
                <Icon name={isMuted ? "mic-off" : "mic"} size={28} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000" },
    remoteVideo: { flex: 1 },
    localVideo: { width: 120, height: 160, position: "absolute", top: 20, right: 20, borderRadius: 8, borderWidth: 1, borderColor: "#fff" },
    waiting: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" },
    waitingText: { color: "#fff", fontSize: 18 },
    endCallBtn: { position: "absolute", bottom: 50, alignSelf: "center", backgroundColor: "#EF4444", padding: 16, borderRadius: 50 },
    micBtn: { position: "absolute", bottom: 50, left: 50, backgroundColor: "#1F2937", padding: 16, borderRadius: 50 },
});
