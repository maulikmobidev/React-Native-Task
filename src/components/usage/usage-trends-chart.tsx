import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
} from 'react-native-reanimated';
import Svg, { Rect, Text as SvgText, G, Defs, ClipPath } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

export function UsageTrendsChart() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // 7-day data comparison
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  // Simulated stats
  const energyData = [12, 15, 19, 23, 13, 10, 14]; // max ~24
  const waterData = [320, 280, 420, 240, 290, 220, 310]; // max ~450
  
  // Thursday is highlighted today (index 3)
  const activeDayIndex = 3;

  // Chart settings
  const width = 340;
  const height = 230;
  const bottomY = 190; // baseline for bars

  // Chart bars rendered at full height — no entry animation
  const animScale = useSharedValue(1);

  return (
    <Card delay={50} style={styles.card}>
      {/* Title & Legend Header Container */}
      <View style={styles.headerContainer}>
        <ThemedText style={styles.title}>Usage Trends</ThemedText>

        <View style={styles.subheaderRow}>
          {/* Subheading (7-Day Resource Comparison wrapped exactly as mockup) */}
          <ThemedText style={styles.subtitle}>
            {"7-Day Resource\nComparison"}
          </ThemedText>

          {/* Legend Stacks (Energy and Water) */}
          <View style={styles.legendRow}>
            {/* Energy (kWh) Legend */}
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.primary }]} />
              <View style={styles.legendTextStack}>
                <ThemedText style={styles.legendMainText}>Energy</ThemedText>
                <ThemedText style={styles.legendSubText} themeColor="textSecondary">(kWh)</ThemedText>
              </View>
            </View>

            {/* Water (L) Legend */}
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.secondary }]} />
              <View style={styles.legendTextStack}>
                <ThemedText style={styles.legendMainText}>Water</ThemedText>
                <ThemedText style={styles.legendSubText} themeColor="textSecondary">(L)</ThemedText>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* SVG Bar Chart container */}
      <View style={styles.chartWrapper}>
        <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
          <Defs>
            {/* Clip path from top to bottomY to make bar bottoms perfectly flat */}
            <ClipPath id="barClip">
              <Rect x="0" y="0" width={width} height={bottomY} />
            </ClipPath>
          </Defs>

          {/* Group containing bars, clipped at bottomY */}
          <G clipPath="url(#barClip)">
            {days.map((day, idx) => {
              const isToday = idx === activeDayIndex;

              // Compute heights scaled to bounds (max height of 145px)
              const eHeight = (energyData[idx] / 24) * 145;
              const wHeight = (waterData[idx] / 450) * 145;

              const dayCenter = 28 + idx * 46;

              // X positions for side-by-side bars
              const eX = dayCenter - 7;
              const wX = dayCenter + 1;

              const isLight = theme.background === '#F8FAFC';
              const eColor = isToday 
                ? theme.primary 
                : (isLight ? '#D2F4E3' : '#163B2B');
              const wColor = isToday 
                ? theme.secondary 
                : (isLight ? '#E2ECFA' : '#1D3A6F');

              // Animated heights (overshoot by 6px to fully push rounded bottom below baseline)
              const eAnimatedProps = useAnimatedProps(() => {
                const currentHeight = eHeight * animScale.value;
                return {
                  y: bottomY - currentHeight,
                  height: currentHeight > 0 ? currentHeight + 6 : 0,
                };
              });

              const wAnimatedProps = useAnimatedProps(() => {
                const currentHeight = wHeight * animScale.value;
                return {
                  y: bottomY - currentHeight,
                  height: currentHeight > 0 ? currentHeight + 6 : 0,
                };
              });

              return (
                <G key={`bars-${idx}`}>
                  {/* Energy bar */}
                  <AnimatedRect
                    x={eX}
                    width="6"
                    rx="3"
                    fill={eColor}
                    animatedProps={eAnimatedProps}
                  />

                  {/* Water bar */}
                  <AnimatedRect
                    x={wX}
                    width="6"
                    rx="3"
                    fill={wColor}
                    animatedProps={wAnimatedProps}
                  />
                </G>
              );
            })}
          </G>

          {/* Render text outside the ClipPath so it is not clipped */}
          {days.map((day, idx) => {
            const isToday = idx === activeDayIndex;
            const dayCenter = 28 + idx * 46;

            return (
              <SvgText
                key={`label-${idx}`}
                x={dayCenter}
                y={bottomY + 18}
                fontSize="10"
                fontWeight="700"
                fontFamily="Inter_700Bold"
                fill={isToday ? (theme.background === '#F8FAFC' ? '#0F172A' : '#F8FAFC') : '#94A3B8'}
                textAnchor="middle"
              >
                {day}
              </SvgText>
            );
          })}
        </Svg>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.four,
    gap: Spacing.four,
  },
  headerContainer: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'SpaceGrotesk_700Bold',
    letterSpacing: -0.5,
    lineHeight: 28,
  },
  subheaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#64748B',
    lineHeight: 22,
  },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendTextStack: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  legendMainText: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 14,
  },
  legendSubText: {
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 12,
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
