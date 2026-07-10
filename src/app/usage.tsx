import React from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Line } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

// Import Reusable Dashboard & Usage Components
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { WeeklyInsightCard } from '@/components/usage/weekly-insight-card';
import { SavingsCard } from '@/components/usage/savings-card';
import { UsageTrendsChart } from '@/components/usage/usage-trends-chart';
import { ConsumerListCard } from '@/components/usage/consumer-list-card';
import { SmartTipCard } from '@/components/usage/smart-tip-card';

export default function UsageScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Sticky Header at the top of the screen */}
      <View style={[styles.headerContainer, { backgroundColor: theme.background }]}>
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerSafeArea}>
          <DashboardHeader />
        </SafeAreaView>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.safeArea}>
          {/* 2. Weekly insight card (Gradient backdrop) */}
          <WeeklyInsightCard />

          {/* 3. Estimated Savings card (Green backdrop) */}
          <SavingsCard />

          {/* 4. Usage trends chart (Dual-bar comparatives) */}
          <UsageTrendsChart />

          {/* 5. Top Consumers list section */}
          <View style={styles.consumersSection}>
            <ThemedText style={styles.sectionTitle}>Top Consumers</ThemedText>
            
            <View style={styles.consumersList}>
              {/* Consumer 1: HVAC */}
              <ConsumerListCard
                title="HVAC System"
                value="84.2 kWh"
                progress={0.72}
                badgeText="+4% vs LW"
                badgeType="increase"
                type="energy"
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Line x1="12" y1="2" x2="12" y2="22" />
                    <Line x1="2" y1="12" x2="22" y2="12" />
                    <Path d="M20 16.5L12 12l8-4.5" />
                    <Path d="M4 7.5L12 12l-8 4.5" />
                  </Svg>
                }
              />

              {/* Consumer 2: Dishwasher */}
              <ConsumerListCard
                title="Dishwasher"
                value="156 Liters"
                progress={0.48}
                badgeText="-12% vs LW"
                badgeType="decrease"
                type="water"
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.secondary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </Svg>
                }
              />

              {/* Consumer 3: EV Charger */}
              <ConsumerListCard
                title="EV Charger"
                value="52.0 kWh"
                progress={0.58}
                badgeText="Stable"
                badgeType="stable"
                type="energy"
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Path d="M18 10h-1.55a1 1 0 0 0-.77.36l-2.06 2.58a1 1 0 0 1-.77.36H9.5a1 1 0 0 1-.77-.36L6.67 10.36a1 1 0 0 0-.77-.36H4" />
                  </Svg>
                }
              />
            </View>
          </View>

          {/* 6. Smart optimization tip (Lavender backdrop) */}
          <SmartTipCard />
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    width: '100%',
    zIndex: 10,
  },
  headerSafeArea: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Platform.OS === 'web' ? Spacing.four : 0,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 120, // Clearance for bottom tab bar
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two, // Small gap below sticky header
    gap: Spacing.four,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  consumersSection: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 24,                    // text-2xl
    fontWeight: '700',               // font-bold
    paddingHorizontal: Spacing.one,
  },
  consumersList: {
    gap: Spacing.three,
  },
});
