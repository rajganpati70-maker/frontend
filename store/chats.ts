import { create } from 'zustand';
import { Chat, Message, chats as initialChats, messagesByChat as initialMessages } from '@/data/mock';

interface ChatStore {
  chats: Chat[];
  messages: Record<string, Message[]>;
  search: string;
  setSearch: (q: string) => void;
  togglePin: (id: string) => void;
  toggleMute: (id: string) => void;
  archive: (id: string) => void;
  markRead: (id: string) => void;
  sendMessage: (chatId: string, text: string) => void;
  sendSticker: (chatId: string, sticker: string) => void;
  aiReply: (chatId: string, text: string) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  chats: initialChats,
  messages: initialMessages,
  search: '',
  setSearch: (q) => set({ search: q }),
  togglePin: (id) =>
    set((s) => ({
      chats: s.chats.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)),
    })),
  toggleMute: (id) =>
    set((s) => ({
      chats: s.chats.map((c) => (c.id === id ? { ...c, muted: !c.muted } : c)),
    })),
  archive: (id) =>
    set((s) => ({
      chats: s.chats.filter((c) => c.id !== id),
    })),
  markRead: (id) =>
    set((s) => ({
      chats: s.chats.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    })),
  sendMessage: (chatId, text) => {
    const msg: Message = {
      id: `m_${Date.now()}`,
      chatId,
      from: 'me',
      text,
      time: Date.now(),
      outgoing: true,
      status: 'sent',
    };
    set((s) => {
      const list = s.messages[chatId] ?? [];
      const chats = s.chats.map((c) =>
        c.id === chatId ? { ...c, lastMessage: text, time: 'now' } : c,
      );
      return {
        messages: { ...s.messages, [chatId]: [...list, msg] },
        chats,
      };
    });
    if (chatId === 'c_ai') {
      setTimeout(() => {
        const reply = buildAiReply(text);
        get().aiReply(chatId, reply);
      }, 700);
    }
  },
  sendSticker: (chatId, sticker) => {
    const msg: Message = {
      id: `m_${Date.now()}`,
      chatId,
      from: 'me',
      text: sticker,
      time: Date.now(),
      outgoing: true,
      status: 'sent',
      kind: 'sticker',
    };
    set((s) => {
      const list = s.messages[chatId] ?? [];
      const chats = s.chats.map((c) =>
        c.id === chatId ? { ...c, lastMessage: `Sticker ${sticker}`, time: 'now' } : c,
      );
      return {
        messages: { ...s.messages, [chatId]: [...list, msg] },
        chats,
      };
    });
  },
  aiReply: (chatId, text) => {
    const msg: Message = {
      id: `m_${Date.now()}`,
      chatId,
      from: 'bot',
      text,
      time: Date.now(),
      outgoing: false,
    };
    set((s) => {
      const list = s.messages[chatId] ?? [];
      const chats = s.chats.map((c) =>
        c.id === chatId ? { ...c, lastMessage: text, time: 'now' } : c,
      );
      return {
        messages: { ...s.messages, [chatId]: [...list, msg] },
        chats,
      };
    });
  },
}));

function buildAiReply(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes('hello') || p.includes('hi ') || p === 'hi' || p.includes('hey')) {
    return 'Hey! 👋 How can I help you today?';
  }
  if (p.includes('joke')) {
    return 'Why do programmers prefer dark mode? Because light attracts bugs 🐛';
  }
  if (p.includes('weather')) {
    return 'I don\'t have live weather here yet, but connect an API key in Settings → AI and I\'ll fetch it 🌤';
  }
  if (p.includes('recipe') || p.includes('food')) {
    return 'How about a simple Masala Chai? Boil water, add tea leaves, crushed ginger, cardamom, and milk. Simmer 4 mins, strain, enjoy ☕';
  }
  if (p.includes('code') || p.includes('react')) {
    return 'Sure! Paste the code or describe the problem and I\'ll suggest improvements. (Hook up an LLM in `store/chats.ts` → `buildAiReply` for real answers.)';
  }
  if (p.includes('summary') || p.includes('summarise') || p.includes('summarize')) {
    return 'TL;DR: I can summarise any chat — open a chat → ⋯ menu → "Summarise with AI". (placeholder response)';
  }
  return `You said: "${prompt}". I\'m a demo AI — wire me to an LLM in store/chats.ts to get real answers.`;
}
