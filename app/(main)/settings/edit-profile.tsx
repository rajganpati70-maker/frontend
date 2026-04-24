import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { SectionHeader } from '@/components/SectionHeader';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';

export default function EditProfile() {
  const { colors } = useTheme();
  const router = useRouter();
  const { name, bio, username, setProfile } = useAuth();
  const [n, setN] = useState(name);
  const [b, setB] = useState(bio);
  const [u, setU] = useState(username);

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={styles.avatarWrap}>
          <Avatar name={n || 'You'} size={96} />
          <View style={[styles.cameraBadge, { backgroundColor: colors.primary }]}>
            <Ionicons name="camera" size={16} color="#fff" />
          </View>
        </View>
      </View>

      <SectionHeader title="Name" />
      <View style={[styles.fieldWrap, { backgroundColor: colors.surface }]}>
        <TextInput
          value={n}
          onChangeText={setN}
          placeholder="Your name"
          placeholderTextColor={colors.textMuted}
          style={[styles.field, { color: colors.text }]}
        />
      </View>

      <SectionHeader title="Username" />
      <View style={[styles.fieldWrap, { backgroundColor: colors.surface }]}>
        <TextInput
          value={u}
          onChangeText={setU}
          placeholder="username"
          placeholderTextColor={colors.textMuted}
          style={[styles.field, { color: colors.text }]}
        />
      </View>

      <SectionHeader title="Bio" />
      <View style={[styles.fieldWrap, { backgroundColor: colors.surface }]}>
        <TextInput
          value={b}
          onChangeText={setB}
          placeholder="Write a few words about yourself"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.field, { color: colors.text, minHeight: 60 }]}
        />
      </View>
      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        Any details such as age, occupation, or city.
      </Text>

      <Pressable
        onPress={() => {
          setProfile(n, u, b);
          router.back();
        }}
        style={[styles.btn, { backgroundColor: colors.primary }]}
      >
        <Text style={styles.btnText}>SAVE</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', paddingVertical: 24 },
  avatarWrap: { position: 'relative' },
  cameraBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  fieldWrap: { paddingHorizontal: 16, paddingVertical: 8 },
  field: { fontSize: 16, paddingVertical: 10 },
  hint: { fontSize: 12, paddingHorizontal: 16, marginTop: 6 },
  btn: { margin: 16, paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});
