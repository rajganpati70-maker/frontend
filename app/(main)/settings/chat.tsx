import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function ChatSettings() {
  const { colors } = useTheme();
  const [enter, setEnter] = useState(false);
  const [stickers, setStickers] = useState(true);
  const [autocorrect, setAutocorrect] = useState(true);
  const [markRead, setMarkRead] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Messages" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Enter key to send" toggle={{ value: enter, onChange: setEnter }} />
        <SettingsRow title="Suggest stickers" toggle={{ value: stickers, onChange: setStickers }} />
        <SettingsRow title="Autocorrect" toggle={{ value: autocorrect, onChange: setAutocorrect }} />
        <SettingsRow title="Mark incoming as read" toggle={{ value: markRead, onChange: setMarkRead }} />
      </View>

      <SectionHeader title="Quick Reaction" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Double-tap reaction" value="❤️" />
      </View>

      <SectionHeader title="Chat Settings" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="text" iconColor="#3390ec" title="Text Size" value="Medium" />
        <SettingsRow icon="image" iconColor="#4dcd5e" title="Chat Wallpaper" />
        <SettingsRow icon="moon" iconColor="#5c6bc0" title="Auto-Night Mode" value="Off" />
      </View>
    </ScrollView>
  );
}
