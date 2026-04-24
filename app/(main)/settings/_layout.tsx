import { Stack } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';

export default function SettingsLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.headerText,
        headerTitleStyle: { color: colors.headerText, fontWeight: '600' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Settings' }} />
      <Stack.Screen name="edit-profile" options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications and Sounds' }} />
      <Stack.Screen name="privacy" options={{ title: 'Privacy and Security' }} />
      <Stack.Screen name="data" options={{ title: 'Data and Storage' }} />
      <Stack.Screen name="appearance" options={{ title: 'Appearance' }} />
      <Stack.Screen name="language" options={{ title: 'Language' }} />
      <Stack.Screen name="stickers" options={{ title: 'Stickers and Emoji' }} />
      <Stack.Screen name="devices" options={{ title: 'Devices' }} />
      <Stack.Screen name="folders" options={{ title: 'Chat Folders' }} />
      <Stack.Screen name="chat" options={{ title: 'Chat Settings' }} />
      <Stack.Screen name="help" options={{ title: 'Help' }} />
      <Stack.Screen name="ai" options={{ title: 'AI Assistant' }} />
    </Stack>
  );
}
