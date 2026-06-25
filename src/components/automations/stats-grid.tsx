import React from 'react';
import { View, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

export function StatsGrid() {
  const theme = useTheme();
  const isLight = theme.background === '#F8FAFC';

  // Soft blue-gray flat card background matching mockup
  const cardBg = isLight ? '#F0F4FC' : '#111827';
  const labelColor = isLight ? '#475569' : '#9CA3AF';
  const valueColor = isLight ? '#0B2240' : '#F8FAFC';
  const greenValueColor = isLight ? '#006B38' : '#00D166';

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* 1. Daily Savings */}
        <Card
          delay={0}
          style={[
            styles.gridItem,
            {
              backgroundColor: cardBg,
              borderWidth: 0,
              shadowOpacity: 0,
              elevation: 0,
            },
          ]}
        >
          <ThemedText style={[styles.label, { color: labelColor }]}>
            DAILY SAVINGS
          </ThemedText>
          <ThemedText style={[styles.value, { color: valueColor }]}>$4.20</ThemedText>
        </Card>

        {/* 2. Carbon Offset */}
        <Card
          delay={0}
          style={[
            styles.gridItem,
            {
              backgroundColor: cardBg,
              borderWidth: 0,
              shadowOpacity: 0,
              elevation: 0,
            },
          ]}
        >
          <ThemedText style={[styles.label, { color: labelColor }]}>
            {"CARBON\nOFFSET"}
          </ThemedText>
          <ThemedText style={[styles.value, { color: valueColor }]}>12.4kg</ThemedText>
        </Card>
      </View>

      <View style={styles.row}>
        {/* 3. Efficiency Score */}
        <Card
          delay={0}
          style={[
            styles.gridItem,
            {
              backgroundColor: cardBg,
              borderWidth: 0,
              shadowOpacity: 0,
              elevation: 0,
            },
          ]}
        >
          <ThemedText style={[styles.label, { color: labelColor }]}>
            {"EFFICIENCY\nSCORE"}
          </ThemedText>
          <ThemedText style={[styles.value, { color: greenValueColor }]}>
            94/100
          </ThemedText>
        </Card>

        {/* 4. Grid Health */}
        <Card
          delay={0}
          style={[
            styles.gridItem,
            {
              backgroundColor: cardBg,
              borderWidth: 0,
              shadowOpacity: 0,
              elevation: 0,
            },
          ]}
        >
          <ThemedText style={[styles.label, { color: labelColor }]}>
            GRID HEALTH
          </ThemedText>
          <ThemedText style={[styles.value, { color: valueColor }]}>Stable</ThemedText>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  gridItem: {
    flex: 1, // Split row width evenly
    padding: 20, // Generous card padding
    gap: 8,
    borderRadius: 20, // Smooth rounded corners
  },
  label: {
    fontSize: 13, // Enlarged and readable labels
    fontWeight: '700',
    letterSpacing: 0.5,
    lineHeight: 16, // Prevent vertical line overlap on multiline labels
  },
  value: {
    fontSize: 32, // Large, prominent metric numbers
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 36,
    fontFamily: 'SpaceGrotesk-Bold',
  },
});
