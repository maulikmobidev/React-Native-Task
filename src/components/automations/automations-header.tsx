import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Path, Line, Circle } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Button } from '../ui/button';
import { Spacing } from '@/constants/theme';

export function AutomationsHeader() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Dynamic colors for the Optimized badge matching mockup greens
  const badgeBg = isDark ? '#052E16' : '#42F58A';
  const badgeTextColor = isDark ? '#42F58A' : '#0B3F24';

  // Title and description dynamic styling
  const titleColor = isDark ? '#F8FAFC' : '#0B2240';
  const descColor = isDark ? '#9CA3AF' : '#475569';
  const highlightsColor = isDark ? '#4ADE80' : '#006236';

  // Filter button colors matching mockup charcoal / soft sky blue style
  const filterBg = isDark ? '#1F2937' : '#DCE9FD';
  const filterTextColor = isDark ? '#F3F4F6' : '#0B2240';

  // New Flow button colors
  const newFlowBg = isDark ? '#00D166' : '#005C2B';
  const newFlowTextColor = isDark ? '#0F172A' : '#FFFFFF';

  return (
    <View style={styles.container}>
      {/* Optimized status badge */}
      <View style={[styles.badge, { backgroundColor: badgeBg }]}>
        <ThemedText style={[styles.badgeText, { color: badgeTextColor }]}>
          OPTIMIZED
        </ThemedText>
      </View>

      {/* Title */}
      <ThemedText type="subtitle" style={[styles.title, { color: titleColor }]}>
        Automations
      </ThemedText>

      {/* Description */}
      <ThemedText style={[styles.description, { color: descColor }]}>
        The Luminous Engine is currently managing{' '}
        <ThemedText style={{ color: highlightsColor, fontFamily: 'Inter_700Bold', fontWeight: '700', fontStyle: 'italic', fontSize: 18 }}>
          7 active flows
        </ThemedText>{' '}
        to reduce your carbon footprint while maximizing grid efficiency.
      </ThemedText>

      {/* Action Buttons Row */}
      <View style={styles.buttonRow}>
        <Button
          title="Filter"
          variant="secondary"
          style={[
            styles.filterButton,
            {
              backgroundColor: filterBg,
              color: filterTextColor,
            },
          ]}
          icon={
            <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={filterTextColor} strokeWidth="2.5" strokeLinecap="round">
              <Line x1="4" y1="6" x2="20" y2="6" />
              <Line x1="4" y1="12" x2="20" y2="12" />
              <Line x1="4" y1="18" x2="20" y2="18" />
              <Circle cx="8" cy="6" r="2" fill={filterTextColor} stroke="none" />
              <Circle cx="16" cy="12" r="2" fill={filterTextColor} stroke="none" />
              <Circle cx="11" cy="18" r="2" fill={filterTextColor} stroke="none" />
            </Svg>
          }
        />
        <Button
          title="New Flow"
          variant="primary"
          style={[
            styles.newFlowButton,
            {
              backgroundColor: newFlowBg,
              color: newFlowTextColor,
            },
          ]}
          icon={
            <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={newFlowTextColor} strokeWidth="3" strokeLinecap="round">
              <Line x1="12" y1="5" x2="12" y2="19" />
              <Line x1="5" y1="12" x2="19" y2="12" />
            </Svg>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999, // fully rounded pill
  },
  badgeText: {
    fontFamily: 'Inter_700Bold',    // font-label font-bold
    fontSize: 12,                // text-xs
    fontWeight: '700',           // font-bold
    letterSpacing: 0.5,
  },
  title: {
    // HTML: font-headline text-5xl font-medium tracking-tighter
    // SpaceGrotesk at medium weight — NOT bold
    fontFamily: 'SpaceGrotesk_500Medium', // font-headline font-medium
    fontSize: 44,                      // text-5xl (~3rem)
    fontWeight: '500',                 // font-medium
    letterSpacing: -1.5,               // tracking-tighter
    lineHeight: 46,
  },
  description: {
    fontFamily: 'Inter_300Light',  // font-body font-light (closest we have is Regular)
    fontSize: 18,                  // text-lg
    fontWeight: '300',             // font-light
    lineHeight: 28,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  filterButton: {
    width: 115,
    height: 48,
    borderRadius: 14,
  },
  newFlowButton: {
    width: 165,
    height: 48,
    borderRadius: 14,
  },
});
