import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { useTheme } from '@/theme/ThemeProvider';
import { calls, contacts } from '@/data/mock';

export default function Calls() {
  const { colors } = useTheme();
  const router = useRouter();
  const contactMap = Object.fromEntries(contacts.map((c) => [c.id, c]));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={calls}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => {
          const contact = contactMap[item.contactId];
          if (!contact) return null;
          const color = item.missed ? colors.danger : colors.textSecondary;
          return (
            <Pressable
              onPress={() => router.push(`/profile/${contact.id}` as never)}
              style={({ pressed }) => [
                styles.row,
                { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
              ]}
            >
              <Avatar name={contact.name} size={48} />
              <View style={styles.content}>
                <Text style={[styles.name, { color: item.missed ? colors.danger : colors.text }]}>
                  {contact.name}
                </Text>
                <View style={styles.meta}>
                  <Ionicons
                    name={item.incoming ? 'arrow-down' : 'arrow-up'}
                    size={14}
                    color={color}
                  />
                  <Text style={[styles.metaText, { color }]}>
                    {' '}{item.time}
                    {item.duration ? ` · ${item.duration}` : ''}
                  </Text>
                </View>
              </View>
              <Pressable style={styles.callBtn}>
                <Ionicons
                  name={item.video ? 'videocam' : 'call'}
                  size={22}
                  color={colors.primary}
                />
              </Pressable>
            </Pressable>
          );
        }}
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, backgroundColor: colors.divider, marginLeft: 76 }} />
        )}
      />
      <Pressable
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/(main)/contacts' as never)}
      >
        <Ionicons name="call" size={24} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  content: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '500' },
  meta: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  metaText: { fontSize: 13 },
  callBtn: { padding: 8 },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
