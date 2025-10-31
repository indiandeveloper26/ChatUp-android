// NotificationHandler.jsx
import React, { useEffect, useContext, useCallback } from "react";
import { ChatContext } from "../contexapi.jsx"; // adjust path
import { showNotification } from "./Notification.jsx"; // named import

export default function NotificationHandler() {

    console.log('calling')
    const { myUsername, socket } = useContext(ChatContext);

    const handleIncomingMessage = useCallback(

        (msg) => {
            console.log('mess inocmeing')
            if (!msg || !myUsername) return;

            // ✅ Sirf tab call hoga jab message aaye
            showNotification({
                name: msg.from || "Unknown User",
                message: msg.message || "New message received 💬",
                avatar: msg.avatar || "https://i.pravatar.cc/150?img=1",
            });


        },
        [myUsername]
    );

    useEffect(() => {
        if (!myUsername) return;

        socket.on("privateMessage", handleIncomingMessage);

        return () => socket.off("privateMessage", handleIncomingMessage);
    }, [myUsername, handleIncomingMessage]);

    return null; // ye component kuch render nahi karega
}






