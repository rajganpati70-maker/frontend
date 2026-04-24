import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';

export default function Welcome() {
  const { colors } = useTheme();
  const router = useRouter();
  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <View style={styles.hero}>
        <View style={[styles.logo, { backgroundColor: colors.primary }]}>
          <Ionicons name="paper-plane" size={72} color="#fff" />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Telegram Clone</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>
          The world's fastest messaging app. It is free and secure.
        </Text>
      </View>
      <Pressable
        style={[styles.btn, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/(auth)/phone')}
      >
        <Text style={styles.btnText}>START MESSAGING</Text>
      </Pressable>
      <Pressable onPress={() => router.push('/(auth)/phone')}>
        <Text style={[styles.link, { color: colors.primary }]}>CONTINUE IN ENGLISH</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  hero: { alignItems: 'center', marginBottom: 48 },
  logo: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  sub: { fontSize: 15, textAlign: 'center', lineHeight: 22, maxWidth: 300 },
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 8,
    marginBottom: 20,
  },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },
  link: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
});
