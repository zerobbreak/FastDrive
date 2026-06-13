import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    // Original Keys for compatibility
    text: '#1C2740', // Navy primary
    background: '#F5F6F8', // Page background
    backgroundElement: '#FFFFFF', // Card background
    backgroundSelected: '#E6E8EC', // Input border/muted track
    textSecondary: '#667085',

    // New semantic mappings
    navy: '#1C2740',
    navySecondary: '#24334F',
    navyDeep: '#202B43',
    brand: '#1C2740',
    brandSecondary: '#24334F',
    accent: '#76D8C5', // Teal Accent
    accentSecondary: '#4D9E93',
    teal: '#76D8C5',
    tealDark: '#4D9E93',
    card: '#FFFFFF',
    page: '#F5F6F8',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#EF4444',
    muted: '#98A2B3',

    textPrimary: '#1C2740',
    textMuted: '#98A2B3',
    textInverse: '#F8FAFC',
  },
  dark: {
    // Original Keys for compatibility
    text: '#F8FAFC', // Warm off-white
    background: '#1C2740', // Navy background
    backgroundElement: '#202B43', // Deep surface
    backgroundSelected: '#24334F', // Secondary Navy
    textSecondary: '#98A2B3',

    // New semantic mappings
    navy: '#1C2740',
    navySecondary: '#24334F',
    navyDeep: '#202B43',
    brand: '#1C2740',
    brandSecondary: '#24334F',
    accent: '#76D8C5', // Teal Accent
    accentSecondary: '#4D9E93',
    teal: '#76D8C5',
    tealDark: '#4D9E93',
    card: '#202B43',
    page: '#1C2740',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#EF4444',
    muted: '#667085',

    textPrimary: '#F8FAFC',
    textMuted: '#667085',
    textInverse: '#F8FAFC',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
    rounded: 'System',
    mono: 'Courier',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-body)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
