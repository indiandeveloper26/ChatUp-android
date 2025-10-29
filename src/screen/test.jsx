import React, { useLayoutEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';

export default function MyScreen() {
  const navigation = useNavigation();
  

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity
          style={{ marginLeft: 15 }}
          onPress={() => {
            console.log('👈 Custom Header Back!');
            navigation.reset({
              index: 0,
              routes: [{ name: 'call' }],
            });
          }}
        >
          <Icon name="arrowleft" size={24} color="#000" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>😎 My Screen with Custom Header Back</Text>
    </View>
  );
}
