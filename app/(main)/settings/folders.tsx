import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Folders() {
  const { colors } = useTheme();
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={{ padding: 16 }}>
        <Text style={{ color: colors.textSecondary }}>
          Create folders for different groups of chats and quickly switch between them.
        </Text>
      </View>

      <SectionHeader title="Folders" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="chatbubbles" iconColor="#3390ec" title="All Chats" subtitle="Default" onPress={() => {}} />
        <SettingsRow icon="person" iconColor="#4dcd5e" title="Personal" subtitle="Private chats" onPress={() => {}} />
        <SettingsRow icon="briefcase" iconColor="#ffa726" title="Work" subtitle="Project X, Office HQ" onPress={() => {}} />
        <SettingsRow icon="add-circle" iconColor="#ab47bc" title="Create New Folder" onPress={() => {}} />
      </View>

      <SectionHeader title="Recommended" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="happy" iconColor="#42a5f5" title="Bots" onPress={() => {}} />
        <SettingsRow icon="megaphone" iconColor="#ab47bc" title="Channels" onPress={() => {}} />
        <SettingsRow icon="people" iconColor="#ff845e" title="Groups" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
