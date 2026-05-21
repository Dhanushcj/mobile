import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../src/config/firebase';
import StyledButton from '../../src/components/StyledButton';
import { Ionicons } from '@expo/vector-icons';

export default function ScheduleMeetingScreen() {
  const [title, setTitle] = useState('');
  const [participants, setParticipants] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const router = useRouter();
  const user = auth.currentUser;

  const handleSchedule = async () => {
    if (!title || !user) return;
    await addDoc(collection(db, 'meetings'), {
      title,
      participants: participants.split(',').map(p => p.trim()),
      date,
      time,
      createdBy: user.uid,
      createdAt: serverTimestamp(),
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Schedule a Meeting</Text>
      <TextInput
        style={styles.input}
        placeholder="Meeting Title"
        placeholderTextColor="#8e8e93"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Participants (comma-separated)"
        placeholderTextColor="#8e8e93"
        value={participants}
        onChangeText={setParticipants}
      />
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 10 }]}
          placeholder="Date (e.g., YYYY-MM-DD)"
          placeholderTextColor="#8e8e93"
          value={date}
          onChangeText={setDate}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Time (e.g., HH:MM AM/PM)"
          placeholderTextColor="#8e8e93"
          value={time}
          onChangeText={setTime}
        />
      </View>
      <StyledButton title="Schedule" onPress={handleSchedule} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1c1c1e',
    color: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
});
