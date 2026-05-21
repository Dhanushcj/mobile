import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../../src/config/firebase';
import StyledButton from '../../src/components/StyledButton';
import { Ionicons } from '@expo/vector-icons';

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
}

export default function MeetingsScreen() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const router = useRouter();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'meetings'), where('createdBy', '==', user.uid));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const meetingsList: Meeting[] = [];
      querySnapshot.forEach((doc) => {
        meetingsList.push({ id: doc.id, ...doc.data() } as Meeting);
      });
      setMeetings(meetingsList);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <View style={styles.container}>
      <StyledButton title="Schedule a Meeting" icon="add" onPress={() => router.push('/(modal)/schedule-meeting')} style={{ marginBottom: 20 }}/>
      <FlatList
        data={meetings}
        renderItem={({ item }) => (
          <View style={styles.meetingItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.dateTime}>{item.date} at {item.time}</Text>
            </View>
            <Pressable style={styles.joinButton} onPress={() => router.push('/meeting-room')}>
              <Text style={styles.joinButtonText}>Join</Text>
            </Pressable>
          </View>
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Upcoming Meetings</Text>}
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
  meetingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  dateTime: {
    fontSize: 14,
    color: '#8e8e93',
    marginTop: 5,
  },
  joinButton: {
    backgroundColor: '#6c47ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  joinButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
