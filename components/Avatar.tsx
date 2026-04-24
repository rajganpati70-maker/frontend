import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colorForName } from '@/theme/colors';

interface Props {
  name: string;
  size?: number;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  online?: boolean;
  style?: ViewStyle;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function Avatar({ name, size = 48, icon, color, online, style }: Props) {
  const bg = color ?? colorForName(name);
  return (
    <View style={[{ width: size, height: size }, style]}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bg,
          },
        ]}
      >
        {icon ? (
          <Ionicons name={icon} size={size * 0.5} color="#fff" />
        ) : (
          <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initials(name)}</Text>
        )}
      </View>
      {online ? (
        <View
          style={[
            styles.dot,
            {
              width: size * 0.28,
              height: size * 0.28,
              borderRadius: (size * 0.28) / 2,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
  },
  dot: {
    position: 'absolute',
    backgroundColor: '#4dcd5e',
    borderWidth: 2,
    borderColor: '#fff',
  },
});
