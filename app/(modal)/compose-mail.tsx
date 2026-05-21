import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../src/config/firebase';
import StyledButton from '../../src/components/StyledButton';

export default function ComposeMailScreen() {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const router = useRouter();
  const user = auth.currentUser;

  const handleSend = async () => {
    if (!recipient || !subject || !body || !user) return;
    await addDoc(collection(db, 'mail'), {
      to: recipient,
      from: user.email,
      subject,
      body,
      createdAt: serverTimestamp(),
      read: false,
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compose Mail</Text>
      <TextInput
        style={styles.input}
        placeholder="To"
        placeholderTextColor="#8e8e93"
        value={recipient}
        onChangeText={setRecipient}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Subject"
        placeholderTextColor="#8e8e93"
        value={subject}
        onChangeText={setSubject}
      />
      <TextInput
        style={[styles.input, styles.bodyInput]}
        placeholder="Body"
        placeholderTextColor="#8e8e93"
        value={body}
        onChangeText={setBody}
        multiline
      />
      <StyledButton title="Send" onPress={handleSend} />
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
  bodyInput: {
    height: 200,
    textAlignVertical: 'top',
  },
});
