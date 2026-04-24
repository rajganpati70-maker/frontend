import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/store/auth';

export default function CodeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { phone, signIn } = useAuth();
  const [code, setCode] = useState('');

  const onSubmit = () => {
    if (code.length >= 4) {
      signIn();
      router.replace('/(auth)/profile');
    }
  };

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primary }]}>
        <Ionicons name="chatbubble-ellipses" size={56} color="#fff" />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{phone || '+91 · · ·'}</Text>
      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        We have sent you an SMS with the code.
      </Text>

      <TextInput
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="Code"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text, borderColor: colors.divider }]}
      />

      <Pressable
        onPress={onSubmit}
        style={[styles.btn, { backgroundColor: code.length >= 4 ? colors.primary : colors.textMuted }]}
      >
        <Text style={styles.btnText}>NEXT</Text>
      </Pressable>

      <Text style={[styles.resend, { color: colors.textSecondary }]}>
        Haven't received the code?
      </Text>
      <Pressable>
        <Text style={[styles.resendLink, { color: colors.primary }]}>Resend code</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', padding: 24 },
  iconWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
  hint: { fontSize: 14, marginBottom: 28, textAlign: 'center' },
  input: {
    borderBottomWidth: 1,
    width: '100%',
    fontSize: 22,
    textAlign: 'center',
    paddingVertical: 12,
    letterSpacing: 16,
  },
  btn: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 64,
    borderRadius: 8,
  },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },
  resend: { marginTop: 40, fontSize: 14 },
  resendLink: { marginTop: 8, fontSize: 14, fontWeight: '600' },
});
