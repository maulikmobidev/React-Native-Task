/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0F172A', // Tertiary/Deep Navy
    background: '#F8FAFC', // Slate background
    backgroundElement: '#F1F5F9', // Light ice blue card background
    backgroundSelected: '#E2E8F0', // Hover/Active gray
    textSecondary: '#6C7B6C', // Neutral slate gray
    primary: '#006B38', // Dark Forest Green (Stitch button/active states)
    primaryAccent: '#00D166', // Bright Primary Green
    secondary: '#007BFF', // Secondary Blue
    border: '#E2E8F0',
    cardBackground: '#FFFFFF',
  },
  dark: {
    text: '#F8FAFC',
    background: '#090D16',
    backgroundElement: '#111827',
    backgroundSelected: '#1F2937',
    textSecondary: '#9CA3AF',
    primary: '#00D166', // Bright Green on dark mode
    primaryAccent: '#006B38',
    secondary: '#3B82F6',
    border: '#1F2937',
    cardBackground: '#151D30',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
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
