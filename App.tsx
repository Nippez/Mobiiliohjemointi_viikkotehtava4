import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, FlatList, Pressable } from 'react-native';

interface Item {
id: string;
name: string;
completed: boolean;

}
const STORAGE_KEY = 'Todo_List';
export default function App () {
const [items, setItems] = useState<Item[]>([]);
const [input, setInput] = useState('');

useEffect(() => {
(async () => {
try {
const json = await AsyncStorage.getItem(STORAGE_KEY);
if (json) setItems(JSON.parse(json));
} catch (e) {
}
})();
}, []);

useEffect(() => {
AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}, [items]);

const addItem = () => {
  if (input.trim()) {
    setItems(prev => [
  ...prev,
  { id: Date.now().toString(), name: input.trim(), completed: false },
  ]);
    setInput('');
  }
};

const toggleItem = (id: string) => {
  setItems(prev =>
    prev.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    })
  );
};

return (
<View style={styles.container}>
  <Text style={styles.title}>Todo List</Text>
  <View style={styles.inputRow}>
  <TextInput
    style={styles.input}
    value={input}
    onChangeText={setInput}
    placeholder="Add item"
    />
  <Button title="Add" onPress={addItem} />
  </View>
    <FlatList 
      data={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
    <Pressable onPress={() => toggleItem(item.id)}>
      <View style={styles.rowFront}>
        <Text
          style={[ item.completed && styles.completed]}>
          {item.name}
        </Text>
      </View>
    </Pressable>
  )}
  />
</View>
);
};

const styles = StyleSheet.create({

container: {
  flex: 1,
  paddingTop: 60,
  paddingHorizontal: 16,
},
title: {
  fontSize: 24,
  fontWeight: 'bold',
  marginBottom: 16,
  textAlign: 'center',
},
rowFront: {
  borderBottomWidth: 1,
  borderColor: '#eee',
  padding: 16,
},
inputRow: {
  flexDirection: 'row',
  marginBottom: 16,
},
input: {
  flex: 1,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 4,
  padding: 8,
  marginRight: 8,
},
completed: {
  textDecorationLine: 'line-through',
  color: 'red',
},
});

