import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Path, Line, Polyline } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';

export function SavingsCard() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Rich green background matching mockup
  const bgGreen = isDark ? '#064E3B' : '#006B38';
  const labelColor = isDark ? '#A7F3D0' : '#BBFFD7';

  return (
    <Card
      delay={0}
      onPress={() => {}}
      style={[
        styles.card,
        {
          backgroundColor: bgGreen,
          borderColor: 'transparent',
          shadowOpacity: 0,
          elevation: 0,
        },
      ]}
    >
      {/* Top icon row: bolt left, arrow-up-right right */}
      <View style={styles.topRow}>
        {/* Lightning bolt icon */}
        <Svg width="20" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
          <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </Svg>

        {/* Arrow up-right icon */}
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <Line x1="7" y1="17" x2="17" y2="7" />
          <Polyline points="7 7 17 7 17 17" />
        </Svg>
      </View>

      {/* Value + label stacked below bolt */}
      <ThemedText style={styles.value}>-$42.00</ThemedText>
      <ThemedText style={[styles.label, { color: labelColor }]}>
        Estimated Savings this month
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    paddingHorizontal: 22,
    borderRadius: 20,
    gap: 0,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 2,
  },
  value: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'SpaceGrotesk_700Bold',
    letterSpacing: -0.9,
    lineHeight: 42,
    marginTop: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.1,
    marginTop: 4,
  },
});

