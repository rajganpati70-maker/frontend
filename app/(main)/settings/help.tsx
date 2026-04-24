import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Help() {
  const { colors } = useTheme();
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={styles.hero}>
        <Text style={[styles.title, { color: colors.text }]}>How can we help?</Text>
      </View>

      <SectionHeader title="Support" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="chatbubbles" iconColor="#3390ec" title="Ask a Volunteer" subtitle="Messaging @VolunteerSupport" />
        <SettingsRow icon="document-text" iconColor="#4dcd5e" title="FAQ" subtitle="Answers to common questions" />
        <SettingsRow icon="shield-checkmark" iconColor="#ab47bc" title="Privacy Policy" />
        <SettingsRow icon="bug" iconColor="#ef5350" title="Report a Bug" />
      </View>

      <SectionHeader title="Telegram Features" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="star" iconColor="#ffa726" title="Telegram Premium" subtitle="Upgrade to 4 GB file uploads, faster downloads, more" />
        <SettingsRow icon="videocam" iconColor="#3390ec" title="Video Calls" subtitle="HD video calls with picture-in-picture" />
        <SettingsRow icon="lock-closed" iconColor="#4dcd5e" title="Secret Chats" subtitle="End-to-end encrypted, self-destructing" />
        <SettingsRow icon="folder" iconColor="#26c6da" title="Chat Folders" subtitle="Organise chats into folders" />
      </View>

      <Text style={[styles.version, { color: colors.textMuted }]}>Telegram Clone · v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '700' },
  version: { textAlign: 'center', fontSize: 12, marginVertical: 24 },
});
