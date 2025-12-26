import { io } from 'socket.io-client';

const socket = io('https://calculator-chatapp-server-v-4.onrender.com',
  // const socket = io('http://192.168.31.144:4000',

  {
    transports: ['websocket'],
    autoConnect: false, // We'll connect manually
  });

export default socket;



// // https://final-chat-sever-1-1.onrender.com

// http://192.168.31.144:4000
// https://chat-server-v-3-1.onrender.com
//
// /saveuser/login

// https://final-chat-sever-1-1.onrender.com/saveuser/login