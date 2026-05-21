import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../../src/config/firebase';
import { Ionicons } from '@expo/vector-icons';

interface MailData {
  from: string;
  to: string;
  subject: string;
  body: string;
  read: boolean;
}

export default function MailDetailScreen() {
  const { id } = useLocalSearchParams();
  const [mail, setMail] = useState<MailData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!id) return;
    const docRef = doc(db, 'mail', id as string);
    const fetchMail = async () => {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const mailData = docSnap.data() as MailData;
        setMail(mailData);
        if (!mailData.read) {
          await updateDoc(docRef, { read: true });
        }
      } else {
        console.log('No such document!');
      }
      setLoading(false);
    };
    fetchMail();
  }, [id]);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />;
  }

  if (!mail) {
    return <View style={styles.container}><Text style={styles.errorText}>Mail not found</Text></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subject}>{mail.subject}</Text>
        <Text style={styles.from}>From: {mail.from}</Text>
      </View>
      <View style={styles.bodyContainer}>
        <Text style={styles.body}>{mail.body}</Text>
      </View>
      <Pressable style={styles.replyButton} onPress={() => router.push(`/(modal)/compose-mail?to=${mail.from}&subject=Re: ${mail.subject}`)}>
        <Ionicons name="arrow-undo-outline" size={24} color="white" />
        <Text style={styles.replyButtonText}>Reply</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1c1c1e',
    paddingBottom: 20,
  },
  subject: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  from: {
    fontSize: 16,
    color: '#8e8e93',
    marginTop: 10,
  },
  bodyContainer: {
    flex: 1,
  },
  body: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6c47ff',
    padding: 15,
    borderRadius: 10,
  },
  replyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
  errorText: {
    color: 'white',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
  }
});
