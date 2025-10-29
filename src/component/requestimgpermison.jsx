// // import {PermissionsAndroid, Platform} from 'react-native';

// // export async function requestMediaPermissions() {
// // try {
// //     const granted = await PermissionsAndroid.request(
// //       PermissionsAndroid.PERMISSIONS.CAMERA,
// //       {
// //         title: 'Cool Photo App Camera Permission',
// //         message:
// //           'Cool Photo App needs access to your camera ' +
// //           'so you can take awesome pictures.',
// //         buttonNeutral: 'Ask Me Later',
// //         buttonNegative: 'Cancel',
// //         buttonPositive: 'OK',
// //       },
// //     );
// //     if (granted === PermissionsAndroid.RESULTS.GRANTED) {
// //       console.log('You can use the camera');
// //     } else {
// //       console.log('Camera permission denied');
// //     }
// //   } catch (err) {
// //     console.warn(err);
// //   }
// // }













// import {PermissionsAndroid, Platform} from 'react-native';

// export async function requestMediaPermissions() {
//   try {
//     if (Platform.OS === 'android') {
//       let permissions = [];

//       if (Platform.Version >= 33) {
//         // Android 13 (API 33) ke liye
//         permissions = [
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//           PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
//           PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
//         ];
//       } else {
//         // Android 12- (API 32 aur niche) ke liye
//         permissions = [
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//           PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
//           PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
//         ];
//       }

//       const granted = await PermissionsAndroid.requestMultiple(permissions);

//       if (
//         granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED &&
//         (
//           granted[PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES] === PermissionsAndroid.RESULTS.GRANTED ||
//           granted[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] === PermissionsAndroid.RESULTS.GRANTED
//         )
//       ) {
//         console.log('✅ Camera & Images permission granted');
//         return true;
//       } else {
//         console.log('❌ Permission denied');
//         return false;
//       }
//     } else {
//       return true; // iOS ke liye Info.plist me permission set karna hota hai
//     }
//   } catch (err) {
//     console.warn(err);
//     return false;
//   }
// }

















import {PermissionsAndroid, Platform} from "react-native";

export async function requestImagePermission() {
try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Cool Photo App Camera Permission',
        message:
          'Cool Photo App needs access to your camera ' +
          'so you can take awesome pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can use the camera');
    } else {
      console.log('Camera permission denied');
    }
  } catch (err) {
    console.warn(err);
  }
}


