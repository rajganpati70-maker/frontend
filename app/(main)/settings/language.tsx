import React, { useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

const LANGUAGES = [
  { code: 'en', label: 'English', sub: 'English' },
  { code: 'hi', label: 'हिन्दी', sub: 'Hindi' },
  { code: 'es', label: 'Español', sub: 'Spanish' },
  { code: 'fr', label: 'Français', sub: 'French' },
  { code: 'de', label: 'Deutsch', sub: 'German' },
  { code: 'ru', label: 'Русский', sub: 'Russian' },
  { code: 'ar', label: 'العربية', sub: 'Arabic' },
  { code: 'zh', label: '中文', sub: 'Chinese' },
  { code: 'ja', label: '日本語', sub: 'Japanese' },
  { code: 'pt', label: 'Português', sub: 'Portuguese' },
];

export default function Language() {
  const { colors } = useTheme();
  const [lang, setLang] = useState('en');
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Language" />
      <View style={{ backgroundColor: colors.surface }}>
        {LANGUAGES.map((l) => (
          <SettingsRow
            key={l.code}
            title={l.label}
            subtitle={l.sub}
            right={lang === l.code ? <Ionicons name="checkmark" size={20} color={colors.primary} /> : null}
            onPress={() => setLang(l.code)}
          />
        ))}
      </View>
      <Text style={{ padding: 16, color: colors.textSecondary, fontSize: 12 }}>
        Telegram Clone interface translations are community driven.
      </Text>
    </ScrollView>
  );
}
