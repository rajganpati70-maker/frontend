import React from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { Avatar } from '@/components/Avatar';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/store/auth';

export default function Settings() {
  const { colors } = useTheme();
  const router = useRouter();
  const { name, username, phone, bio, signOut } = useAuth();

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.profile, { backgroundColor: colors.surface }]}>
        <Avatar name={name} size={88} />
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={[styles.phone, { color: colors.textSecondary }]}>{phone || 'No phone'}</Text>
        <Text style={[styles.username, { color: colors.primary }]}>@{username}</Text>
      </View>

      <SectionHeader title="Account" />
      <SettingsRow icon="person" iconColor="#3390ec" title="Edit Profile" subtitle={bio} onPress={() => router.push('/(main)/settings/edit-profile' as never)} />
      <SettingsRow icon="call" iconColor="#4dcd5e" title="Phone Number" value={phone || 'None'} onPress={() => router.push('/(main)/settings/edit-profile' as never)} />
      <SettingsRow icon="at" iconColor="#ff845e" title="Username" value={`@${username}`} onPress={() => router.push('/(main)/settings/edit-profile' as never)} />

      <SectionHeader title="Settings" />
      <SettingsRow icon="notifications" iconColor="#ef5350" title="Notifications and Sounds" onPress={() => router.push('/(main)/settings/notifications' as never)} />
      <SettingsRow icon="lock-closed" iconColor="#8e44ad" title="Privacy and Security" onPress={() => router.push('/(main)/settings/privacy' as never)} />
      <SettingsRow icon="cellular" iconColor="#4dcd5e" title="Data and Storage" onPress={() => router.push('/(main)/settings/data' as never)} />
      <SettingsRow icon="color-palette" iconColor="#3390ec" title="Appearance" onPress={() => router.push('/(main)/settings/appearance' as never)} />
      <SettingsRow icon="happy" iconColor="#ffa726" title="Stickers and Emoji" onPress={() => router.push('/(main)/settings/stickers' as never)} />
      <SettingsRow icon="chatbubbles" iconColor="#42a5f5" title="Chat Settings" onPress={() => router.push('/(main)/settings/chat' as never)} />
      <SettingsRow icon="folder" iconColor="#26c6da" title="Chat Folders" onPress={() => router.push('/(main)/settings/folders' as never)} />
      <SettingsRow icon="desktop" iconColor="#5c6bc0" title="Devices" onPress={() => router.push('/(main)/settings/devices' as never)} />
      <SettingsRow icon="language" iconColor="#66bb6a" title="Language" value="English" onPress={() => router.push('/(main)/settings/language' as never)} />

      <SectionHeader title="AI" />
      <SettingsRow icon="sparkles" iconColor="#8e44ad" title="AI Assistant" subtitle="Chat summaries, smart replies, translation" onPress={() => router.push('/(main)/settings/ai' as never)} />

      <SectionHeader title="Help" />
      <SettingsRow icon="help-circle" iconColor="#0097a7" title="Ask a Question" onPress={() => router.push('/(main)/settings/help' as never)} />
      <SettingsRow icon="document-text" iconColor="#78909c" title="Telegram FAQ" onPress={() => router.push('/(main)/settings/help' as never)} />
      <SettingsRow icon="shield-checkmark" iconColor="#4dcd5e" title="Privacy Policy" onPress={() => router.push('/(main)/settings/help' as never)} />

      <View style={{ height: 12 }} />
      <Pressable
        onPress={signOut}
        style={({ pressed }) => [
          styles.logout,
          { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
        ]}
      >
        <Ionicons name="log-out" size={20} color={colors.danger} />
        <Text style={[styles.logoutText, { color: colors.danger }]}>Log Out</Text>
      </Pressable>

      <Text style={[styles.version, { color: colors.textMuted }]}>Telegram Clone · v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  profile: { alignItems: 'center', paddingVertical: 24 },
  name: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  phone: { fontSize: 14, marginTop: 4 },
  username: { fontSize: 14, marginTop: 2 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  logoutText: { fontSize: 16, fontWeight: '500' },
  version: { textAlign: 'center', fontSize: 12, marginVertical: 20 },
});
