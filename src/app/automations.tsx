import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line, Polyline } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

// Import Reusable Dashboard & Automations Components
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { AutomationsHeader } from '@/components/automations/automations-header';
import { FlowCard } from '@/components/automations/flow-card';
import { StatsGrid } from '@/components/automations/stats-grid';
import { DarkFlowCard } from '@/components/automations/dark-flow-card';

export default function AutomationsScreen() {
  const theme = useTheme();

  // Automation Flow States
  const [ecoModeActive, setEcoModeActive] = useState(true);
  const [sprinklerActive, setSprinklerActive] = useState(true);
  const [evChargingActive, setEvChargingActive] = useState(true);

  const waterColor = theme.background === '#F8FAFC' ? '#0060E6' : '#3B82F6';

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
          {/* 2. Subheader for Automations Screen */}
          <AutomationsHeader />

          {/* 3. Automation Flow Card 1: Peak Hours Eco Mode */}
          <FlowCard
            type="eco"
            title={"Peak Hours Eco\nMode"}
            description={"Automatically dims lights\nand adjusts HVAC when\nenergy demand is\nhighest."}
            isActive={ecoModeActive}
            onToggle={() => setEcoModeActive(!ecoModeActive)}
            icon={
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.32a7.02 7.02 0 0 1-7.75 8.56l-1.25.12z" />
                <Path d="M19 2L11 12" />
              </Svg>
            }
            footerLeft={
              <View style={styles.miniIconWrapper}>
                <View style={styles.overlapIconContainer}>
                  <View style={[styles.miniCircle, { backgroundColor: ecoModeActive ? '#EBF2FC' : '#E2E8F0', zIndex: 2 }]}>
                    <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ecoModeActive ? "#0060E6" : "#64748B"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <Path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <Path d="M9 18h6" />
                    </Svg>
                  </View>
                  <View style={[styles.miniCircle, { backgroundColor: ecoModeActive ? '#EBF2FC' : '#E2E8F0', marginLeft: -8, zIndex: 1 }]}>
                    <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ecoModeActive ? "#0060E6" : "#64748B"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <Path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
                    </Svg>
                  </View>
                </View>
                <ThemedText style={[styles.footerLabel, { color: ecoModeActive ? '#475569' : '#94A3B8' }]}>
                  Influences 12 devices
                </ThemedText>
              </View>
            }
            footerRight={
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Svg width="14" height="16" viewBox="0 0 24 24" fill={ecoModeActive ? "#006B38" : "#94A3B8"}>
                  <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </Svg>
                <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <ThemedText style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 20, fontWeight: '700', lineHeight: 22, color: ecoModeActive ? '#006B38' : '#94A3B8' }}>
                    -15%
                  </ThemedText>
                  <ThemedText style={{ fontFamily: 'Inter_700Bold', fontSize: 12, fontWeight: '700', lineHeight: 14, color: ecoModeActive ? '#006B38' : '#94A3B8' }}>
                    kWh
                  </ThemedText>
                </View>
              </View>
            }
          />

          {/* 4. Automation Flow Card 2: Smart Sprinkler */}
          <FlowCard
            type="water"
            title="Smart Sprinkler"
            description={"Based on local rain forecast. Skips cycles\nwhen precipitation is predicted."}
            isActive={sprinklerActive}
            onToggle={() => setSprinklerActive(!sprinklerActive)}
            icon={
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={waterColor} strokeWidth="2.5">
                <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </Svg>
            }
            footerLeft={
              <View style={styles.miniIconWrapper}>
                <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={sprinklerActive ? "#0060E6" : "#64748B"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <Path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                </Svg>
                <ThemedText style={[styles.footerLabel, { color: sprinklerActive ? '#0A1D37' : '#94A3B8', marginLeft: 2 }]}>
                  80% Rain Chance
                </ThemedText>
              </View>
            }
            footerRight={
              <ThemedText style={[styles.idleText, { color: sprinklerActive ? '#0060E6' : '#94A3B8' }]}>
                IDLE
              </ThemedText>
            }
          />

          {/* 5. Metrics Stats Grid (Daily Savings, Carbon, etc.) */}
          <StatsGrid />

          {/* 6. Dark Flow Card: EV Scheduled Charging */}
          <DarkFlowCard
            title={"EV Scheduled\nCharging"}
            description={"Charges during\nlowest tariff rates\nbetween 12:00 AM\nand 5:00 AM."}
            isActive={evChargingActive}
            onToggle={() => setEvChargingActive(!evChargingActive)}
          />

          {/* 7. Bottom Standards footer */}
          <View style={styles.standardsFooter}>
            <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <Path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z" />
              <Path d="M9 12l2 2 4-4" />
            </Svg>
            <ThemedText style={styles.standardsText} themeColor="textSecondary">
              {"System algorithms are optimized for Northern\nEuropean Grid Standards"}
            </ThemedText>
          </View>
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
  miniIconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  overlapIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLabel: {
    fontFamily: 'Inter_400Regular',  // font-label text-sm (Inter, normal weight)
    fontSize: 13,                  // text-sm
    fontWeight: '400',
  },
  savingText: {
    fontSize: 15,
    fontWeight: '800',
  },
  idleText: {
    fontFamily: 'Inter_700Bold',      // font-bold (label font = Inter)
    fontSize: 11,                  // text-xs
    fontWeight: '700',             // font-bold
    letterSpacing: 1.0,            // tracking-widest
    textTransform: 'uppercase',
  },
  standardsFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: Spacing.two,
    marginTop: 20,
    paddingBottom: 40,
  },
  standardsText: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    flex: 1,
  },
});
