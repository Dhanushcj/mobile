import { View, Text, StyleSheet, FlatList, Pressable, TextInput, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../src/config/firebase';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface User {
  id: string;
  email: string;
}

export default function NewChatScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const currentUser = auth.currentUser;

  useEffect(() => {
    const fetchUsers = async () => {
      if (!currentUser) return;
      const q = query(collection(db, 'users'), where('email', '!=', currentUser.email));
      const querySnapshot = await getDocs(q);
      const userList: User[] = [];
      querySnapshot.forEach((doc) => {
        userList.push({ id: doc.id, ...doc.data() } as User);
      });
      setUsers(userList);
      setLoading(false);
    };
    fetchUsers();
  }, [currentUser]);

  const handleCreateChat = async (user: User) => {
    if (!currentUser) return;
    const chatRef = await addDoc(collection(db, 'chats'), {
      participants: [currentUser.uid, user.id],
      createdAt: serverTimestamp(),
    });
    router.push(`/(tabs)/chat/${chatRef.id}?name=${user.email}`);
  };

  const filteredUsers = users.filter(user => 
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#8e8e93" />
        <TextInput
          style={styles.input}
          placeholder="Search for users..."
          placeholderTextColor="#8e8e93"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <FlatList
        data={filteredUsers}
        renderItem={({ item }) => (
          <Pressable style={styles.userItem} onPress={() => handleCreateChat(item)}>
            <Text style={styles.userEmail}>{item.email}</Text>
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    height: 40,
    color: 'white',
    fontSize: 16,
    marginLeft: 10,
  },
  userItem: {
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  userEmail: {
    color: 'white',
    fontSize: 16,
  },
});
