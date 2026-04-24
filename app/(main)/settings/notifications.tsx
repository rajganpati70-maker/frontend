import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Notifications() {
  const { colors } = useTheme();
  const [privateMsg, setPrivateMsg] = useState(true);
  const [group, setGroup] = useState(true);
  const [channel, setChannel] = useState(false);
  const [inAppSound, setInAppSound] = useState(true);
  const [inAppVibrate, setInAppVibrate] = useState(true);
  const [inAppPreview, setInAppPreview] = useState(true);

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Message Notifications" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Private Chats" subtitle="Alert" toggle={{ value: privateMsg, onChange: setPrivateMsg }} />
        <SettingsRow title="Groups" subtitle="Alert" toggle={{ value: group, onChange: setGroup }} />
        <SettingsRow title="Channels" subtitle="Silent" toggle={{ value: channel, onChange: setChannel }} />
      </View>

      <SectionHeader title="In-App Notifications" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="In-App Sounds" toggle={{ value: inAppSound, onChange: setInAppSound }} />
        <SettingsRow title="In-App Vibrate" toggle={{ value: inAppVibrate, onChange: setInAppVibrate }} />
        <SettingsRow title="In-App Preview" toggle={{ value: inAppPreview, onChange: setInAppPreview }} />
      </View>

      <SectionHeader title="Events" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Contact Joined Telegram" toggle={{ value: true, onChange: () => {} }} />
        <SettingsRow title="Pinned Messages" toggle={{ value: true, onChange: () => {} }} />
      </View>

      <SectionHeader title="Reset" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="refresh" iconColor="#ef5350" title="Reset All Notifications" destructive onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
