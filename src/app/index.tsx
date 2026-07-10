import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Line } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

// Import Dashboard Subcomponents
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { ConcentricRings } from '@/components/dashboard/concentric-rings';
import { MetricStatusRow } from '@/components/dashboard/metric-status-row';
import { ApplianceCard } from '@/components/dashboard/appliance-card';
import { PeakSavingCard } from '@/components/dashboard/peak-saving-card';
import { WaterLeakCard } from '@/components/dashboard/water-leak-card';
import { Card } from '@/components/ui/card';

export default function HomeScreen() {
  const theme = useTheme();

  // Appliance States
  const [hvacActive, setHvacActive] = useState(true);
  const [evActive, setEvActive] = useState(true);
  const [solarActive, setSolarActive] = useState(true);

  // Dynamic calculations
  const hvacDraw = 1.2;
  const evDraw = 1.6;
  const solarDraw = 0.8;

  // Compute active systems count
  const activeSystemsCount = [hvacActive, evActive, solarActive].filter(Boolean).length;

  // Base energy level + active additions to simulate real-time load
  const baseEnergy = 8.8;
  const simulatedEnergyTotal =
    baseEnergy +
    (hvacActive ? hvacDraw : 0) +
    (evActive ? evDraw : 0) +
    (solarActive ? solarDraw : 0);

  // Simulate water usage total
  const simulatedWaterTotal = 240;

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
          {/* Overview dashboard block containing concentric metrics rings and efficiency status */}
          <View style={styles.overviewSection}>
            <ConcentricRings
              energyValue={simulatedEnergyTotal}
              energyMax={16.5}
              waterValue={simulatedWaterTotal}
              waterMax={400}
            />
            <MetricStatusRow />
          </View>

          {/* 4. Active Appliances panel */}
          <View style={styles.appliancesSection}>
            <View style={styles.sectionHeader}>
              <View>
                <ThemedText style={styles.sectionTitle}>Active Appliances</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {activeSystemsCount} {activeSystemsCount === 1 ? 'system' : 'systems'} drawing power
                </ThemedText>
              </View>
              <Pressable>
                <ThemedText style={[styles.viewAll, { color: theme.primary }]}>
                  View All
                </ThemedText>
              </Pressable>
            </View>

            {/* Horizontal Scroll view for appliance cards */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.appliancesScrollList}
            >
              {/* Appliance Card 1: HVAC */}
              <ApplianceCard
                title="HVAC"
                drawValue={hvacDraw}
                isActive={hvacActive}
                onToggle={() => setHvacActive(!hvacActive)}
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Line x1="12" y1="2" x2="12" y2="22" />
                    <Line x1="2" y1="12" x2="22" y2="12" />
                    <Path d="M20 16.5L12 12l8-4.5" />
                    <Path d="M4 7.5L12 12l-8 4.5" />
                    <Path d="M7.5 20L12 12 16.5 20" />
                    <Path d="M16.5 4L12 12 7.5 4" />
                  </Svg>
                }
              />

              {/* Appliance Card 2: EV Charger */}
              <ApplianceCard
                title="EV Charger"
                drawValue={evDraw}
                isActive={evActive}
                onToggle={() => setEvActive(!evActive)}
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Path d="M18 10h-1.55a1 1 0 0 0-.77.36l-2.06 2.58a1 1 0 0 1-.77.36H9.5a1 1 0 0 1-.77-.36L6.67 10.36a1 1 0 0 0-.77-.36H4" />
                    <Path d="M12 2v8" />
                    <Path d="M12 14v8" />
                  </Svg>
                }
              />

              {/* Appliance Card 3: Smart Plug */}
              <ApplianceCard
                title="Smart Plug"
                drawValue={solarDraw}
                isActive={solarActive}
                onToggle={() => setSolarActive(!solarActive)}
                icon={
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5">
                    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </Svg>
                }
              />
            </ScrollView>
          </View>

          {/* 5. Peak saving window */}
          <PeakSavingCard />

          {/* 6. Water leak alert */}
          <WaterLeakCard />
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
    paddingBottom: 120, // Clearance for flat bottom tab bar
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
  overviewSection: {
    gap: 20,
  },
  appliancesSection: {
    gap: Spacing.three,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.one,
  },
  sectionTitle: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 24,                    // text-2xl
    fontWeight: '700',               // font-bold
  },
  viewAll: {
    fontSize: 14,        // text-sm
    fontWeight: '600',   // font-semibold (Inter, no fontFamily override)
  },
  appliancesScrollList: {
    gap: Spacing.three,
    paddingRight: Spacing.four,
    paddingVertical: Spacing.one,
  },
});
