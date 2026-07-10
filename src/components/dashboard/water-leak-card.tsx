import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

export function WaterLeakCard() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const cardBg = isDark ? '#004BB3' : '#0060E6';

  return (
    <Card
      delay={0}
      style={[
        styles.card,
        {
          backgroundColor: cardBg,
          borderColor: 'transparent',
          shadowColor: cardBg,
          shadowOpacity: 0.15,
          shadowRadius: 20,
        },
      ]}
    >
      <View style={styles.iconWrapper}>
        <Svg width="22" height="27" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </Svg>
      </View>

      <View style={styles.textContainer}>
        <ThemedText style={styles.title}>Water Leak Alert</ThemedText>
        <ThemedText style={styles.description}>
          No abnormal flow detected in the main line today.
        </ThemedText>
      </View>

      <ThemedText style={styles.statusText}>Secure</ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 20,
    padding: Spacing.five,
    borderRadius: 32,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  textContainer: {
    gap: 6,
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 18,                    // text-lg
    fontWeight: '700',               // font-bold
    color: '#FFFFFF',
  },
  description: {
    fontSize: 14,        // text-sm
    fontWeight: '400',   // normal (Inter body)
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 22,
  },
  statusText: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 24,                    // text-2xl
    fontWeight: '700',               // font-bold
    color: '#FFFFFF',
    marginTop: 8,
  },
});
