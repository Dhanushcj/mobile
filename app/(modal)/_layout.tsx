import { Stack, useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ModalLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1a1a',
        },
        headerTintColor: 'white',
        presentation: 'modal',
        headerLeft: () => (
          <Pressable onPress={() => router.back()} style={{ marginLeft: 15 }}>
            <Ionicons name="close-outline" size={28} color="white" />
          </Pressable>
        ),
      }}
    />
  );
}
