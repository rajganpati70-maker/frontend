import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function AISettings() {
  const { colors } = useTheme();
  const [smartReplies, setSmartReplies] = useState(true);
  const [translate, setTranslate] = useState(true);
  const [summary, setSummary] = useState(true);
  const [key, setKey] = useState('');

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="AI Features" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Smart Replies" subtitle="Suggest replies in chats" toggle={{ value: smartReplies, onChange: setSmartReplies }} />
        <SettingsRow title="Auto Translate" subtitle="Translate foreign language messages" toggle={{ value: translate, onChange: setTranslate }} />
        <SettingsRow title="Chat Summaries" subtitle="Summarise long unread threads" toggle={{ value: summary, onChange: setSummary }} />
      </View>

      <SectionHeader title="Model" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Provider" value="Built-in" />
        <SettingsRow title="Model" value="tgclone-mini" />
      </View>

      <SectionHeader title="Bring your own key" />
      <View style={[styles.keyWrap, { backgroundColor: colors.surface }]}>
        <TextInput
          value={key}
          onChangeText={setKey}
          placeholder="Paste OpenAI / Anthropic key"
          placeholderTextColor={colors.textMuted}
          secureTextEntry
          style={[styles.keyInput, { color: colors.text, borderColor: colors.divider }]}
        />
      </View>
      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        Keys are stored locally. Wire `store/chats.ts` → `buildAiReply` to your provider.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  keyWrap: { padding: 16 },
  keyInput: { borderBottomWidth: 1, fontSize: 15, paddingVertical: 10 },
  hint: { padding: 16, fontSize: 12 },
});
