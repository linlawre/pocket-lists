import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Platform, ActionSheetIOS, Alert, Image } from 'react-native';
import { loadItems, saveItems } from '../storage/items';
import * as ImagePicker from 'expo-image-picker';

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const list = await loadItems();
    const found = list.find(i => i.id === id);
    setItem(found);
  }

  async function save() {
    const list = await loadItems();
    const updated = list.map(i => (i.id === id ? item : i));
    await saveItems(updated);

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions({
        options: ['OK'],
        title: 'Saved'
      });
    } else {
      Alert.alert('Saved', 'Your changes were saved');
    }
  }

  async function choosePhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images
    });

    if (!result.canceled) {
      setItem({ ...item, photoUri: result.assets[0].uri });
    }
  }

  if (!item) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{item.title}</Text>

      <TextInput
        style={{ borderWidth: 1, marginTop: 10, padding: 10, height: 120 }}
        multiline
        value={item.note}
        onChangeText={t => setItem({ ...item, note: t })}
      />

      <Button title="Save" onPress={save} />

      <Button title="Choose Photo" onPress={choosePhoto} />

      {item.photoUri && (
        <Image
          source={{ uri: item.photoUri }}
          style={{ width: '100%', height: 200, marginTop: 10 }}
        />
      )}
    </View>
  );
}
