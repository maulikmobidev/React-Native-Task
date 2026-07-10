import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

interface ConsumerListCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  badgeText: string;
  badgeType: 'increase' | 'decrease' | 'stable';
  progress: number; // 0 to 1
  type: 'energy' | 'water';
}

export function ConsumerListCard({
  title,
  value,
  icon,
  badgeText,
  badgeType,
  progress,
  type,
}: ConsumerListCardProps) {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Parse the numeric value and the unit from the passed string (e.g. "84.2 kWh")
  const [numVal, unitVal] = value.split(' ');

  // Tailored themed colors
  const cardBg = isDark ? '#111827' : '#F0F4FC';
  const iconBg = isDark ? '#1F2937' : '#E0F2FE'; // Soft sky blue icon bubble background
  const progressBg = isDark ? '#1F2937' : '#E2E8F0'; // Soft track background
  const progressColor = type === 'energy' 
    ? (isDark ? '#00D166' : '#006B38') // Green for energy
    : (isDark ? '#3B82F6' : '#0060E6'); // Blue for water

  const titleColor = isDark ? '#F8FAFC' : '#0B2240';
  const valueColor = isDark ? '#F8FAFC' : '#0B2240';
  const unitColor = isDark ? '#9CA3AF' : '#64748B';

  // Badge styling based on type matching mockup
  const getBadgeStyle = () => {
    switch (badgeType) {
      case 'increase':
        return { color: '#EF4444' }; // Red for increased draw
      case 'decrease':
        return { color: isDark ? '#34D399' : '#006B38' }; // Green for decreased draw
      case 'stable':
        return { color: '#64748B' }; // Gray for stable
      default:
        return { color: '#64748B' };
    }
  };

  const badgeStyle = getBadgeStyle();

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
      {/* Top Row: Icon bubble and badge */}
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
          {icon}
        </View>

        <View style={styles.badgeWrapper}>
          <ThemedText style={[styles.badgeText, { color: badgeStyle.color }]}>
            {badgeText}
          </ThemedText>
        </View>
      </View>

      {/* Middle Content Stack: Title & Value */}
      <View style={styles.contentStack}>
        <ThemedText style={[styles.title, { color: titleColor }]}>
          {title}
        </ThemedText>
        <View style={styles.valueRow}>
          <ThemedText style={[styles.value, { color: valueColor }]}>
            {numVal}
          </ThemedText>
          <ThemedText style={[styles.unit, { color: unitColor }]}>
            {unitVal}
          </ThemedText>
        </View>
      </View>

      {/* Bottom Row: Full-width progress bar */}
      <View style={[styles.progressBg, { backgroundColor: progressBg }]}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: progressColor,
              width: `${progress * 100}%`,
            },
          ]}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24, // Generous padding matching savings card
    borderRadius: 20,
    gap: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeWrapper: {
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,           // text-xs
    fontWeight: '700',      // font-bold
    letterSpacing: 0.2,
    // Inter (default body font) — no fontFamily override needed
  },
  contentStack: {
    gap: 4,
    width: '100%',
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 18,                    // text-lg
    fontWeight: '700',               // font-bold
    lineHeight: 24,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  value: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 24,                    // text-2xl
    fontWeight: '700',               // font-bold
    lineHeight: 30,
    letterSpacing: -0.6,
  },
  unit: {
    fontSize: 14,       // text-sm
    fontWeight: '400',  // font-label (Inter regular)
  },
  progressBg: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
    marginTop: 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
