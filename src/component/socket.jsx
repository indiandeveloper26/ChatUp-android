import { io } from 'socket.io-client';

const socket = io('https://final-chat-sever-1-1.onrender.com', {
  transports: ['websocket'],
  autoConnect: false, // Important! Don't connect immediately
});

export default socket;


// https://final-chat-sever-1-1.onrender.com