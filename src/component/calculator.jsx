import React, { useContext, useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Alert } from "react-native";
import Button from "./button";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatContext } from "./contexapi";
export default function CalculatorScreen() {
    const [current, setCurrent] = useState("");
    const [result, setResult] = useState("");

    let { cureentscren, setscrenname, } = useContext(ChatContext)

    console.log('curere', cureentscren)

    const handlePress = (value) => {
        if (value === "C") {
            setCurrent("");
            setResult("");
            return;
        }
        if (value === "=") {
            try {
                const evalResult = eval(current);
                setResult(evalResult.toString());
            } catch (e) {
                setResult("Error");
            }
            return;
        }
        setCurrent((prev) => prev + value);
    };

    let navigaton = useNavigation()

    // Dot long press: remove last character


    const handleDotLongPress = async () => {
        // Remove last character from current input
        if (current.length > 0) {
            setCurrent((prev) => prev.slice(0, -1));
        }

        try {
            const login = await AsyncStorage.getItem("login");
            const password = await AsyncStorage.getItem("userPassword");

            if (login === "true" && password) {
                // Already logged in → go to ChatList
                navigaton.navigate("verypass");
            } else if (login) {
                // Password exists but not logged in → go to VerifyPasswordScreen
                navigaton.navigate("ChatList");
            } else {
                // No password set → go to Login
                navigaton.navigate("Login");
            }
        } catch (error) {
            console.error("Error checking login status:", error);
            navigaton.navigate("Login");
        }
    };
    useEffect(() => {
        const unsubscribe = navigaton.addListener('state', (e) => {
            const routes = e.data.state.routes;
            const currentRoute = routes[routes.length - 1].name;
            console.log("Current screen changed to:", currentRoute);
            setscrenname(currentRoute)
        });

        return unsubscribe;
    }, [navigaton]);


    console.log('crere', cureentscren)


    const buttons = [
        ["C", "/", "*", "-"],
        ["7", "8", "9", "+"],
        ["4", "5", "6", "="],
        ["1", "2", "3", ""],
        ["0", ".", "", ""],
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.display}>
                <Text style={styles.current}>{current || "0"}</Text>
                <Text style={styles.result}>{result}</Text>
            </View>

            <View style={styles.buttons}>
                {buttons.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
                        {row.map((btn, index) =>
                            btn !== "" ? (
                                <Button
                                    key={index}
                                    label={btn}
                                    onPress={() => handlePress(btn)}
                                    onLongPress={btn === "." ? handleDotLongPress : null}
                                    style={
                                        btn === "="
                                            ? styles.equals
                                            : btn === "C"
                                                ? styles.clear
                                                : ["+", "-", "*", "/"].includes(btn)
                                                    ? styles.operator
                                                    : null
                                    }
                                />
                            ) : (
                                <View key={index} style={{ flex: 1, margin: 5 }} />
                            )
                        )}
                    </View>
                ))}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    display: { flex: 2, justifyContent: "flex-end", alignItems: "flex-end", padding: 20 },
    current: { color: "#fff", fontSize: 42, fontWeight: "bold" },
    result: { color: "#888", fontSize: 28, marginTop: 5 },
    buttons: { flex: 5, padding: 10 },
    row: { flexDirection: "row", justifyContent: "space-between" },
    equals: { backgroundColor: "#0FBCF9" },
    clear: { backgroundColor: "#FF3B30" },
    operator: { backgroundColor: "#FF9500" },
});
