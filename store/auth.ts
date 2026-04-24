import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  phone: string;
  name: string;
  username: string;
  bio: string;
  setPhone: (phone: string) => void;
  setProfile: (name: string, username?: string, bio?: string) => void;
  signIn: () => void;
  signOut: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  isAuthenticated: false,
  phone: '',
  name: 'You',
  username: 'you',
  bio: 'Available',
  setPhone: (phone) => set({ phone }),
  setProfile: (name, username, bio) =>
    set((s) => ({
      name,
      username: username ?? s.username,
      bio: bio ?? s.bio,
    })),
  signIn: () => set({ isAuthenticated: true }),
  signOut: () => set({ isAuthenticated: false }),
}));
