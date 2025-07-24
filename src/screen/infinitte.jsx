// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   ActivityIndicator,
//   StyleSheet,
// } from 'react-native';

// export default function InfiniteScrollScreen() {
//   const [users, setUsers] = useState([]);
//   const [page, setPage] = useState(1);
//   const [hasNextPage, setHasNextPage] = useState(true);
//   const [loading, setLoading] = useState(false);

//   const limit = 5;

//   const fetchData = async () => {
//     if (loading || !hasNextPage) return;

//     setLoading(true);

//     try {
//       const response = await fetch(
//         `http://10.68.142.92:4000/infinite?page=${page}&limit=${limit}`,
//         {
//           method: 'POST', // Tumhara API POST hai
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         }
//       );

//       const data = await response.json();

//       console.log(data)

//       if (response.ok) {
//         setUsers(prev => [...prev, ...data.users]);
//         setHasNextPage(page < data.totalPages);
//         setPage(prev => prev + 1);
//       } else {
//         console.log('API Error:', data);
//       }
//     } catch (error) {
//       console.log('Fetch error:', error);
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const renderItem = ({ item }) => (
//     <View style={styles.item}>
//       <Text style={styles.text}>{item.adduser}</Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={users}
//         renderItem={renderItem}
//         keyExtractor={(item, index) => item._id || index.toString()}
//         onEndReached={fetchData}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={loading ? <ActivityIndicator /> : null}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#fff' },
//   item: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderColor: '#ddd',
//   },
//   text: { fontSize: 18 },
// });












import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function InfiniteScrollScreen() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(false);

  const limit = 6;

//   const fetchData = async () => {
//     if (loading || !hasNextPage) return;

//     setLoading(true);

//     try {
//       const response = await fetch(
//         `http://10.68.142.92:4000/infinite?page=${page}&limit=${limit}`,
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         }
//       );

//       const data = await response.json();

//       console.log('Fetched:', data);

//       if (response.ok) {
//         // ✅ Avoid duplicate keys by using unique ID (_id)
//         const newUsers = data.users || [];

//         setUsers(prev => {
//           // ✅ Filter out duplicates if any
//           const existingIds = new Set(prev.map(u => u._id));
//           const filtered = newUsers.filter(u => !existingIds.has(u._id));
//           return [...prev, ...filtered];
//         });

//         setHasNextPage(page < data.totalPages);
//         setPage(prev => prev + 1);
//       } else {
//         console.log('API Error:', data);
//       }
//     } catch (error) {
//       console.log('Fetch error:', error);
//     }

//     setLoading(false);
//   };
const fetchData = async () => {
  if (loading || !hasNextPage) return;

  setLoading(true);

  try {
    const response = await fetch(
      `http://10.0.2.2:4000/infinite?page=${page}&limit=${limit}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }
    );

    const data = await response.json();
    console.log(data)

    if (response.ok) {
      setUsers(prev => {
        const ids = new Set(prev.map(u => u._id));
        const newItems = data.users.filter(u => !ids.has(u._id));
        return [...prev, ...newItems];
      });

      setHasNextPage(page < data.totalPages);
      setPage(prev => prev + 1);
    } else {
      console.log('API Error:', data);
    }
  } catch (error) {
    console.log('Fetch error:', error);
  }

  setLoading(false);
};

  useEffect(() => {
    fetchData();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.text}>{item.adduser}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={(item) => item._id} // ✅ always use unique ID
        onEndReached={fetchData}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  text: { fontSize: 18 },
});
