import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Drawer from 'expo-router/drawer';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/store/auth';
import { Avatar } from '@/components/Avatar';

export default function MainLayout() {
  const { colors } = useTheme();
  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.headerText,
        headerTitleStyle: { color: colors.headerText, fontWeight: '600' },
        sceneContainerStyle: { backgroundColor: colors.background },
        drawerStyle: { backgroundColor: colors.surface },
      }}
    >
      <Drawer.Screen name="index" options={{ title: 'Telegram' }} />
      <Drawer.Screen name="contacts" options={{ title: 'Contacts' }} />
      <Drawer.Screen name="calls" options={{ title: 'Calls' }} />
      <Drawer.Screen name="new-group" options={{ title: 'New Group' }} />
      <Drawer.Screen name="new-channel" options={{ title: 'New Channel' }} />
      <Drawer.Screen name="invite" options={{ title: 'Invite Friends' }} />
      <Drawer.Screen name="settings" options={{ title: 'Settings', headerShown: false }} />
    </Drawer>
  );
}

function DrawerContent(props: DrawerContentComponentProps) {
  const { colors, mode, setMode } = useTheme();
  const { name, username, phone } = useAuth();
  const router = useRouter();
  const isDark = mode === 'dark';

  const items: Array<{ icon: keyof typeof Ionicons.glyphMap; label: string; href: string }> = [
    { icon: 'person-add', label: 'New Group', href: '/(main)/new-group' },
    { icon: 'lock-closed', label: 'New Secret Chat', href: '/(main)/new-group' },
    { icon: 'megaphone', label: 'New Channel', href: '/(main)/new-channel' },
    { icon: 'people', label: 'Contacts', href: '/(main)/contacts' },
    { icon: 'call', label: 'Calls', href: '/(main)/calls' },
    { icon: 'bookmark', label: 'Saved Messages', href: '/chat/c_saved' },
    { icon: 'settings', label: 'Settings', href: '/(main)/settings' },
    { icon: 'sparkles', label: 'AI Assistant', href: '/chat/c_ai' },
    { icon: 'person-add-outline', label: 'Invite Friends', href: '/(main)/invite' },
    { icon: 'help-circle', label: 'Telegram Features', href: '/(main)/settings/help' },
  ];

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
      <View style={[styles.header, { backgroundColor: colors.primaryDark }]}>
        <Avatar name={name} size={64} />
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{name}</Text>
          <Text style={styles.headerSub}>{phone || `@${username}`}</Text>
        </View>
      </View>

      <ScrollView>
        {items.map((i) => (
          <Pressable
            key={i.label}
            onPress={() => {
              props.navigation.closeDrawer();
              router.push(i.href as never);
            }}
            style={({ pressed }) => [
              styles.item,
              { backgroundColor: pressed ? colors.surfaceAlt : 'transparent' },
            ]}
          >
            <Ionicons name={i.icon} size={22} color={colors.textSecondary} />
            <Text style={[styles.itemLabel, { color: colors.text }]}>{i.label}</Text>
          </Pressable>
        ))}

        <View style={[styles.item, { justifyContent: 'space-between' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.textSecondary} />
            <Text style={[styles.itemLabel, { color: colors.text }]}>Night Mode</Text>
          </View>
          <Switch value={isDark} onValueChange={(v) => setMode(v ? 'dark' : 'light')} />
        </View>
      </ScrollView>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 16, paddingTop: 24, paddingBottom: 20 },
  headerInfo: { marginTop: 12 },
  headerName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  headerSub: { color: '#cfd8dc', fontSize: 13, marginTop: 2 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  itemLabel: { fontSize: 15, marginLeft: 20 },
});
