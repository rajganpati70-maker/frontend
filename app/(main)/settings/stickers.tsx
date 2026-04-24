import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';
import { stickerPacks } from '@/data/mock';

export default function StickersSettings() {
  const { colors } = useTheme();
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Suggest Stickers by Emoji" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Suggest Animated Emoji" toggle={{ value: true, onChange: () => {} }} />
        <SettingsRow title="Large Emoji" toggle={{ value: true, onChange: () => {} }} />
        <SettingsRow title="Loop Animated Stickers" toggle={{ value: true, onChange: () => {} }} />
      </View>

      <SectionHeader title="My Sticker Sets" />
      <View style={{ backgroundColor: colors.surface }}>
        {stickerPacks.map((p) => (
          <View key={p.id} style={styles.packRow}>
            <Text style={styles.packIcon}>{p.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 15 }}>{p.name}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                {p.stickers.length} stickers
              </Text>
            </View>
            <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>VIEW</Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Trending Stickers" />
      <View style={{ backgroundColor: colors.surface, padding: 12 }}>
        <Text style={{ color: colors.textSecondary }}>Pull to refresh for new stickers.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  packRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  packIcon: { fontSize: 28, marginRight: 12 },
});
