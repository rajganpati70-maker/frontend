import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SettingsRow } from '@/components/SettingsRow';
import { SectionHeader } from '@/components/SectionHeader';
import { useTheme } from '@/theme/ThemeProvider';

export default function Data() {
  const { colors } = useTheme();
  const [saveIncoming, setSaveIncoming] = useState(true);
  const [savePhotos, setSavePhotos] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <SectionHeader title="Network Usage" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="wifi" iconColor="#3390ec" title="Wi-Fi" subtitle="3.2 GB sent · 6.8 GB received" onPress={() => {}} />
        <SettingsRow icon="cellular" iconColor="#4dcd5e" title="Mobile" subtitle="420 MB sent · 1.1 GB received" onPress={() => {}} />
        <SettingsRow icon="globe" iconColor="#ffa726" title="Roaming" subtitle="8 MB total" onPress={() => {}} />
      </View>

      <SectionHeader title="Storage Usage" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow icon="folder" iconColor="#3390ec" title="Storage Usage" subtitle="Cached data: 420 MB" onPress={() => {}} />
        <SettingsRow icon="time" iconColor="#ffa726" title="Keep Media" value="1 week" />
      </View>

      <SectionHeader title="Automatic Media Download" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="When using mobile data" subtitle="Photos, videos up to 10 MB, files up to 3 MB" />
        <SettingsRow title="When connected to Wi-Fi" subtitle="All media" />
        <SettingsRow title="When roaming" subtitle="No media" />
      </View>

      <SectionHeader title="Save to Gallery" />
      <View style={{ backgroundColor: colors.surface }}>
        <SettingsRow title="Save incoming photos" toggle={{ value: saveIncoming, onChange: setSaveIncoming }} />
        <SettingsRow title="Save edited photos" toggle={{ value: savePhotos, onChange: setSavePhotos }} />
      </View>
    </ScrollView>
  );
}
