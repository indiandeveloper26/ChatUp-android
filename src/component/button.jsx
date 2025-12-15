import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Button({ label, onPress, onLongPress, style, textStyle }) {
    return (
        <TouchableOpacity
            style={[styles.button, style]}
            onPress={onPress}
            onLongPress={onLongPress} // long press support
            delayLongPress={400} // 0.4 sec
        >
            <Text style={[styles.text, textStyle]}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flex: 1,
        margin: 5,
        height: 75,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 15,
        backgroundColor: "#1E1E1E",
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 5,
        elevation: 5,
    },
    text: {
        fontSize: 28,
        color: "#fff",
        fontWeight: "bold",
    },
});
