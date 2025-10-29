




























import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ChatContext } from '../component/contexapi.jsx';
import api from '../component/basaxiosapi.jsx';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const { setMyUsername, updatePremium } = useContext(ChatContext);

  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#000', // Pure black background
    },
    title: {
      fontSize: 34,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 32,
      alignSelf: 'center',
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: 16,
      marginBottom: 20,
    },
    input: {
      flex: 1,
      paddingVertical: Platform.OS === 'ios' ? 16 : 12,
      color: '#fff',
    },
    errorText: {
      color: '#ff5252',
      fontSize: 13,
      marginBottom: 8,
      marginLeft: 4,
    },
    button: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 8,
      borderWidth: 1.2,
      borderColor: '#fff',
    },
    buttonAlt: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      marginTop: 12,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 16,
    },
  });

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    const lowerUsername = username.toLowerCase();

    try {
      const { data } = await api.post('/log', {
        username: lowerUsername,
        password,
      });

      console.log(data)

      if (data.token) await AsyncStorage.setItem('tokenn', data.token);
      if (data.user?.username) {
        await AsyncStorage.setItem('username', data.user.username);
        setMyUsername(data.user.username);
      }

      if (data.userdata) {
        if (data.userdata.premiumExpiry) {
          await AsyncStorage.setItem('premiumExpiry', data.userdata.premiumExpiry);
        }
        if (data.userdata.isPremium !== undefined) {
          await AsyncStorage.setItem('isPremium', data.userdata.isPremium.toString());
          updatePremium(data.userdata.isPremium, data.userdata.premiumExpiry);
        }
      }

      Alert.alert('✅ Login Successful!');
      navigation.replace("MainTabs");
    } catch (err) {
      console.log(err);
      Alert.alert('❌ Invalid username or password');
    } finally {
      setLoading(false);
    }
  };


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* <Text style={styles.title}>Welcome Back 👋</Text> */}
        <Text style={styles.title}>Welcome  to login 👋</Text>
        {/* Username */}
        <View style={styles.inputWrapper}>
          <Icon
            name="account-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#aaa"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
            }}
          />
        </View>
        {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

        {/* Password */}
        <View style={styles.inputWrapper}>
          <Icon
            name="lock-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
            }}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Signup Button */}
        <TouchableOpacity
          style={[styles.button, styles.buttonAlt]}
          onPress={() => navigation.navigate('singup')}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;
