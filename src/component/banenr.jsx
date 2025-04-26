// import React, { useEffect, useState } from 'react';
// import { Button, Platform, StatusBar } from 'react-native';
// import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

// const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy';

// const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
//   keywords: ['fashion', 'clothing'],
// });

// function banner() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
//       setLoaded(true);
//     });

//     const unsubscribeOpened = interstitial.addAdEventListener(AdEventType.OPENED, () => {
//       if (Platform.OS === 'ios') {
//         // Prevent the close button from being unreachable by hiding the status bar on iOS
//         StatusBar.setHidden(true);
//       }
//     });

//     const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
//       if (Platform.OS === 'ios') {
//         StatusBar.setHidden(false);
//       }
//     });

//     // Start loading the interstitial straight away
//     interstitial.load();

//     // Unsubscribe from events on unmount
//     return () => {
//       unsubscribeLoaded();
//       unsubscribeOpened();
//       unsubscribeClosed();
//     };
//   }, []);

//   // No advert ready to show yet
//   if (!loaded) {
//     return null;
//   }

 
  

//   return (
//     <Button
//       title="Show Interstitial"
//       onPress={() => {
//         interstitial.show();
//       }}
//     />
//   );
// }


// export default banner

import React, { useEffect, useState } from 'react';
import { Platform, StatusBar } from 'react-native';
import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

// const adUnitId =  TestIds.INTERSTITIAL 
const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-2106548992086389/5387510277';


const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
  keywords: ['fashion', 'clothing'],
});

function Banner() {
  useEffect(() => {
    const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      interstitial.show(); // ✅ Show ad as soon as it's loaded
    });

    const unsubscribeOpened = interstitial.addAdEventListener(AdEventType.OPENED, () => {
      if (Platform.OS === 'ios') {
        StatusBar.setHidden(true);
      }
    });

    const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      if (Platform.OS === 'ios') {
        StatusBar.setHidden(false);
      }
    });

    // Start loading ad
    interstitial.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeOpened();
      unsubscribeClosed();
    };
  }, []);

  return null; // ❌ No need for button or view unless you want a fallback
}

export default Banner;
