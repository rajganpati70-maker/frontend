export type ThemeName = 'light' | 'dark';

export interface ThemeColors {
  name: ThemeName;
  primary: string;
  primaryDark: string;
  accent: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  headerBackground: string;
  headerText: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  divider: string;
  bubbleOut: string;
  bubbleIn: string;
  bubbleOutText: string;
  bubbleInText: string;
  unread: string;
  online: string;
  danger: string;
  warning: string;
  chatBackground: string;
  inputBackground: string;
  statusBar: 'light' | 'dark';
}

export const lightTheme: ThemeColors = {
  name: 'light',
  primary: '#0088cc',
  primaryDark: '#006ba1',
  accent: '#3390ec',
  background: '#ffffff',
  surface: '#ffffff',
  surfaceAlt: '#f4f4f5',
  headerBackground: '#517da2',
  headerText: '#ffffff',
  text: '#1c1e21',
  textSecondary: '#707579',
  textMuted: '#a2acb4',
  divider: '#e7e8ea',
  bubbleOut: '#effdde',
  bubbleIn: '#ffffff',
  bubbleOutText: '#000000',
  bubbleInText: '#000000',
  unread: '#4dcd5e',
  online: '#4dcd5e',
  danger: '#e53935',
  warning: '#f59e0b',
  chatBackground: '#e6ebee',
  inputBackground: '#ffffff',
  statusBar: 'light',
};

export const darkTheme: ThemeColors = {
  name: 'dark',
  primary: '#3390ec',
  primaryDark: '#2678c9',
  accent: '#3390ec',
  background: '#17212b',
  surface: '#17212b',
  surfaceAlt: '#232e3c',
  headerBackground: '#17212b',
  headerText: '#ffffff',
  text: '#ffffff',
  textSecondary: '#93a1ad',
  textMuted: '#6d7883',
  divider: '#0f1721',
  bubbleOut: '#2b5278',
  bubbleIn: '#182533',
  bubbleOutText: '#ffffff',
  bubbleInText: '#ffffff',
  unread: '#3390ec',
  online: '#4dcd5e',
  danger: '#ef5350',
  warning: '#f59e0b',
  chatBackground: '#0e1621',
  inputBackground: '#242f3d',
  statusBar: 'light',
};

export const avatarGradients: [string, string][] = [
  ['#ff845e', '#d45246'],
  ['#fbb561', '#e28746'],
  ['#b694f9', '#856ac9'],
  ['#5caffa', '#408acf'],
  ['#76c84d', '#429a1d'],
  ['#72d5fd', '#2a9ef1'],
  ['#e0a2f3', '#d669ed'],
  ['#ffa8a8', '#d37b7b'],
];

export function colorForName(name: string): string {
  if (!name) return avatarGradients[0][0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx = Math.abs(hash) % avatarGradients.length;
  return avatarGradients[idx][0];
}
