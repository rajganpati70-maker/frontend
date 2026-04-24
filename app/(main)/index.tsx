import React, { useMemo, useState } from 'react';
import { View, FlatList, StyleSheet, Pressable, Text, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRouter } from 'expo-router';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import { ChatListItem } from '@/components/ChatListItem';
import { useChatStore } from '@/store/chats';
import { useTheme } from '@/theme/ThemeProvider';

const TABS: Array<{ key: string; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'personal', label: 'Personal' },
  { key: 'unread', label: 'Unread' },
  { key: 'groups', label: 'Groups' },
  { key: 'channels', label: 'Channels' },
];

export default function ChatsList() {
  const { colors } = useTheme();
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigationProp<Record<string, object | undefined>>>();
  const { chats, markRead, togglePin, toggleMute, archive } = useChatStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);

  const filtered = useMemo(() => {
    let list = chats;
    if (tab === 'personal') list = list.filter((c) => c.kind === 'private' || c.kind === 'saved' || c.kind === 'bot');
    if (tab === 'unread') list = list.filter((c) => c.unread > 0);
    if (tab === 'groups') list = list.filter((c) => c.kind === 'group');
    if (tab === 'channels') list = list.filter((c) => c.kind === 'channel');
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) => c.title.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q),
      );
    }
    return [...list].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  }, [chats, tab, query]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { backgroundColor: colors.headerBackground }]}>
        {searching ? (
          <>
            <Pressable onPress={() => { setSearching(false); setQuery(''); }} style={styles.iconBtn}>
              <Ionicons name="arrow-back" size={24} color={colors.headerText} />
            </Pressable>
            <TextInput
              autoFocus
              value={query}
              onChangeText={setQuery}
              placeholder="Search chats and messages"
              placeholderTextColor="rgba(255,255,255,0.7)"
              style={[styles.search, { color: colors.headerText }]}
            />
          </>
        ) : (
          <>
            <Pressable onPress={() => navigation.openDrawer()} style={styles.iconBtn}>
              <Ionicons name="menu" size={26} color={colors.headerText} />
            </Pressable>
            <Text style={[styles.title, { color: colors.headerText }]}>Telegram</Text>
            <View style={styles.right}>
              <Pressable onPress={() => setSearching(true)} style={styles.iconBtn}>
                <Ionicons name="search" size={22} color={colors.headerText} />
              </Pressable>
            </View>
          </>
        )}
      </View>

      <View style={[styles.tabs, { backgroundColor: colors.headerBackground }]}>
        {TABS.map((t) => (
          <Pressable
            key={t.key}
            onPress={() => setTab(t.key)}
            style={[
              styles.tab,
              tab === t.key && { borderBottomColor: '#fff' },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                { color: tab === t.key ? '#fff' : 'rgba(255,255,255,0.7)' },
              ]}
            >
              {t.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <ChatListItem
            chat={item}
            onPress={() => {
              markRead(item.id);
              router.push(`/chat/${item.id}` as never);
            }}
            onLongPress={() => togglePin(item.id)}
          />
        )}
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, backgroundColor: colors.divider, marginLeft: 80 }} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubble-ellipses-outline" size={64} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, marginTop: 12 }}>No chats</Text>
          </View>
        }
      />

      <Pressable
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/(main)/contacts' as never)}
      >
        <Ionicons name="create" size={26} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 44,
    paddingBottom: 8,
  },
  iconBtn: { padding: 8 },
  title: { fontSize: 20, fontWeight: '600', marginLeft: 8, flex: 1 },
  right: { flexDirection: 'row' },
  search: { flex: 1, fontSize: 16, paddingHorizontal: 4 },
  tabs: { flexDirection: 'row', paddingHorizontal: 8 },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: { fontSize: 14, fontWeight: '600' },
  empty: { alignItems: 'center', paddingTop: 80 },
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
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
});
