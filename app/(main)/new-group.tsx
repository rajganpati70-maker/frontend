import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { useTheme } from '@/theme/ThemeProvider';
import { contacts } from '@/data/mock';

export default function NewGroup() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.banner, { backgroundColor: colors.surface }]}>
        <Text style={{ color: colors.textSecondary }}>
          Whom would you like to add? ({selected.size}/{contacts.length})
        </Text>
      </View>
      <FlatList
        data={contacts}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => toggle(item.id)}
            style={({ pressed }) => [
              styles.row,
              { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
            ]}
          >
            <Avatar name={item.name} size={44} online={item.online} />
            <View style={styles.content}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                {item.online ? 'online' : item.lastSeen ?? `@${item.username}`}
              </Text>
            </View>
            <View
              style={[
                styles.check,
                { borderColor: colors.primary, backgroundColor: selected.has(item.id) ? colors.primary : 'transparent' },
              ]}
            >
              {selected.has(item.id) ? (
                <Ionicons name="checkmark" size={16} color="#fff" />
              ) : null}
            </View>
          </Pressable>
        )}
      />
      {selected.size > 0 ? (
        <Pressable
          style={[styles.fab, { backgroundColor: colors.primary }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-forward" size={24} color="#fff" />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  content: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '500' },
  sub: { fontSize: 13, marginTop: 2 },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
