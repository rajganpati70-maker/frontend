import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { MessageBubble } from '@/components/MessageBubble';
import { useChatStore } from '@/store/chats';
import { useTheme } from '@/theme/ThemeProvider';
import { contacts, stickerPacks } from '@/data/mock';
import { formatDayDivider } from '@/utils/time';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const { chats, messages, sendMessage, sendSticker } = useChatStore();
  const [text, setText] = useState('');
  const [showAttach, setShowAttach] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const listRef = useRef<FlatList>(null);

  const chat = chats.find((c) => c.id === id);
  const msgs = useMemo(() => messages[id ?? ''] ?? [], [messages, id]);
  const contactMap = Object.fromEntries(contacts.map((c) => [c.id, c]));

  const items = useMemo(() => {
    const rows: Array<{ type: 'day' | 'msg'; id: string; value: string; msg?: (typeof msgs)[number] }> = [];
    let lastDay = '';
    for (const m of msgs) {
      const day = formatDayDivider(m.time);
      if (day !== lastDay) {
        rows.push({ type: 'day', id: `d_${m.id}`, value: day });
        lastDay = day;
      }
      rows.push({ type: 'msg', id: m.id, value: m.text, msg: m });
    }
    return rows;
  }, [msgs]);

  if (!chat) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: colors.text }}>Chat not found</Text>
      </View>
    );
  }

  const isGroup = chat.kind === 'group' || chat.kind === 'channel';
  const subtitle =
    chat.kind === 'private' && chat.contactId
      ? contactMap[chat.contactId]?.online
        ? 'online'
        : contactMap[chat.contactId]?.lastSeen ?? 'last seen recently'
      : chat.kind === 'group'
        ? `${chat.members ?? ''} members`
        : chat.kind === 'channel'
          ? `${chat.members ?? ''} subscribers`
          : chat.kind === 'bot'
            ? 'bot'
            : '';

  const headerIcon: keyof typeof Ionicons.glyphMap | undefined =
    chat.kind === 'saved' ? 'bookmark' : chat.kind === 'bot' ? 'sparkles' : chat.kind === 'channel' ? 'megaphone' : chat.kind === 'group' ? 'people' : undefined;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.chatBackground }}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBackground }]}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.headerText} />
        </Pressable>
        <Pressable
          style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
          onPress={() => router.push(`/chat/info/${chat.id}` as never)}
        >
          <Avatar name={chat.title} size={40} icon={headerIcon} />
          <View style={{ marginLeft: 10, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: colors.headerText }]} numberOfLines={1}>
              {chat.title}
            </Text>
            <Text style={[styles.headerSub, { color: 'rgba(255,255,255,0.8)' }]} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
        </Pressable>
        {chat.kind !== 'saved' && chat.kind !== 'bot' ? (
          <Pressable style={styles.iconBtn}>
            <Ionicons name={chat.kind === 'private' ? 'call' : 'search'} size={22} color={colors.headerText} />
          </Pressable>
        ) : null}
        <Pressable style={styles.iconBtn}>
          <Ionicons name="ellipsis-vertical" size={22} color={colors.headerText} />
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => {
          if (item.type === 'day') {
            return (
              <View style={styles.dayWrap}>
                <Text style={[styles.day, { backgroundColor: 'rgba(0,0,0,0.18)', color: '#fff' }]}>
                  {item.value}
                </Text>
              </View>
            );
          }
          const m = item.msg!;
          const author = m.from !== 'me' ? contactMap[m.from]?.name ?? (chat.kind === 'bot' ? 'Bot' : '') : undefined;
          return <MessageBubble message={m} showAuthor={isGroup} authorName={author} />;
        }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      />

      {showStickers ? (
        <View style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 10 }}>
            {stickerPacks.map((p) => (
              <Text key={p.id} style={styles.packIcon}>{p.emoji}</Text>
            ))}
          </ScrollView>
          <View style={styles.stickerGrid}>
            {stickerPacks.flatMap((p) => p.stickers).map((s, i) => (
              <Pressable
                key={`${s}_${i}`}
                style={styles.stickerCell}
                onPress={() => {
                  sendSticker(chat.id, s);
                  setShowStickers(false);
                }}
              >
                <Text style={{ fontSize: 40 }}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {showAttach ? (
        <View style={[styles.attachGrid, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          {[
            { icon: 'image', label: 'Gallery', color: '#3390ec' },
            { icon: 'camera', label: 'Camera', color: '#ef5350' },
            { icon: 'document', label: 'File', color: '#ffa726' },
            { icon: 'location', label: 'Location', color: '#4dcd5e' },
            { icon: 'musical-notes', label: 'Music', color: '#ab47bc' },
            { icon: 'person', label: 'Contact', color: '#42a5f5' },
            { icon: 'stats-chart', label: 'Poll', color: '#78909c' },
            { icon: 'mic', label: 'Voice', color: '#e91e63' },
          ].map((a) => (
            <Pressable key={a.label} style={styles.attachItem} onPress={() => setShowAttach(false)}>
              <View style={[styles.attachIcon, { backgroundColor: a.color }]}>
                <Ionicons name={a.icon as keyof typeof Ionicons.glyphMap} size={22} color="#fff" />
              </View>
              <Text style={{ color: colors.text, fontSize: 12, marginTop: 4 }}>{a.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      <View style={[styles.inputBar, { backgroundColor: colors.inputBackground, borderColor: colors.divider }]}>
        <Pressable
          onPress={() => {
            setShowStickers((v) => !v);
            setShowAttach(false);
          }}
          style={styles.iconBtn}
        >
          <Ionicons name={showStickers ? 'close' : 'happy'} size={24} color={colors.textSecondary} />
        </Pressable>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Message"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, { color: colors.text }]}
        />
        <Pressable
          onPress={() => {
            setShowAttach((v) => !v);
            setShowStickers(false);
          }}
          style={styles.iconBtn}
        >
          <Ionicons name="attach" size={24} color={colors.textSecondary} />
        </Pressable>
        {text.trim() ? (
          <Pressable
            onPress={() => {
              sendMessage(chat.id, text.trim());
              setText('');
            }}
            style={[styles.sendBtn, { backgroundColor: colors.primary }]}
          >
            <Ionicons name="send" size={18} color="#fff" />
          </Pressable>
        ) : (
          <Pressable style={styles.iconBtn}>
            <Ionicons name="mic" size={24} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingTop: 44,
    paddingBottom: 8,
  },
  iconBtn: { padding: 8 },
  headerTitle: { fontSize: 16, fontWeight: '600' },
  headerSub: { fontSize: 12, marginTop: 2 },
  dayWrap: { alignItems: 'center', marginVertical: 8 },
  day: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,
    overflow: 'hidden',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    maxHeight: 120,
    fontSize: 16,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
  },
  panel: { borderTopWidth: 1, maxHeight: 320 },
  packIcon: { fontSize: 24, marginHorizontal: 8 },
  stickerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 4,
    paddingBottom: 12,
  },
  stickerCell: {
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  attachGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    paddingVertical: 10,
  },
  attachItem: { width: '25%', alignItems: 'center', paddingVertical: 10 },
  attachIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
