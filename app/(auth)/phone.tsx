import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/store/auth';

export default function PhoneScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { setPhone } = useAuth();
  const [country, setCountry] = useState('India');
  const [code, setCode] = useState('+91');
  const [number, setNumber] = useState('');

  const valid = number.replace(/\s/g, '').length >= 7;

  return (
    <KeyboardAvoidingView
      style={[styles.wrap, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        Please confirm your country code and enter your phone number.
      </Text>

      <View style={[styles.field, { borderColor: colors.divider }]}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Country</Text>
        <TextInput
          value={country}
          onChangeText={setCountry}
          style={[styles.input, { color: colors.text }]}
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.field, styles.codeField, { borderColor: colors.divider }]}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Code</Text>
          <TextInput value={code} onChangeText={setCode} style={[styles.input, { color: colors.text }]} />
        </View>
        <View style={[styles.field, styles.numberField, { borderColor: colors.divider }]}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Phone number</Text>
          <TextInput
            value={number}
            onChangeText={setNumber}
            keyboardType="phone-pad"
            placeholder="98200 12345"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
      </View>

      <Pressable
        disabled={!valid}
        onPress={() => {
          setPhone(`${code} ${number}`);
          router.push('/(auth)/code');
        }}
        style={[styles.btn, { backgroundColor: valid ? colors.primary : colors.textMuted }]}
      >
        <Text style={styles.btnText}>NEXT</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 20 },
  hint: { fontSize: 14, marginBottom: 24, lineHeight: 20 },
  field: {
    borderBottomWidth: 1,
    paddingVertical: 6,
    marginBottom: 18,
  },
  label: { fontSize: 12, marginBottom: 4 },
  input: { fontSize: 18, paddingVertical: 6 },
  row: { flexDirection: 'row', gap: 12 },
  codeField: { width: 90 },
  numberField: { flex: 1 },
  btn: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },
});
