import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function DirectAdScreen() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://www.profitableratecpm.com/we92qd3ft?key=3fc571debec5f72885a789bd2e3ba2ce' }}
        style={{ flex: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
