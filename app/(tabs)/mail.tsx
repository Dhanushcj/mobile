import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../../src/config/firebase';
import { Ionicons } from '@expo/vector-icons';

interface Mail {
  id: string;
  from: string;
  subject: string;
  read: boolean;
}

export default function MailScreen() {
  const [mails, setMails] = useState<Mail[]>([]);
  const router = useRouter();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user?.email) return;
    const q = query(collection(db, 'mail'), where('to', '==', user.email));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const mailsList: Mail[] = [];
      querySnapshot.forEach((doc) => {
        mailsList.push({ id: doc.id, ...doc.data() } as Mail);
      });
      setMails(mailsList);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <View style={styles.container}>
      <Pressable style={styles.composeButton} onPress={() => router.push('/(modal)/compose-mail')}>
        <Ionicons name="create-outline" size={24} color="white" />
        <Text style={styles.composeButtonText}>Compose</Text>
      </Pressable>
      <FlatList
        data={mails}
        renderItem={({ item }) => (
          <Pressable style={styles.mailItem} onPress={() => router.push(`/mail/${item.id}`)}>
            <View style={[styles.readIndicator, item.read && styles.read]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.from}>{item.from}</Text>
              <Text style={styles.subject}>{item.subject}</Text>
            </View>
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Inbox</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  mailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  from: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  subject: {
    fontSize: 14,
    color: '#8e8e93',
    marginTop: 5,
  },
  readIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6c47ff',
    marginRight: 15,
  },
  read: {
    backgroundColor: 'transparent',
  },
  composeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6c47ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  composeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
});
