import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { useTheme } from '@/theme/ThemeProvider';
import { contacts, chats as initialChats } from '@/data/mock';

export default function Contacts() {
  const { colors } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return contacts
      .filter((c) => c.name.toLowerCase().includes(q) || c.username.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof contacts> = {};
    for (const c of filtered) {
      const letter = c.name.charAt(0).toUpperCase();
      map[letter] = map[letter] ?? [];
      map[letter].push(c);
    }
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ padding: 12, backgroundColor: colors.surface }}>
        <View style={[styles.search, { backgroundColor: colors.surfaceAlt }]}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search contacts"
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>
      </View>
      <FlatList
        data={grouped}
        keyExtractor={([l]) => l}
        renderItem={({ item: [letter, list] }) => (
          <View>
            <View style={[styles.section, { backgroundColor: colors.background }]}>
              <Text style={[styles.sectionText, { color: colors.textSecondary }]}>{letter}</Text>
            </View>
            {list.map((c) => (
              <Pressable
                key={c.id}
                style={({ pressed }) => [
                  styles.row,
                  { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
                ]}
                onPress={() => {
                  const existing = initialChats.find((x) => x.contactId === c.id);
                  if (existing) router.push(`/chat/${existing.id}` as never);
                  else router.push(`/profile/${c.id}` as never);
                }}
              >
                <Avatar name={c.name} size={44} online={c.online} />
                <View style={styles.rowContent}>
                  <Text style={[styles.name, { color: colors.text }]}>{c.name}</Text>
                  <Text style={[styles.meta, { color: colors.textSecondary }]}>
                    {c.online ? 'online' : c.lastSeen ?? `@${c.username}`}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, paddingVertical: 2 },
  section: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4 },
  sectionText: { fontSize: 13, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  rowContent: { marginLeft: 12, flex: 1 },
  name: { fontSize: 15, fontWeight: '500' },
  meta: { fontSize: 13, marginTop: 2 },
});
