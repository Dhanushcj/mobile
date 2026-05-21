import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MeetingRoomScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Ionicons name="time-outline" size={80} color="white" />
      <Text style={styles.title}>Waiting for the host to start the meeting...</Text>
      <Text style={styles.subtitle}>You will be admitted shortly.</Text>
      <Pressable style={styles.leaveButton} onPress={() => router.back()}>
        <Text style={styles.leaveButtonText}>Leave Meeting</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#8e8e93',
    textAlign: 'center',
    marginTop: 10,
  },
  leaveButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: '#ff3b30',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  leaveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
