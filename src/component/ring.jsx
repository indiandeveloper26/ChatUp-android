import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import Sound from "react-native-sound";

export default function RingtoneScreen() {
    const ringtoneRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const fileName = Platform.OS === "android" ? "ringtone.mp3" : "ringtone.mp3";

        const ringtone = new Sound(fileName, Sound.MAIN_BUNDLE, (error) => {
            if (error) {
                console.log("❌ Failed to load sound", error);
                return;
            }
            ringtoneRef.current = ringtone;
            ringtone.setNumberOfLoops(-1); // loop forever
            ringtone.play(() => {
                console.log("✅ Ringtone started");
                setIsPlaying(true);
            });
        });

        return () => {
            if (ringtoneRef.current) {
                ringtoneRef.current.stop();
                ringtoneRef.current.release();
            }
        };
    }, []);

    const playRingtone = () => {
        if (ringtoneRef.current && !isPlaying) {
            ringtoneRef.current.play();
            setIsPlaying(true);
        }
    };

    const stopRingtone = () => {
        if (ringtoneRef.current && isPlaying) {
            ringtoneRef.current.stop();
            setIsPlaying(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.text}>📞 Incoming Call...</Text>

            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: "#00C851" }]}
                    onPress={playRingtone}
                >
                    <Text style={styles.btnText}>▶ Play</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: "#ff4444" }]}
                    onPress={stopRingtone}
                >
                    <Text style={styles.btnText}>⏸ Stop</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 40,
    },
    buttonRow: {
        flexDirection: "row",
        gap: 20,
    },
    button: {
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 12,
        elevation: 4,
    },
    btnText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
});
