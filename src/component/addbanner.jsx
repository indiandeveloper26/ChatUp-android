import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const AdsterraBanner = () => {
  const adHTML = `
    <!DOCTYPE html>
    <html>
      <head></head>
      <body>
        <div id="ad-container"></div>
        <script type="text/javascript">
          atOptions = {
            'key' : 'f4d38bf04a5d229f5658efbbba78a960',
            'format' : 'iframe',
            'height' : 60,
            'width' : 468,
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/f4d38bf04a5d229f5658efbbba78a960/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: adHTML }}
        style={{ height: 60, width: 468 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
  },
});

export default AdsterraBanner;
