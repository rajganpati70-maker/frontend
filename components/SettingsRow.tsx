import React from 'react';
import { View, Text, Pressable, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  subtitle?: string;
  value?: string;
  destructive?: boolean;
  onPress?: () => void;
  right?: React.ReactNode;
  toggle?: { value: boolean; onChange: (v: boolean) => void };
}

export function SettingsRow({ icon, iconColor, title, subtitle, value, destructive, onPress, right, toggle }: Props) {
  const { colors } = useTheme();
  const color = destructive ? colors.danger : colors.text;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
      ]}
    >
      {icon ? (
        <View style={[styles.icon, { backgroundColor: iconColor ?? colors.primary }]}>
          <Ionicons name={icon} size={18} color="#fff" />
        </View>
      ) : null}
      <View style={styles.content}>
        <Text style={[styles.title, { color }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.sub, { color: colors.textSecondary }]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {toggle ? (
        <Switch value={toggle.value} onValueChange={toggle.onChange} />
      ) : value ? (
        <Text style={[styles.value, { color: colors.textSecondary }]} numberOfLines={1}>
          {value}
        </Text>
      ) : right ? (
        right
      ) : onPress ? (
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 52,
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  content: { flex: 1 },
  title: { fontSize: 16 },
  sub: { fontSize: 13, marginTop: 2 },
  value: { fontSize: 14, marginRight: 6, maxWidth: 140 },
});
