import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Privacy() {
  const { colors } = useTheme();
  const [autoDelete, setAutoDelete] = useState(false);
  const [cloudPass, setCloudPass] = useState(true);
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Security" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="call" iconColor="#4dcd5e" title="Blocked Users" value="None" />
        <SettingsRow icon="lock-closed" iconColor="#ef5350" title="Passcode Lock" value="Off" />
        <SettingsRow icon="shield" iconColor="#3390ec" title="Two-Step Verification" value="Off" />
        <SettingsRow icon="mail" iconColor="#ffa726" title="Login Email" value="Not set" />
      </View>

      <SectionHeader title="Privacy" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Phone Number" value="My Contacts" />
        <SettingsRow title="Last Seen & Online" value="Everybody" />
        <SettingsRow title="Profile Photos" value="Everybody" />
        <SettingsRow title="Bio" value="Everybody" />
        <SettingsRow title="Forwarded Messages" value="Everybody" />
        <SettingsRow title="Calls" value="Everybody" />
        <SettingsRow title="Voice Messages" value="Premium" />
        <SettingsRow title="Groups & Channels" value="Everybody" />
      </View>

      <SectionHeader title="Delete my account" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="If away for" value="6 months" />
      </View>

      <SectionHeader title="Auto-Delete Messages" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Auto-delete new chats" subtitle="For messages in new chats" toggle={{ value: autoDelete, onChange: setAutoDelete }} />
      </View>

      <SectionHeader title="Cloud Password" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Cloud Password" toggle={{ value: cloudPass, onChange: setCloudPass }} />
      </View>
    </ScrollView>
  );
}
