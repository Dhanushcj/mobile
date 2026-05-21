import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import SearchBar from '../../src/components/SearchBar';
import { Link } from 'expo-router';

const chats = [
  { id: '1', name: 'Alice Johnson', lastMessage: 'See you tomorrow!', online: true, avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: '2', name: 'Design Team', lastMessage: 'Don't forget the meeting.', online: false, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '3', name: 'Bob Smith', lastMessage: 'Thanks!', online: true, avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
  { id: '4', name: 'Marketing Group', lastMessage: 'New campaign is live.', online: false, avatar: 'https://randomuser.me/api/portraits/women/33.jpg' },
];

export default function ChatsScreen() {
  return (
    <View style={styles.container}>
      <SearchBar placeholder="Search chats" />
      <FlatList
        data={chats}
        renderItem={({ item }) => (
          <Link href={{ pathname: `/(tabs)/chat/${item.id}`, params: { name: item.name } }} asChild>
            <Pressable style={styles.chatItem}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              {item.online && <View style={styles.onlineIndicator} />}
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.lastMessage}>{item.lastMessage}</Text>
              </View>
              <Text style={styles.time}>3:45 PM</Text>
            </Pressable>
          </Link>
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Recent Chats</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#000',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
    marginBottom: 10,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  lastMessage: {
    fontSize: 14,
    color: '#8e8e93',
  },
  time: {
    fontSize: 12,
    color: '#8e8e93',
    alignSelf: 'flex-start',
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#34c759',
    position: 'absolute',
    bottom: 15,
    left: 50,
    borderWidth: 2,
    borderColor: '#1c1c1e',
  },
});
