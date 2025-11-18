import React, { useEffect, useState, useLayoutEffect } from 'react';
import { View, TextInput, Pressable, FlatList, RefreshControl, Text } from 'react-native';
import { loadItems, saveItems } from '../storage/items';
import ListItem from '../components/ListItem';

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => navigation.navigate('Settings')}
          style={{ marginRight: 12, padding: 6 }}
        >
          <Text style={{ fontSize: 18 }}>⚙️</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await loadItems();
    setItems(data);
  }

  async function addItem() {
    const t = text.trim();
    if (t.length < 2 || t.length > 40) return;

    const newItem = {
      id: Date.now().toString(),
      title: t,
      done: false,
      note: '',
      photoUri: null
    };

    const updated = [...items, newItem];
    setItems(updated);
    saveItems(updated);
    setText('');
  }

  function deleteItem(item) {
    const updated = items.filter(i => i.id !== item.id);
    setItems(updated);
    saveItems(updated);
  }

  function toggleDone(item) {
    const updated = items.map(i =>
      i.id === item.id ? { ...i, done: !i.done } : i
    );
    setItems(updated);
    saveItems(updated);
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Add item..."
          style={{
            flex: 1,
            borderWidth: 1,
            borderRadius: 8,
            padding: 10,
            marginRight: 8,
          }}
        />
        <Pressable
          onPress={addItem}
          style={{
            backgroundColor: 'skyblue',
            padding: 14,
            borderRadius: 8,
            justifyContent: 'center'
          }}>
          <Text style={{ fontWeight: 'bold' }}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={i => i.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={load} />
        }
        renderItem={({ item }) => (
          <ListItem
            item={item}
            onPress={(i) => navigation.navigate('Details', { id: i.id })}
            onToggleDone={toggleDone}
            onDelete={deleteItem}
          />
        )}
      />
    </View>
  );
}
