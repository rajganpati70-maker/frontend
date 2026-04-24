import React from 'react';
import { View, Text, StyleSheet, Pressable, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';

export default function Invite() {
  const { colors } = useTheme();
  const invite = 'Join me on Telegram Clone! https://t.me/tgclone-invite-xxxx';
  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <Ionicons name="share-social" size={80} color={colors.primary} />
      <Text style={[styles.title, { color: colors.text }]}>Invite friends</Text>
      <Text style={[styles.sub, { color: colors.textSecondary }]}>
        Share your invite link with your friends to get them onboard.
      </Text>
      <View style={[styles.link, { backgroundColor: colors.surfaceAlt }]}>
        <Text style={{ color: colors.text }} numberOfLines={1}>
          {invite}
        </Text>
      </View>
      <Pressable
        onPress={() => Share.share({ message: invite })}
        style={[styles.btn, { backgroundColor: colors.primary }]}
      >
        <Text style={styles.btnText}>SHARE LINK</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '700', marginTop: 20 },
  sub: { fontSize: 14, textAlign: 'center', marginTop: 10, maxWidth: 300 },
  link: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 28,
    width: '100%',
  },
  btn: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
  },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },
});
