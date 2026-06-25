import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

const getFontFamily = (fontWeight: any, familyName?: string) => {
  // If a fully-qualified named font is already specified (e.g., 'SpaceGrotesk-Bold', 'Inter-Medium'),
  // pass it through directly without re-mapping
  if (familyName && (familyName.startsWith('SpaceGrotesk-') || familyName.startsWith('Inter-'))) {
    return familyName;
  }

  const normalized = familyName ? familyName.toLowerCase().replace(/[\s-_]/g, '') : '';
  const isSpaceGrotesk = normalized.includes('spacegrotesk');

  const prefix = isSpaceGrotesk ? 'SpaceGrotesk' : 'Inter';

  switch (String(fontWeight)) {
    case '300':
    case 'light':
      return isSpaceGrotesk ? 'SpaceGrotesk-Light' : 'Inter-Regular';
    case '400':
    case 'normal':
      return `${prefix}-Regular`;
    case '500':
      return `${prefix}-Medium`;
    case '600':
      return `${prefix}-SemiBold`;
    case '700':
    case 'bold':
      return `${prefix}-Bold`;
    case '800':
      return `${prefix}-Bold`; // Both use -Bold at 800 weight
    default:
      return `${prefix}-Medium`;
  }
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  const flattenedStyle = StyleSheet.flatten([
    { color: theme[themeColor ?? 'text'] },
    type === 'default' && styles.default,
    type === 'title' && styles.title,
    type === 'small' && styles.small,
    type === 'smallBold' && styles.smallBold,
    type === 'subtitle' && styles.subtitle,
    type === 'link' && styles.link,
    type === 'linkPrimary' && styles.linkPrimary,
    type === 'code' && styles.code,
    style,
  ]) as any;

  const fontWeight = flattenedStyle?.fontWeight ?? '500';
  const customFamily = flattenedStyle?.fontFamily;
  const isMono = customFamily === Fonts.mono;

  const finalStyle = {
    ...flattenedStyle,
    fontFamily: isMono ? Fonts.mono : getFontFamily(fontWeight, customFamily),
  };

  return (
    <Text
      style={finalStyle}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 700,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
  },
  title: {
    fontSize: 48,
    fontWeight: 600,
    lineHeight: 52,
    fontFamily: 'SpaceGrotesk-Bold',
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: 600,
    fontFamily: 'SpaceGrotesk-Bold',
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
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
