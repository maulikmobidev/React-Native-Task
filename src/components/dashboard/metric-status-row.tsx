import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Spacing } from '@/constants/theme';

export function MetricStatusRow() {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.metricItemLeft}>
        <ThemedText style={styles.label} themeColor="textSecondary">
          ENERGY EFFICIENCY
        </ThemedText>
        <View style={styles.valueRow}>
          <ThemedText style={[styles.value, { color: theme.primary }]}>
            88%
          </ThemedText>
          <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M3 17l5-5 5 5 8-8" />
            <Path d="M14 9h7v7" />
          </Svg>
        </View>
      </View>

      <View style={styles.metricItemRight}>
        <ThemedText style={styles.label} themeColor="textSecondary">
          RESOURCE HEALTH
        </ThemedText>
        <ThemedText style={[styles.value, { color: theme.text }]}>
          Optimal
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
  },
  metricItemLeft: {
    alignItems: 'flex-start',
    gap: 4,
  },
  metricItemRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 30,
    fontFamily: 'SpaceGrotesk-Bold',
  },
});
