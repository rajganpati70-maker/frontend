import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Message } from '@/data/mock';
import { useTheme } from '@/theme/ThemeProvider';
import { formatTime } from '@/utils/time';

interface Props {
  message: Message;
  showAuthor?: boolean;
  authorName?: string;
}

export function MessageBubble({ message, showAuthor, authorName }: Props) {
  const { colors } = useTheme();
  const out = message.outgoing;
  const bg = out ? colors.bubbleOut : colors.bubbleIn;
  const fg = out ? colors.bubbleOutText : colors.bubbleInText;
  const isSticker = message.kind === 'sticker';

  if (isSticker) {
    return (
      <View style={[styles.row, { justifyContent: out ? 'flex-end' : 'flex-start' }]}>
        <Text style={styles.sticker}>{message.text}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.row, { justifyContent: out ? 'flex-end' : 'flex-start' }]}>
      <View style={[styles.bubble, { backgroundColor: bg }, out ? styles.bubbleOut : styles.bubbleIn]}>
        {showAuthor && authorName && !out ? (
          <Text style={[styles.author, { color: colors.primary }]}>{authorName}</Text>
        ) : null}
        <Text style={[styles.text, { color: fg }]}>{message.text}</Text>
        <View style={styles.meta}>
          <Text style={[styles.time, { color: out ? '#4a8a66' : colors.textMuted }]}>
            {formatTime(message.time)}
          </Text>
          {out ? (
            <Ionicons
              name={message.status === 'read' ? 'checkmark-done' : 'checkmark'}
              size={14}
              color={message.status === 'read' ? '#3390ec' : '#4a8a66'}
              style={{ marginLeft: 4 }}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: 8, marginVertical: 2 },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 6,
    borderRadius: 14,
  },
  bubbleOut: { borderBottomRightRadius: 4 },
  bubbleIn: { borderBottomLeftRadius: 4 },
  author: { fontSize: 12, fontWeight: '700', marginBottom: 2 },
  text: { fontSize: 15.5, lineHeight: 20 },
  meta: { flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', marginTop: 2 },
  time: { fontSize: 11 },
  sticker: { fontSize: 72, marginHorizontal: 10, marginVertical: 6 },
});
