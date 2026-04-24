import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Devices() {
  const { colors } = useTheme();
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="This Device" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="phone-portrait" iconColor="#3390ec" title="Telegram Android" subtitle="Online · IP 202.54.32.1 · Delhi" />
      </View>
      <Text style={{ padding: 12, color: colors.textSecondary, fontSize: 12 }}>
        Log out from all devices to terminate all other sessions.
      </Text>

      <SectionHeader title="Active Sessions" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="desktop" iconColor="#4dcd5e" title="Telegram Desktop 4.14" subtitle="Windows · 2 hours ago · Bengaluru" onPress={() => {}} />
        <SettingsRow icon="laptop" iconColor="#ffa726" title="Telegram Web" subtitle="Chrome · Yesterday · Delhi" onPress={() => {}} />
        <SettingsRow icon="tablet-portrait" iconColor="#ab47bc" title="Telegram iPad" subtitle="iPad Air · last week · Mumbai" onPress={() => {}} />
      </View>

      <SectionHeader title="Danger Zone" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="log-out" iconColor="#ef5350" title="Terminate all other sessions" destructive onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
