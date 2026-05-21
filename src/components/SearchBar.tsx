import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar(props: TextInputProps) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="#8e8e93" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholderTextColor="#8e8e93"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c2c2e',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    color: 'white',
    fontSize: 16,
  },
});
