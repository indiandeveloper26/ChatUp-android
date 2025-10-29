// GeminiChatScreen.js
// React Native chat screen to talk to Gemini (backend proxy required)
// Replace `YOUR_BACKEND_API` with your server endpoint that calls Gemini API securely.

import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Image,
    ActivityIndicator,
    Animated,
} from 'react-native';
import api from './basaxiosapi';

// Simple helper to generate IDs
const uid = () => Math.random().toString(36).slice(2, 9);

export default function GeminiChatScreen() {
    const [messages, setMessages] = useState([
        { id: uid(), from: 'bot', text: 'Namaste! Main chatbot  assistant hoon — kya madad chahiye?', ts: Date.now() }
    ]);
    const [input, setInput] = useState('');
    const [sending, setSending] = useState(false);
    const flatRef = useRef(null);
    const typingAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (flatRef.current) {
            setTimeout(() => flatRef.current.scrollToEnd({ animated: true }), 50);
        }
    }, [messages]);

    useEffect(() => {
        if (sending) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(typingAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
                    Animated.timing(typingAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
                ])
            ).start();
        } else {
            typingAnim.stopAnimation();
            typingAnim.setValue(0);
        }
    }, [sending]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { id: uid(), from: 'user', text: input.trim(), ts: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setSending(true);

        try {
            const res = await api.post('/aibot', { text: input });
            // res.data.dta me bot ka message aa raha hai
            let botText = res.data.dta || 'Kuch error hua — dobara try karo.';
            // Remove extra quotes at start/end
            botText = botText.replace(/^"|"$/g, '');
            const botMsg = { id: uid(), from: 'bot', text: botText, ts: Date.now() };
            setMessages(prev => [...prev, botMsg]);
        } catch (err) {
            const errMsg = { id: uid(), from: 'bot', text: 'Server error. Check backend. ' + (err.message || ''), ts: Date.now() };
            setMessages(prev => [...prev, errMsg]);
        } finally {
            setSending(false);
        }
    };

    const quickReplies = [
        ''
    ];

    const renderItem = ({ item }) => {
        const isUser = item.from === 'user';
        return (
            <View style={[styles.row, isUser ? styles.rowRight : styles.rowLeft]}>
                {!isUser && <Image source={{ uri: 'https://placehold.co/48x48?text=G' }} style={styles.avatar} />}
                <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleBot]}>
                    <Text style={[styles.msgText, isUser ? styles.msgTextUser : styles.msgTextBot]}>{item.text}</Text>
                    <Text style={styles.ts}>{new Date(item.ts).toLocaleTimeString()}</Text>
                </View>
                {isUser && <View style={{ width: 36 }} />}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Gemini Chat</Text>
                <Text style={styles.headerSub}>AI assistant se seedha baat karein</Text>
            </View>

            <FlatList
                ref={flatRef}
                data={messages}
                keyExtractor={i => i.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 12, paddingBottom: 140 }}
            />

            <View style={styles.quickWrap}>
                {quickReplies.map(q => (
                    <TouchableOpacity
                        key={q}
                        style={styles.quick}
                        onPress={() => setInput(q)}>
                        <Text numberOfLines={1} style={styles.quickText}>{q}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={80}>
                <View style={styles.inputWrap}>
                    <TextInput
                        style={styles.input}
                        placeholder="Message likho..."
                        value={input}
                        onChangeText={setInput}
                        multiline
                    />

                    <TouchableOpacity onPress={sendMessage} style={styles.sendBtn} disabled={sending}>
                        {sending ? <ActivityIndicator /> : <Text style={styles.sendTxt}>Senfd</Text>}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>

            {sending && (
                <View style={styles.typingWrap} pointerEvents="none">
                    <Animated.View style={[styles.dot, { opacity: typingAnim }]} />
                    <Animated.View style={[styles.dot, { opacity: typingAnim }]} />
                    <Animated.View style={[styles.dot, { opacity: typingAnim }]} />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' },
    header: { paddingTop: 48, paddingBottom: 14, paddingHorizontal: 16, backgroundColor: '#0b1220', borderBottomWidth: 1, borderBottomColor: '#111827' },
    headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
    headerSub: { color: '#9ca3af', fontSize: 12, marginTop: 4 },
    row: { flexDirection: 'row', marginVertical: 6, alignItems: 'flex-end' },
    rowLeft: { justifyContent: 'flex-start' },
    rowRight: { justifyContent: 'flex-end' },
    avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
    bubble: { maxWidth: '78%', padding: 12, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6 },
    bubbleBot: { backgroundColor: '#0b1220', borderWidth: 1, borderColor: '#111827' },
    bubbleUser: { backgroundColor: '#06b6d4', borderBottomRightRadius: 4, borderBottomLeftRadius: 12 },
    msgText: { fontSize: 14, lineHeight: 20 },
    msgTextBot: { color: '#e5e7eb' },
    msgTextUser: { color: '#031019', fontWeight: '600' },
    ts: { fontSize: 10, color: '#94a3b8', marginTop: 6, alignSelf: 'flex-end' },

    inputWrap: { position: 'absolute', left: 12, right: 12, bottom: 18, flexDirection: 'row', alignItems: 'flex-end' },
    input: { flex: 1, minHeight: 44, maxHeight: 120, backgroundColor: '#071220', color: '#fff', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#0f172a' },
    sendBtn: { marginLeft: 8, backgroundColor: '#06b6d4', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, justifyContent: 'center' },
    sendTxt: { color: '#012027', fontWeight: '700' },
    quickWrap: { position: 'absolute', left: 12, right: 12, bottom: 82, flexDirection: 'row', gap: 8 },
    quick: { backgroundColor: '#071127', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, marginRight: 8, borderWidth: 1, borderColor: '#132235' },
    quickText: { color: '#9aa6b2', fontSize: 13 },
    typingWrap: { position: 'absolute', bottom: 110, left: 20, right: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#9ca3af', marginHorizontal: 6 },
});
