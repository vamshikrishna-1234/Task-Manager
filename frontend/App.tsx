import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity, useColorScheme } from 'react-native';
import axios from 'axios';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

 // Change if using physical device
const backendUrl = 'http://192.168.1.2:8000';

  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${backendUrl}/tasks`);
      setTasks(res.data);
    } catch (err) {
      console.log('Error fetching tasks:', err);
    }
  };

  const addTask = async () => {
    if (!task.trim()) return;
    try {
      await axios.post(`${backendUrl}/tasks`, { title: task });
      setTask('');
      fetchTasks();
    } catch (err) {
      console.log('Error adding task:', err);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await axios.delete(`${backendUrl}/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log('Error deleting task:', err);
    }
  };

  const toggleTaskCompletion = async (id: number) => {
    try {
      await axios.put(`${backendUrl}/tasks/${id}/toggle`);
      fetchTasks();
    } catch (err) {
      console.log('Error toggling task:', err);
    }
  };

  const renderItem = ({ item }: { item: Task }) => (
    <View style={[styles.task, isDarkMode && styles.taskDark]}>
      <TouchableOpacity onPress={() => toggleTaskCompletion(item.id)} style={styles.taskTextWrapper}>
        <Text style={[styles.taskText, item.completed && styles.completed, isDarkMode && styles.textWhite]}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteBtn}>🗑</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <Text style={[styles.heading, isDarkMode && styles.textWhite]}>Task Manager</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, isDarkMode && styles.inputDark]}
          placeholder="Enter task..."
          placeholderTextColor={isDarkMode ? '#aaa' : '#555'}
          value={task}
          onChangeText={setTask}
        />
        <Button title="Add" onPress={addTask} />
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 50,
    backgroundColor: '#ffffff',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginRight: 8,
    color: '#000',
    backgroundColor: '#fff',
  },
  inputDark: {
    backgroundColor: '#1f1f1f',
    borderColor: '#444',
    color: '#fff',
  },
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    marginBottom: 10,
  },
  taskDark: {
    backgroundColor: '#1f1f1f',
  },
  taskTextWrapper: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  textWhite: {
    color: '#fff',
  },
  deleteBtn: {
    fontSize: 18,
    marginLeft: 12,
    color: 'red',
  },
});
