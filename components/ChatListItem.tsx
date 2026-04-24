import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Chat } from '@/data/mock';
import { Avatar } from './Avatar';
import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  chat: Chat;
  onPress: () => void;
  onLongPress?: () => void;
}

export function ChatListItem({ chat, onPress, onLongPress }: Props) {
  const { colors } = useTheme();
  const isSaved = chat.kind === 'saved';
  const isBot = chat.kind === 'bot';
  const isChannel = chat.kind === 'channel';
  const isGroup = chat.kind === 'group';

  const icon: keyof typeof import('@expo/vector-icons').Ionicons.glyphMap | undefined = isSaved
    ? 'bookmark'
    : isBot
      ? 'sparkles'
      : isChannel
        ? 'megaphone'
        : isGroup
          ? 'people'
          : undefined;

  const avatarColor = isSaved ? '#3390ec' : isBot ? '#8e44ad' : undefined;

  const lastMessage =
    chat.lastFrom && (isGroup || isChannel)
      ? `${chat.lastFrom}: ${chat.lastMessage}`
      : chat.lastMessage;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: pressed ? colors.surfaceAlt : colors.surface },
      ]}
    >
      <Avatar name={chat.title} size={54} icon={icon} color={avatarColor} />
      <View style={styles.content}>
        <View style={styles.topLine}>
          <View style={styles.titleWrap}>
            <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>
              {chat.title}
            </Text>
            {chat.verified ? (
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} style={{ marginLeft: 4 }} />
            ) : null}
            {chat.muted ? (
              <Ionicons name="volume-mute" size={16} color={colors.textMuted} style={{ marginLeft: 4 }} />
            ) : null}
          </View>
          <Text style={[styles.time, { color: colors.textSecondary }]}>{chat.time}</Text>
        </View>
        <View style={styles.bottomLine}>
          <Text numberOfLines={1} style={[styles.preview, { color: colors.textSecondary }]}>
            {lastMessage}
          </Text>
          <View style={styles.badges}>
            {chat.pinned ? (
              <Ionicons name="pin" size={14} color={colors.textMuted} style={{ marginRight: 6 }} />
            ) : null}
            {chat.unread > 0 ? (
              <View
                style={[
                  styles.unread,
                  { backgroundColor: chat.muted ? colors.textMuted : colors.unread },
                ]}
              >
                <Text style={styles.unreadText}>{chat.unread}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  content: { flex: 1, marginLeft: 12 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleWrap: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  time: { fontSize: 12, marginLeft: 8 },
  bottomLine: { flexDirection: 'row', marginTop: 4, alignItems: 'center' },
  preview: { flex: 1, fontSize: 14 },
  badges: { flexDirection: 'row', alignItems: 'center', marginLeft: 6 },
  unread: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
