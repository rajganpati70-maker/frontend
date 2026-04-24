import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';

export default function NewChannel() {
  const { colors } = useTheme();
  const router = useRouter();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.row}>
        <Pressable style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Ionicons name="camera" size={28} color="#fff" />
        </Pressable>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Channel name"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.text, borderColor: colors.divider }]}
        />
      </View>
      <View style={{ padding: 16 }}>
        <TextInput
          value={desc}
          onChangeText={setDesc}
          placeholder="Description (optional)"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.desc, { color: colors.text, borderColor: colors.divider }]}
        />
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          You can provide an optional description for your channel.
        </Text>
      </View>
      <Pressable
        style={[styles.fab, { backgroundColor: name ? colors.primary : colors.textMuted }]}
        disabled={!name}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-forward" size={24} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  avatar: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, borderBottomWidth: 1, fontSize: 17, paddingVertical: 10 },
  desc: { borderBottomWidth: 1, fontSize: 15, paddingVertical: 10, minHeight: 80, textAlignVertical: 'top' },
  hint: { fontSize: 12, marginTop: 8 },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
