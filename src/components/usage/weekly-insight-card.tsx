import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect, Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

export function WeeklyInsightCard() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Themed colors
  const cardBg = isDark ? '#111827' : '#F0F4FC';
  const badgeBg = isDark ? '#064E3B' : '#D1FAE5';
  const badgeTextColor = isDark ? '#34D399' : '#065F46';
  const headlineColor = isDark ? '#F8FAFC' : '#0B2240';
  const labelColor = isDark ? '#9CA3AF' : '#475569';
  const valueColor = isDark ? '#F8FAFC' : '#0B2240';
  const highlightColor = isDark ? '#00D166' : '#006B38';
  const glowColor = isDark ? '#0B3F24' : '#A3F7BF'; // soft green glow

  return (
    <Card
      delay={0}
      style={[
        styles.card,
        {
          backgroundColor: cardBg,
          borderWidth: 0,
          shadowOpacity: 0,
          elevation: 0,
        },
      ]}
    >
      {/* Top-Right Radial Glow (pointerEvents="none" for click-through) */}
      <View style={styles.glowContainer} pointerEvents="none">
        <Svg width="140" height="140" viewBox="0 0 100 100">
          <Defs>
            <RadialGradient
              id="weeklyGlow"
              cx="100%"
              cy="0%"
              rx="100%"
              ry="100%"
              fx="100%"
              fy="0%"
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0%" stopColor={glowColor} stopOpacity="1" />
              <Stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill="url(#weeklyGlow)" />
        </Svg>
      </View>

      <View style={styles.content}>
        {/* Weekly Insight Badge (with stylized leaf icon) */}
        <View style={[styles.badge, { backgroundColor: badgeBg }]}>
          <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={badgeTextColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.32a7.02 7.02 0 0 1-7.75 8.56l-1.25.12z" />
          </Svg>
          <ThemedText style={[styles.badgeText, { color: badgeTextColor }]}>
            WEEKLY INSIGHT
          </ThemedText>
        </View>

        {/* Insight Headline (Space Grotesk, large size, custom wrapping) */}
        <ThemedText style={[styles.headline, { color: headlineColor }]}>
          {"Your efficiency\nrose by "}<ThemedText style={[styles.headlineHighlight, { color: highlightColor }]}>12%</ThemedText>{"\nsince last\nMonday."}
        </ThemedText>

        {/* Metrics Row */}
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <ThemedText style={[styles.metricLabel, { color: labelColor }]}>
              Avg. Daily Energy
            </ThemedText>
            <ThemedText style={[styles.metricValue, { color: valueColor }]}>
              14.2 kWh
            </ThemedText>
          </View>
          <View style={styles.metricItem}>
            <ThemedText style={[styles.metricLabel, { color: labelColor }]}>
              Avg. Daily Water
            </ThemedText>
            <ThemedText style={[styles.metricValue, { color: valueColor }]}>
              420 L
            </ThemedText>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    borderRadius: 20,
    overflow: 'hidden',
  },
  glowContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 140,
    height: 140,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  content: {
    padding: 24,
    gap: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999, // Pill badge
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  headline: {
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 45,
    fontFamily: 'SpaceGrotesk_700Bold',
    letterSpacing: -0.9,
  },
  headlineHighlight: {
    fontSize: 36,
    fontWeight: '700',
    fontFamily: 'SpaceGrotesk_700Bold',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 40,
    marginTop: 8,
  },
  metricItem: {
    gap: 6,
  },
  metricLabel: {
    fontSize: 14,
    fontWeight: '400',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'SpaceGrotesk_700Bold',
    letterSpacing: -0.5,
  },
});
