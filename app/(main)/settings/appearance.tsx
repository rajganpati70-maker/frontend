import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

const ACCENTS = ['#3390ec', '#4dcd5e', '#e91e63', '#ff7043', '#ab47bc', '#42a5f5', '#ffa726', '#78909c'];

export default function Appearance() {
  const { colors, mode, setMode } = useTheme();
  const [fontSize, setFontSize] = useState('Medium');
  const [accent, setAccent] = useState(ACCENTS[0]);

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.preview, { backgroundColor: colors.chatBackground }]}>
        <View style={[styles.bubbleIn, { backgroundColor: colors.bubbleIn }]}>
          <Text style={{ color: colors.bubbleInText }}>Hi! Good morning ☀️</Text>
        </View>
        <View style={[styles.bubbleOut, { backgroundColor: colors.bubbleOut }]}>
          <Text style={{ color: colors.bubbleOutText }}>Morning! kaise ho 🙂</Text>
        </View>
      </View>

      <SectionHeader title="Color Theme" />
      <View style={{ backgroundColor: colors.surface, flexDirection: 'row', justifyContent: 'space-around', padding: 14 }}>
        {(['system', 'light', 'dark'] as const).map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[
              styles.themeCard,
              { borderColor: mode === m ? colors.primary : colors.divider },
            ]}
          >
            <Ionicons name={m === 'light' ? 'sunny' : m === 'dark' ? 'moon' : 'contrast'} size={26} color={colors.text} />
            <Text style={{ color: colors.text, marginTop: 6, textTransform: 'capitalize' }}>{m}</Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Accent Color" />
      <View style={[styles.accentRow, { backgroundColor: colors.surface }]}>
        {ACCENTS.map((c) => (
          <Pressable
            key={c}
            onPress={() => setAccent(c)}
            style={[styles.accent, { backgroundColor: c, borderColor: accent === c ? colors.text : 'transparent' }]}
          >
            {accent === c ? <Ionicons name="checkmark" size={18} color="#fff" /> : null}
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Text Size" />
      <View style={{ backgroundColor: colors.surface }}>
        {['Small', 'Medium', 'Large', 'Huge'].map((s) => (
          <SettingsRow
            key={s}
            title={s}
            right={fontSize === s ? <Ionicons name="checkmark" size={20} color={colors.primary} /> : null}
            onPress={() => setFontSize(s)}
          />
        ))}
      </View>

      <SectionHeader title="Chat Background" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="image" iconColor="#3390ec" title="Change Wallpaper" onPress={() => {}} />
        <SettingsRow icon="refresh" iconColor="#78909c" title="Reset to Default" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  preview: { padding: 16, alignItems: 'stretch' },
  bubbleIn: { alignSelf: 'flex-start', padding: 10, borderRadius: 12, marginVertical: 4, maxWidth: '78%' },
  bubbleOut: { alignSelf: 'flex-end', padding: 10, borderRadius: 12, marginVertical: 4, maxWidth: '78%' },
  themeCard: {
    flex: 1,
    marginHorizontal: 6,
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  accentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 10,
  },
  accent: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
});
