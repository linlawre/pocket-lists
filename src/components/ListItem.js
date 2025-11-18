// src/components/ListItem.js
import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import PropTypes from 'prop-types';
import { useTheme } from '@react-navigation/native';

export default function ListItem({ item, onPress, onToggleDone, onDelete }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { borderBottomColor: colors.border, backgroundColor: colors.card }]}>
      {/* Checkbox */}
      <Pressable
        onPress={() => onToggleDone(item.id)}
        style={[styles.checkbox, item.done && { backgroundColor: colors.primary, borderColor: colors.primary }]}
      >
        {item.done && <Text style={[styles.checkMark, { color: colors.background }]}>✓</Text>}
      </Pressable>

      {/* Title & Note */}
      <Pressable onPress={() => onPress(item)} style={styles.mid}>
        <Text style={[styles.title, { color: item.done ? colors.text + '88' : colors.text }, item.done && styles.titleDone]}>
          {item.title}
        </Text>
        {!!item.note && <Text style={[styles.note, { color: colors.text + '88' }]}>{item.note}</Text>}
      </Pressable>

      {/* Thumbnail */}
      {item.photoUri && <Image source={{ uri: item.photoUri }} style={styles.thumb} />}

      {/* Delete button */}
      <Pressable
        onPress={() => onDelete(item.id)}
        style={styles.deleteBtn}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

ListItem.propTypes = {
  item: PropTypes.object.isRequired,
  onPress: PropTypes.func.isRequired,
  onToggleDone: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  checkbox: { width: 28, height: 28, borderRadius: 6, borderWidth: 1, borderColor: '#888', alignItems: 'center', justifyContent: 'center' },
  checkMark: { fontWeight: '700' },
  mid: { flex: 1, paddingHorizontal: 8 },
  title: { fontSize: 16 },
  titleDone: { textDecorationLine: 'line-through' },
  note: { fontSize: 12 },
  thumb: { width: 48, height: 48, borderRadius: 6, marginLeft: 8 },
  deleteBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: 'red', borderRadius: 4, marginLeft: 8 },
  deleteText: { color: 'white', fontWeight: '600' },
});
