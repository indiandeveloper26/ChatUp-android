import React, { useContext, useEffect, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ChatContext } from "./contexapi";
import { useNavigation } from "@react-navigation/native";

export default function OutgoingCallScreen({
    route,

}) {

    const { roomid, from, to, callType = "video" } = route.params;

    let { socket, incomingCall, setcurrenuser, setsetcurrenuser,

        incomingUser, myUsername } = useContext(ChatContext)

    let navigaton = useNavigation()




    useEffect(() => {

        socket.emit("join-room", { roomId: roomid })

        // console.log('data', setcurrenuser, incomingUser)

        // socket.emit("join_room", { roomId: '123456' })
        // console.log('roomid jion')

        if (setcurrenuser) {
            console.log('on gong')
            navigaton.navigate('videoroom', { userId: to, roomid: roomid })
        }



        setsetcurrenuser(null)

    }, [setcurrenuser])


    const [dots, setDots] = useState(".");

    // Calling animation dots
    useEffect(() => {
        const i = setInterval(() => {
            setDots((d) => (d.length < 3 ? d + "." : "."));
        }, 500);
        return () => clearInterval(i);
    }, []);

    const handleCancel = () => {
        socket.emit("end-call", { to, from }); // agar socket chahiye
        navigaton.goBack();
    };

    return (
        <View style={styles.container}>
            {/* CALL TYPE ICON */}
            <Icon
                name={callType === "video" ? "videocam" : "call"}
                size={60}
                color="#22C55E"
            />

            {/* USER AVATAR */}
            <Image
                source={{ uri: "https://placekitten.com/200/200" }}
                style={styles.avatar}
            />

            {/* TEXT */}
            <Text style={styles.callingText}>
                {from} is calling {to}{dots}
            </Text>

            <Text style={styles.subText}>
                {callType === "video" ? "Video call" : "Audio call"}
            </Text>

            {/* BUTTONS */}
            <View style={styles.buttons}>
                <TouchableOpacity style={styles.endBtn} onPress={handleCancel}>
                    <Icon
                        name="call"
                        size={26}
                        color="#fff"
                        style={{ transform: [{ rotate: "135deg" }] }}
                    />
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
        gap: 20,
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 2,
        borderColor: "#22C55E",
    },
    callingText: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "600",
        marginTop: 10,
    },
    subText: {
        color: "#9CA3AF",
        fontSize: 14,
    },
    buttons: {
        marginTop: 50,
        flexDirection: "row",
    },
    endBtn: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "#EF4444",
        justifyContent: "center",
        alignItems: "center",
    },
});
