import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useChatStore } from '@/store/chats';
import { useTheme } from '@/theme/ThemeProvider';
import { contacts } from '@/data/mock';

export default function ChatInfo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const chat = useChatStore((s) => s.chats.find((c) => c.id === id));
  const contactMap = Object.fromEntries(contacts.map((c) => [c.id, c]));
  if (!chat) return null;
  const c = chat.contactId ? contactMap[chat.contactId] : undefined;

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.hero, { backgroundColor: colors.primaryDark }]}>
        <Avatar name={chat.title} size={120} />
        <Text style={styles.name}>{chat.title}</Text>
        <Text style={styles.sub}>
          {chat.kind === 'private' && c ? (c.online ? 'online' : c.lastSeen) : chat.subtitle ?? chat.kind}
        </Text>
      </View>

      <View style={[styles.actions, { backgroundColor: colors.surface }]}>
        {[
          { icon: 'chatbubble-ellipses', label: 'Message' },
          { icon: 'call', label: 'Call' },
          { icon: 'videocam', label: 'Video' },
          { icon: 'notifications', label: 'Mute' },
        ].map((a) => (
          <View key={a.label} style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: colors.primary }]}>
              <Ionicons name={a.icon as keyof typeof Ionicons.glyphMap} size={22} color="#fff" />
            </View>
            <Text style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>{a.label}</Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Info" />
      <View style={{ backgroundColor: colors.surface }}>
        {c?.phone ? <SettingsRow icon="call" iconColor="#4dcd5e" title="Mobile" value={c.phone} /> : null}
        {c?.username ? <SettingsRow icon="at" iconColor="#ff845e" title="Username" value={`@${c.username}`} /> : null}
        {c?.bio ? <SettingsRow icon="information-circle" iconColor="#3390ec" title="Bio" subtitle={c.bio} /> : null}
        {chat.kind === 'group' || chat.kind === 'channel' ? (
          <SettingsRow icon="people" iconColor="#3390ec" title="Members" value={`${chat.members ?? 0}`} />
        ) : null}
      </View>

      <SectionHeader title="Shared" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="image" iconColor="#3390ec" title="Media" value="124" />
        <SettingsRow icon="document" iconColor="#ffa726" title="Files" value="12" />
        <SettingsRow icon="link" iconColor="#4dcd5e" title="Links" value="38" />
        <SettingsRow icon="musical-notes" iconColor="#ab47bc" title="Audio" value="6" />
      </View>

      <SectionHeader title="Notifications" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Notifications" value="Default" />
        <SettingsRow title="Sound" value="Default" />
      </View>

      <SectionHeader title="Danger zone" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="trash" iconColor="#ef5350" title="Delete chat" destructive />
        <SettingsRow icon="remove-circle" iconColor="#ef5350" title="Block user" destructive />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 28 },
  name: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 14 },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 14,
  },
  actionItem: { alignItems: 'center' },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
