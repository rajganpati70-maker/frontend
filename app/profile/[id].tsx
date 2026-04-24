import React from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';
import { contacts, chats } from '@/data/mock';

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const contact = contacts.find((c) => c.id === id);
  if (!contact) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <Text style={{ color: colors.text }}>Not found</Text>
      </View>
    );
  }
  const chat = chats.find((x) => x.contactId === contact.id);
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.hero, { backgroundColor: colors.primaryDark }]}>
        <Avatar name={contact.name} size={120} online={contact.online} />
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.sub}>{contact.online ? 'online' : contact.lastSeen ?? ''}</Text>
      </View>

      <View style={[styles.actions, { backgroundColor: colors.surface }]}>
        <Pressable
          style={styles.actionItem}
          onPress={() => {
            if (chat) router.push(`/chat/${chat.id}` as never);
          }}
        >
          <View style={[styles.actionIcon, { backgroundColor: colors.primary }]}>
            <Ionicons name="chatbubble-ellipses" size={22} color="#fff" />
          </View>
          <Text style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>Message</Text>
        </Pressable>
        <View style={styles.actionItem}>
          <View style={[styles.actionIcon, { backgroundColor: '#4dcd5e' }]}>
            <Ionicons name="call" size={22} color="#fff" />
          </View>
          <Text style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>Call</Text>
        </View>
        <View style={styles.actionItem}>
          <View style={[styles.actionIcon, { backgroundColor: '#ef5350' }]}>
            <Ionicons name="videocam" size={22} color="#fff" />
          </View>
          <Text style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>Video</Text>
        </View>
        <View style={styles.actionItem}>
          <View style={[styles.actionIcon, { backgroundColor: '#ab47bc' }]}>
            <Ionicons name="share-social" size={22} color="#fff" />
          </View>
          <Text style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>Share</Text>
        </View>
      </View>

      <SectionHeader title="Info" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="call" iconColor="#4dcd5e" title="Mobile" value={contact.phone} />
        <SettingsRow icon="at" iconColor="#ff845e" title="Username" value={`@${contact.username}`} />
        {contact.bio ? <SettingsRow icon="information-circle" iconColor="#3390ec" title="Bio" subtitle={contact.bio} /> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 28 },
  name: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 14 },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 14 },
  actionItem: { alignItems: 'center' },
  actionIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
