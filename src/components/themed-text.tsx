import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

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

const getFontFamily = (fontWeight: any, familyName?: string): string => {
  if (familyName && (
    familyName.startsWith('SpaceGrotesk_') ||
    familyName.startsWith('Inter_')
  )) {
    return familyName;
  }

  if (familyName && FONT_ALIAS_MAP[familyName]) {
    return FONT_ALIAS_MAP[familyName];
  }

  const normalized = familyName ? familyName.toLowerCase().replace(/[\s\-_]/g, '') : '';
  const isSpaceGrotesk = normalized.includes('spacegrotesk');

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
      return isSpaceGrotesk ? 'SpaceGrotesk_500Medium' : 'Inter_500Medium';
  }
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
