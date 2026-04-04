import React, { useContext, useEffect, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    SafeAreaView,
    StatusBar,
    Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "./contexapi";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function OutgoingCallScreen({ route }) {
    const { roomid, from, to, callType = "video" } = route.params;
    let { socket, setcurrenuser, setsetcurrenuser } = useContext(ChatContext);
    let navigaton = useNavigation();

    useEffect(() => {
        socket.emit("join-room", { roomId: roomid });
        if (setcurrenuser) {
            navigaton.navigate('videoroom', { userId: to, roomid: roomid });
        }
        setsetcurrenuser(null);
    }, [setcurrenuser]);

    const [dots, setDots] = useState(".");
    useEffect(() => {
        const i = setInterval(() => {
            setDots((d) => (d.length < 3 ? d + "." : "."));
        }, 500);
        return () => clearInterval(i);
    }, []);

    const handleCancel = () => {
        socket.emit("end-call", { to, from });
        navigaton.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Background Decorative Circles */}
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />

            <View style={styles.header}>
                <View style={styles.secureBadge}>
                    <Icon name="lock-closed" size={14} color="#22C55E" />
                    <Text style={styles.secureText}>End-to-end encrypted</Text>
                </View>
            </View>

            <View style={styles.profileSection}>
                <View style={styles.avatarContainer}>
                    {/* Outer Glow Ring */}
                    <View style={styles.glowRing} />
                    <Image
                        source={{ uri: `https://ui-avatars.com/api/?name=${to}&background=10B981&color=fff&size=300` }}
                        style={styles.avatar}
                    />
                </View>
                <Text style={styles.userName}>{to}</Text>
                <View style={styles.statusRow}>
                    <Text style={styles.callingStatus}>Calling</Text>
                    <Text style={styles.dotsText}>{dots}</Text>
                </View>
            </View>

            <View style={styles.bottomSheet}>
                {/* Control Panel */}
                <View style={styles.controlsRow}>
                    <TouchableOpacity style={styles.glassBtn}>
                        <Icon name="mic-off-outline" size={26} color="#fff" />
                        <Text style={styles.btnLabel}>Mute</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.glassBtn}>
                        <Icon name="volume-high-outline" size={26} color="#fff" />
                        <Text style={styles.btnLabel}>Speaker</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.glassBtn}>
                        <Icon name="videocam-off-outline" size={26} color="#fff" />
                        <Text style={styles.btnLabel}>Video</Text>
                    </TouchableOpacity>
                </View>

                {/* Main End Call Button */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.endCallContainer}
                    onPress={handleCancel}
                >
                    <View style={styles.endCallBtn}>
                        <Icon name="call" size={32} color="#fff" style={{ transform: [{ rotate: "135deg" }] }} />
                    </View>
                    <Text style={styles.endCallText}>End Call</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#05080D", // Ultra Deep Blue/Black
        overflow: 'hidden',
    },
    bgCircle1: {
        position: 'absolute',
        top: -100,
        right: -50,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(34, 197, 94, 0.05)',
    },
    bgCircle2: {
        position: 'absolute',
        bottom: 100,
        left: -100,
        width: 400,
        height: 400,
        borderRadius: 200,
        backgroundColor: 'rgba(59, 130, 246, 0.03)',
    },
    header: {
        alignItems: 'center',
        paddingTop: 20,
    },
    secureBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    secureText: {
        color: "#22C55E",
        fontSize: 11,
        fontWeight: "600",
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    profileSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatar: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    glowRing: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        borderWidth: 1,
        borderColor: '#22C55E',
        opacity: 0.5,
    },
    userName: {
        color: "#FFFFFF",
        fontSize: 34,
        fontWeight: "700",
        letterSpacing: -0.5,
    },
    statusRow: {
        flexDirection: 'row',
        marginTop: 8,
        height: 30,
    },
    callingStatus: {
        color: "#94A3B8",
        fontSize: 18,
        fontWeight: "400",
    },
    dotsText: {
        color: "#22C55E",
        fontSize: 18,
        fontWeight: "bold",
        width: 20,
    },
    bottomSheet: {
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        paddingTop: 40,
        paddingBottom: 50,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 40,
    },
    glassBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        width: 75,
        height: 75,
        borderRadius: 20,
    },
    btnLabel: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 8,
        fontWeight: '500',
    },
    endCallContainer: {
        alignItems: 'center',
    },
    endCallBtn: {
        width: 75,
        height: 75,
        borderRadius: 37.5,
        backgroundColor: "#EF4444",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#EF4444",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 8,
    },
    endCallText: {
        color: '#EF4444',
        fontSize: 14,
        fontWeight: '700',
        marginTop: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
    }
});