import React, { useEffect } from 'react';
import { AppState } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function AppStateRedirector({ children }) {
  const navigation = useNavigation();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        console.log('App is back to foreground!');
        // App वापस foreground में आया
        navigation.reset({
          index: 0,
          routes: [{ name: 'call' }],
        });
      }
    });

    return () => {
      subscription.remove();
    };
  }, [navigation]);

  return children;
}
