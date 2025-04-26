// utils/api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://chat-server-v-3-1.onrender.com', // tumhara base urlk
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
//  http://192.168.31.144:4000
// https://final-chat-sever-1-1.onrender.com
// 🔐 Auto set token from AsyncStorage before every request
// api.interceptors.request.use(
//   async (config) => {
//     const token = await AsyncStorage.getItem('token'); // ya username, jo bhi ho
//     if (token) {
//       config.headers['Authorization'] = `Bearer ${token}`; // ya custom header
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// 💥 Error handling globally
api.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error?.response || error.message);
    return Promise.reject(error);
  }
);

export default api;
