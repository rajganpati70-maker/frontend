import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/store/auth';

export default function ProfileSetup() {
  const { colors } = useTheme();
  const router = useRouter();
  const { setProfile } = useAuth();
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const valid = first.trim().length > 0;

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <Pressable style={[styles.avatar, { backgroundColor: colors.primary }]}>
        <Ionicons name="camera" size={36} color="#fff" />
      </Pressable>
      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        Enter your name and add a profile picture.
      </Text>

      <TextInput
        value={first}
        onChangeText={setFirst}
        placeholder="First name (required)"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text, borderColor: colors.divider }]}
      />
      <TextInput
        value={last}
        onChangeText={setLast}
        placeholder="Last name (optional)"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text, borderColor: colors.divider }]}
      />

      <Pressable
        disabled={!valid}
        onPress={() => {
          setProfile(`${first} ${last}`.trim());
          router.replace('/(main)');
        }}
        style={[styles.btn, { backgroundColor: valid ? colors.primary : colors.textMuted }]}
      >
        <Text style={styles.btnText}>START MESSAGING</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', padding: 24 },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  hint: { fontSize: 14, marginBottom: 24, textAlign: 'center' },
  input: {
    width: '100%',
    borderBottomWidth: 1,
    fontSize: 18,
    paddingVertical: 10,
    marginBottom: 16,
  },
  btn: { marginTop: 28, paddingVertical: 14, paddingHorizontal: 40, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },
});
