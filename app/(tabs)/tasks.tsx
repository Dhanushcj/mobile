import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useState } from 'react';
import SearchBar from '../../src/components/SearchBar';
import { Ionicons } from '@expo/vector-icons';
import StyledButton from '../../src/components/StyledButton';

const initialTasks = {
  today: [
    { id: '1', title: 'Finish report for Q2', completed: false },
    { id: '2', title: 'Call the design agency', completed: true },
  ],
  upcoming: [
    { id: '3', title: 'Prepare presentation for Friday', completed: false },
    { id: '4', title: 'Review new user feedback', completed: false },
  ],
};

export default function TasksScreen() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleCompletion = (section: 'today' | 'upcoming', id: string) => {
    const newTasks = { ...tasks };
    const task = newTasks[section].find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
    setTasks(newTasks);
  };

  const renderTask = ({ item, section }: { item: { id: string; title: string; completed: boolean }, section: 'today' | 'upcoming' }) => (
    <Pressable style={styles.taskItem} onPress={() => toggleCompletion(section, item.id)}>
      <Ionicons
        name={item.completed ? 'checkbox' : 'square-outline'}
        size={24}
        color={item.completed ? '#6c47ff' : '#8e8e93'}
      />
      <Text style={[styles.taskTitle, item.completed && styles.completedTaskTitle]}>
        {item.title}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <SearchBar placeholder="Search tasks" />
      <StyledButton title="Add New Task" icon="add" style={{ marginBottom: 15 }} />
      <FlatList
        data={tasks.today}
        renderItem={({ item }) => renderTask({ item, section: 'today' })}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Today</Text>}
      />
      <FlatList
        data={tasks.upcoming}
        renderItem={({ item }) => renderTask({ item, section: 'upcoming' })}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Upcoming</Text>}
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
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskTitle: {
    fontSize: 16,
    color: 'white',
    marginLeft: 15,
  },
  completedTaskTitle: {
    textDecorationLine: 'line-through',
    color: '#8e8e93',
  },
});
