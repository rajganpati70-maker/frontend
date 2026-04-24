export type ChatKind = 'private' | 'group' | 'channel' | 'bot' | 'saved';

export interface Contact {
  id: string;
  name: string;
  username: string;
  phone: string;
  bio?: string;
  online?: boolean;
  lastSeen?: string;
}

export interface Message {
  id: string;
  chatId: string;
  from: string;
  text: string;
  time: number;
  outgoing: boolean;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
  reply?: string;
  kind?: 'text' | 'sticker' | 'voice' | 'photo' | 'video' | 'file';
}

export interface Chat {
  id: string;
  kind: ChatKind;
  title: string;
  subtitle?: string;
  avatarColor?: string;
  lastMessage: string;
  lastFrom?: string;
  time: string;
  unread: number;
  pinned?: boolean;
  muted?: boolean;
  verified?: boolean;
  members?: number;
  contactId?: string;
}

export interface CallEntry {
  id: string;
  contactId: string;
  incoming: boolean;
  missed: boolean;
  video: boolean;
  time: string;
  duration?: string;
}

export const contacts: Contact[] = [
  { id: 'u1', name: 'Priya Sharma', username: 'priyasharma', phone: '+91 98200 12345', bio: 'designer ✨', online: true },
  { id: 'u2', name: 'Rahul Verma', username: 'rahul_v', phone: '+91 98111 23456', bio: 'gym life', lastSeen: 'last seen 2 hours ago' },
  { id: 'u3', name: 'Ananya Gupta', username: 'ananya', phone: '+91 97000 34567', bio: 'coffee > code', online: true },
  { id: 'u4', name: 'Vikram Singh', username: 'vik', phone: '+91 99000 45678', lastSeen: 'last seen recently' },
  { id: 'u5', name: 'Sneha Reddy', username: 'snehaa', phone: '+91 96000 56789', bio: 'traveller', lastSeen: 'last seen yesterday' },
  { id: 'u6', name: 'Arjun Patel', username: 'arjun', phone: '+91 95000 67890', online: true },
  { id: 'u7', name: 'Meera Nair', username: 'meera', phone: '+91 94000 78901', bio: 'artist', lastSeen: 'last seen within a week' },
  { id: 'u8', name: 'Karan Mehta', username: 'karan', phone: '+91 93000 89012', online: false },
  { id: 'u9', name: 'Ishita Roy', username: 'ishita', phone: '+91 92000 90123', bio: 'books & chai' },
  { id: 'u10', name: 'Dev Khanna', username: 'devk', phone: '+91 91000 01234', online: true },
];

export const chats: Chat[] = [
  {
    id: 'c_saved',
    kind: 'saved',
    title: 'Saved Messages',
    lastMessage: 'Useful link for later',
    time: '12:03',
    unread: 0,
    pinned: true,
  },
  {
    id: 'c_ai',
    kind: 'bot',
    title: 'AI Assistant',
    subtitle: 'bot',
    lastMessage: 'Ask me anything ✨',
    time: '11:58',
    unread: 2,
    pinned: true,
    verified: true,
  },
  {
    id: 'c_u1',
    kind: 'private',
    contactId: 'u1',
    title: 'Priya Sharma',
    lastMessage: 'see you at 7 then 💜',
    time: '11:42',
    unread: 3,
  },
  {
    id: 'c_g1',
    kind: 'group',
    title: 'College Squad 🎓',
    lastFrom: 'Rahul',
    lastMessage: 'guys mess ka menu check karo',
    time: '11:30',
    unread: 12,
    members: 24,
  },
  {
    id: 'c_ch1',
    kind: 'channel',
    title: 'Tech Daily',
    lastMessage: 'React Native 0.76 released 🎉',
    time: '10:58',
    unread: 1,
    verified: true,
    members: 28340,
  },
  {
    id: 'c_u2',
    kind: 'private',
    contactId: 'u2',
    title: 'Rahul Verma',
    lastMessage: 'bhai wo file bhej de',
    time: '10:20',
    unread: 0,
    muted: true,
  },
  {
    id: 'c_u3',
    kind: 'private',
    contactId: 'u3',
    title: 'Ananya Gupta',
    lastMessage: 'typing…',
    time: '10:02',
    unread: 0,
  },
  {
    id: 'c_g2',
    kind: 'group',
    title: 'Work — Project X',
    lastFrom: 'Meera',
    lastMessage: 'standup at 11?',
    time: '09:45',
    unread: 0,
    members: 8,
  },
  {
    id: 'c_ch2',
    kind: 'channel',
    title: 'Deals & Offers',
    lastMessage: 'iPhone 15 — 20% off on Flipkart',
    time: '09:20',
    unread: 5,
    members: 154200,
  },
  {
    id: 'c_u4',
    kind: 'private',
    contactId: 'u4',
    title: 'Vikram Singh',
    lastMessage: 'ok bhai',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: 'c_u5',
    kind: 'private',
    contactId: 'u5',
    title: 'Sneha Reddy',
    lastMessage: 'photos bhej diye 📸',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: 'c_g3',
    kind: 'group',
    title: 'Family ❤️',
    lastFrom: 'Mom',
    lastMessage: 'dinner par aao sab',
    time: 'Mon',
    unread: 0,
    members: 6,
  },
  {
    id: 'c_u6',
    kind: 'private',
    contactId: 'u6',
    title: 'Arjun Patel',
    lastMessage: 'call karta hoon',
    time: 'Mon',
    unread: 0,
  },
  {
    id: 'c_ch3',
    kind: 'channel',
    title: 'Cricket Updates',
    lastMessage: 'IND vs AUS — Live score',
    time: 'Sun',
    unread: 0,
    verified: true,
    members: 982100,
  },
];

export const messagesByChat: Record<string, Message[]> = {
  c_u1: [
    { id: 'm1', chatId: 'c_u1', from: 'u1', text: 'hey!', time: Date.now() - 1000 * 60 * 60 * 3, outgoing: false },
    { id: 'm2', chatId: 'c_u1', from: 'me', text: 'heyy whatsup', time: Date.now() - 1000 * 60 * 60 * 3 + 60000, outgoing: true, status: 'read' },
    { id: 'm3', chatId: 'c_u1', from: 'u1', text: 'bored af 😩', time: Date.now() - 1000 * 60 * 60 * 2, outgoing: false },
    { id: 'm4', chatId: 'c_u1', from: 'u1', text: 'movie chalein?', time: Date.now() - 1000 * 60 * 60 * 2 + 5000, outgoing: false },
    { id: 'm5', chatId: 'c_u1', from: 'me', text: 'haan chalo 🎬 kaunsi?', time: Date.now() - 1000 * 60 * 60 + 1000, outgoing: true, status: 'read' },
    { id: 'm6', chatId: 'c_u1', from: 'u1', text: 'dekhte hai theatre pe 🤭', time: Date.now() - 1000 * 60 * 45, outgoing: false },
    { id: 'm7', chatId: 'c_u1', from: 'me', text: 'okk time?', time: Date.now() - 1000 * 60 * 40, outgoing: true, status: 'read' },
    { id: 'm8', chatId: 'c_u1', from: 'u1', text: '7pm', time: Date.now() - 1000 * 60 * 30, outgoing: false },
    { id: 'm9', chatId: 'c_u1', from: 'u1', text: 'see you at 7 then 💜', time: Date.now() - 1000 * 60 * 20, outgoing: false },
  ],
  c_g1: [
    { id: 'g1', chatId: 'c_g1', from: 'u2', text: 'yaaro exam ki prep shuru karein?', time: Date.now() - 1000 * 60 * 60 * 4, outgoing: false },
    { id: 'g2', chatId: 'c_g1', from: 'u4', text: 'haan sahi baat hai', time: Date.now() - 1000 * 60 * 60 * 4 + 60000, outgoing: false },
    { id: 'g3', chatId: 'c_g1', from: 'me', text: 'notes bhej do koi', time: Date.now() - 1000 * 60 * 60 * 3, outgoing: true, status: 'read' },
    { id: 'g4', chatId: 'c_g1', from: 'u3', text: '📎 DBMS_Notes.pdf', time: Date.now() - 1000 * 60 * 60 * 2, outgoing: false, kind: 'file' },
    { id: 'g5', chatId: 'c_g1', from: 'u2', text: 'guys mess ka menu check karo', time: Date.now() - 1000 * 60 * 15, outgoing: false },
  ],
  c_ai: [
    { id: 'a1', chatId: 'c_ai', from: 'bot', text: 'Hi! I\'m your AI assistant. Ask me anything — from recipes to code 🧠', time: Date.now() - 1000 * 60 * 60 * 24, outgoing: false },
    { id: 'a2', chatId: 'c_ai', from: 'me', text: 'Summarise the last chat with Priya', time: Date.now() - 1000 * 60 * 60, outgoing: true, status: 'read' },
    { id: 'a3', chatId: 'c_ai', from: 'bot', text: 'Priya wants to go to a movie at 7 PM today. You agreed and asked about the time. She confirmed 7 PM 🎬', time: Date.now() - 1000 * 60 * 59, outgoing: false },
    { id: 'a4', chatId: 'c_ai', from: 'bot', text: 'Ask me anything ✨', time: Date.now() - 1000 * 60 * 2, outgoing: false },
  ],
  c_saved: [
    { id: 's1', chatId: 'c_saved', from: 'me', text: 'wifi password: tgclone_1234', time: Date.now() - 1000 * 60 * 60 * 72, outgoing: true, status: 'read' },
    { id: 's2', chatId: 'c_saved', from: 'me', text: 'https://reactnative.dev/docs/getting-started', time: Date.now() - 1000 * 60 * 60 * 48, outgoing: true, status: 'read' },
    { id: 's3', chatId: 'c_saved', from: 'me', text: 'Useful link for later', time: Date.now() - 1000 * 60 * 30, outgoing: true, status: 'read' },
  ],
};

export const calls: CallEntry[] = [
  { id: 'ca1', contactId: 'u1', incoming: true, missed: false, video: false, time: 'Today 10:30', duration: '12:04' },
  { id: 'ca2', contactId: 'u3', incoming: false, missed: false, video: true, time: 'Today 09:12', duration: '04:21' },
  { id: 'ca3', contactId: 'u2', incoming: true, missed: true, video: false, time: 'Yesterday 22:18' },
  { id: 'ca4', contactId: 'u5', incoming: false, missed: false, video: false, time: 'Yesterday 18:02', duration: '00:48' },
  { id: 'ca5', contactId: 'u6', incoming: true, missed: false, video: true, time: 'Mon 11:40', duration: '28:33' },
  { id: 'ca6', contactId: 'u8', incoming: true, missed: true, video: false, time: 'Sun 20:15' },
];

export const stickerPacks = [
  {
    id: 'sp1',
    name: 'AnimatedEmojies',
    emoji: '😀',
    stickers: ['😀', '😂', '😍', '🥰', '😎', '🤩', '🥳', '😭', '😡', '🤔', '😴', '🤤', '🤗', '🫶', '👍', '🙏'],
  },
  {
    id: 'sp2',
    name: 'Cats',
    emoji: '🐱',
    stickers: ['🐱', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'],
  },
  {
    id: 'sp3',
    name: 'Hearts',
    emoji: '❤️',
    stickers: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🤎', '🖤', '🤍', '💖', '💘', '💝', '💕', '💞', '💓', '💗'],
  },
  {
    id: 'sp4',
    name: 'Food',
    emoji: '🍕',
    stickers: ['🍕', '🍔', '🌭', '🌮', '🌯', '🥗', '🍿', '🍩', '🍪', '🍰', '🎂', '🍫', '🍭', '🍷', '🍺', '🧋'],
  },
];
