import React, { useContext, useEffect, useRef } from "react";
import {
    View, Text, TouchableOpacity, StyleSheet, Modal,
    StatusBar, Animated, SafeAreaView, Platform
} from "react-native";
import { ChatContext } from "../component/contexapi";
import Sound from "react-native-sound";
import { useNavigation } from "@react-navigation/native";

export default function IncomingCall() {
    const { incomingCall, setIncomingCall, incomingUser, myUsername, calltype, socket } = useContext(ChatContext);
    const ringtoneRef = useRef(null);
    const navigation = useNavigation();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.9)).current;

    useEffect(() => {
        if (incomingCall) {
            // Entrance Animation
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 5,
                    useNativeDriver: true,
                })
            ]).start();

            const sound = new Sound("ringtone.mp3", Sound.MAIN_BUNDLE, (error) => {
                if (!error) {
                    sound.setNumberOfLoops(-1);
                    sound.play();
                    ringtoneRef.current = sound;
                }
            });
        }
        return () => stopRingtone(true);
    }, [incomingCall]);

    const stopRingtone = (shouldRelease = false) => {
        if (ringtoneRef.current) {
            ringtoneRef.current.stop(() => {
                if (shouldRelease) {
                    ringtoneRef.current.release();
                    ringtoneRef.current = null;
                }
            });
        }
    };

    const acceptCall = () => {
        socket.emit("accept-call", { from: myUsername, to: incomingUser });
        stopRingtone();
        setIncomingCall(null);


        if (calltype === 'video') {
            navigation.navigate('videoroom', { userId: incomingUser });
        } else {
            navigation.navigate('AudioCall', { userId: incomingUser });
        }
    };

    const rejectCall = () => {
        socket.emit("end-call", { from: myUsername, to: incomingUser });
        stopRingtone();
        setIncomingCall(null);
    };

    if (!incomingCall) return null;

    return (
        <Modal transparent visible={!!incomingCall} animationType="none">
            <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
                <SafeAreaView style={styles.safeArea}>

                    {/* Top Section */}
                    <View style={styles.header}>
                        <View style={styles.badge}>
                            <View style={styles.dot} />
                            <Text style={styles.statusText}>
                                INCOMING {calltype?.toUpperCase()} CALL
                            </Text>
                        </View>
                        <Text style={styles.userNameText} numberOfLines={1}>
                            {incomingUser || "Unknown User"}
                        </Text>
                        <Text style={styles.subText}>App Audio...</Text>
                    </View>

                    {/* Minimalist Center Piece */}
                    <Animated.View style={[styles.centerSection, { transform: [{ scale: scaleAnim }] }]}>
                        <View style={styles.outerCircle}>
                            <View style={styles.innerCircle}>
                                <Text style={styles.initialText}>
                                    {incomingUser?.charAt(0).toUpperCase() || "?"}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>

                    {/* Actions Section */}
                    <View style={styles.footer}>
                        <View style={styles.buttonContainer}>
                            {/* Decline */}
                            <View style={styles.actionWrapper}>
                                <TouchableOpacity
                                    style={[styles.mainBtn, styles.declineBg]}
                                    onPress={rejectCall}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.btnIcon}>✕</Text>
                                </TouchableOpacity>
                                <Text style={styles.labelText}>Decline</Text>
                            </View>

                            {/* Accept */}
                            <View style={styles.actionWrapper}>
                                <TouchableOpacity
                                    style={[styles.mainBtn, styles.acceptBg]}
                                    onPress={acceptCall}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.btnIcon}>✓</Text>
                                </TouchableOpacity>
                                <Text style={styles.labelText}>Accept</Text>
                            </View>
                        </View>
                    </View>

                </SafeAreaView>
            </Animated.View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0A0A0A", // Rich deep black
    },
    safeArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 50,
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 15,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#30D158',
        marginRight: 8,
    },
    statusText: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 1.5,
    },
    userNameText: {
        color: '#FFFFFF',
        fontSize: 38,
        fontWeight: '200', // Sleek light font
        textAlign: 'center',
    },
    subText: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 16,
        marginTop: 8,
    },
    centerSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    outerCircle: {
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: '#111',
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 10 },
            android: { elevation: 10 }
        })
    },
    initialText: {
        color: '#FFF',
        fontSize: 45,
        fontWeight: '100',
    },
    footer: {
        width: '100%',
        paddingBottom: 40,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        width: '100%',
    },
    actionWrapper: {
        alignItems: 'center',
    },
    mainBtn: {
        width: 75,
        height: 75,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    declineBg: {
        backgroundColor: '#FF3B30',
    },
    acceptBg: {
        backgroundColor: '#30D158',
    },
    btnIcon: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: '300',
    },
    labelText: {
        color: '#FFF',
        fontSize: 14,
        opacity: 0.5,
        fontWeight: '500',
    }
});