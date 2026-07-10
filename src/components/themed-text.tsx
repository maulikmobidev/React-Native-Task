import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

// ─── Font name map (legacy fallback) ────────────────────────────────────────
// All components should use the EXACT registered key (e.g. 'SpaceGrotesk_700Bold').
// This map is kept only as a safety net for any stray legacy values.
const FONT_ALIAS_MAP: Record<string, string> = {
  'SpaceGrotesk-Light':    'SpaceGrotesk_300Light',
  'SpaceGrotesk-Regular':  'SpaceGrotesk_400Regular',
  'SpaceGrotesk-Medium':   'SpaceGrotesk_500Medium',
  'SpaceGrotesk-SemiBold': 'SpaceGrotesk_600SemiBold',
  'SpaceGrotesk-Bold':     'SpaceGrotesk_700Bold',
  'Inter-Light':           'Inter_300Light',
  'Inter-Regular':         'Inter_400Regular',
  'Inter-Medium':          'Inter_500Medium',
  'Inter-SemiBold':        'Inter_600SemiBold',
  'Inter-Bold':            'Inter_700Bold',
};

/**
 * Resolves the correct registered font key from (fontWeight, familyName).
 * All returned strings match the keys passed to useFonts() in _layout.tsx.
 */
const getFontFamily = (fontWeight: any, familyName?: string): string => {
  // 1. Already the correct registered key (underscore format) → use as-is
  if (familyName && (
    familyName.startsWith('SpaceGrotesk_') ||
    familyName.startsWith('Inter_')
  )) {
    return familyName;
  }

  // 2. Legacy hyphen alias → map to correct registered key
  if (familyName && FONT_ALIAS_MAP[familyName]) {
    return FONT_ALIAS_MAP[familyName];
  }

  // 3. Determine which font family to use
  const normalized = familyName ? familyName.toLowerCase().replace(/[\s\-_]/g, '') : '';
  const isSpaceGrotesk = normalized.includes('spacegrotesk');

  // 4. Pick the correct weight variant
  switch (String(fontWeight)) {
    case '300':
    case 'light':
      return isSpaceGrotesk ? 'SpaceGrotesk_300Light' : 'Inter_300Light';
    case '400':
    case 'normal':
      return isSpaceGrotesk ? 'SpaceGrotesk_400Regular' : 'Inter_400Regular';
    case '500':
      return isSpaceGrotesk ? 'SpaceGrotesk_500Medium' : 'Inter_500Medium';
    case '600':
      return isSpaceGrotesk ? 'SpaceGrotesk_600SemiBold' : 'Inter_600SemiBold';
    case '700':
    case 'bold':
      return isSpaceGrotesk ? 'SpaceGrotesk_700Bold' : 'Inter_700Bold';
    case '800':
    case '900':
    case 'heavy':
      return isSpaceGrotesk ? 'SpaceGrotesk_700Bold' : 'Inter_700Bold';
    default:
      // Fallback: Inter Medium for body text
      return isSpaceGrotesk ? 'SpaceGrotesk_500Medium' : 'Inter_500Medium';
  }
};

/**
 * Returns the CSS font-weight that corresponds to the resolved font face.
 *
 * CRITICAL for Android: if fontFamily and fontWeight are mismatched,
 * Android applies synthetic/faux weight distortion on top of the font file.
 * By syncing fontWeight to exactly match the face, we prevent this.
 */
const getFontWeightForFace = (face: string | undefined, fallback: any): any => {
  if (!face) return fallback;
  if (face.includes('300') || face.includes('Light'))    return '300';
  if (face.includes('400') || face.includes('Regular'))  return '400';
  if (face.includes('500') || face.includes('Medium'))   return '500';
  if (face.includes('600') || face.includes('SemiBold')) return '600';
  if (face.includes('700') || face.includes('Bold'))     return '700';
  return fallback; // system fonts — keep original
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  const flattenedStyle = StyleSheet.flatten([
    { color: theme[themeColor ?? 'text'] },
    type === 'default'     && styles.default,
    type === 'title'       && styles.title,
    type === 'small'       && styles.small,
    type === 'smallBold'   && styles.smallBold,
    type === 'subtitle'    && styles.subtitle,
    type === 'link'        && styles.link,
    type === 'linkPrimary' && styles.linkPrimary,
    type === 'code'        && styles.code,
    style,
  ]) as any;

  const fontWeight   = flattenedStyle?.fontWeight ?? '500';
  const customFamily = flattenedStyle?.fontFamily;

  // System mono fonts are not loaded via useFonts — keep as-is
  const monoValues = ['monospace', 'ui-monospace', 'var(--font-mono)'];
  const isMono = !!customFamily && (
    customFamily === Fonts?.mono || monoValues.includes(customFamily)
  );

  const resolvedFamily = isMono
    ? customFamily
    : getFontFamily(fontWeight, customFamily);

  const finalStyle = {
    ...flattenedStyle,
    fontFamily: resolvedFamily,
    // On Android, specifying BOTH a custom fontFamily key (e.g. 'SpaceGrotesk_700Bold')
    // and a numeric/bold fontWeight causes the system to fallback to Roboto because
    // it tries to find the weight variant within a single-font family.
    // Omiting fontWeight ensures the correct custom font asset file is resolved directly.
    fontWeight: isMono ? fontWeight : undefined,
  };

  return <Text style={finalStyle} {...rest} />;
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    lineHeight: 52,
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: '700',
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 14,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 14,
    color: '#3c87f7',
  },
  code: {
    fontFamily: Fonts?.mono,
    fontWeight: Platform.select({ android: '700' }) ?? '500',
    fontSize: 12,
  },
});
