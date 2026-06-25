import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { Collapsible } from '@/components/ui/collapsible';

export default function ExploreScreen() {
  const theme = useTheme();
  const [search, setSearch] = useState('');

  const tips = [
    {
      title: 'Optimize Peak Hours',
      summary: 'Automatically schedule energy consumption during low-tariff off-peak times.',
      details: 'By analyzing your local utility grid tariff rates, EcoSync shifts high-power operations (like thermal storage or EV charging) to off-peak periods, saving up to 35% on daily energy bills.',
    },
    {
      title: 'Solar Inverter Syncing',
      summary: 'Align household consumption with peak solar generation periods.',
      details: 'Sync your appliances directly with real-time solar inverter outputs. When solar generation exceeds household baseline loads, EcoSync fires up deferrable loads to absorb excess generation.',
    },
    {
      title: 'Dynamic Battery Management',
      summary: 'Maintain battery health and charge reserves dynamically.',
      details: 'Utilizing local weather prediction models, EcoSync prepares battery reserves prior to storms or grid strain, ensuring power resiliency without wasting cycle lifetime.',
    },
  ];

  const filteredTips = tips.filter(
    (tip) =>
      tip.title.toLowerCase().includes(search.toLowerCase()) ||
      tip.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.appName} themeColor="textSecondary">
              VERIDIAN FLOW
            </ThemedText>
            <ThemedText type="subtitle" style={styles.title}>
              Explore Nodes
            </ThemedText>
          </View>
        </View>

        {/* Search */}
        <Input
          placeholder="Search guidelines and features..."
          value={search}
          onChangeText={setSearch}
          containerStyle={styles.searchBar}
        />

        {/* Guideline Tips Section */}
        <View style={styles.guidelinesSection}>
          <ThemedText type="smallBold" style={styles.sectionTitle}>
            RECOMMENDED FOR YOU
          </ThemedText>
          
          <View style={styles.tipsList}>
            {filteredTips.map((tip, index) => (
              <Card key={index} delay={index * 100} style={styles.tipCard}>
                <View style={styles.tipHeader}>
                  <View style={[styles.tipIconBubble, { backgroundColor: theme.backgroundSelected }]}>
                    <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.5">
                      <Path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <Path d="M12 16v-4" />
                      <Path d="M12 8h.01" />
                    </Svg>
                  </View>
                  <View style={styles.tipTitleGroup}>
                    <ThemedText style={styles.tipTitle}>{tip.title}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {tip.summary}
                    </ThemedText>
                  </View>
                </View>
                
                <Collapsible title="Learn dynamic configuration">
                  <ThemedText type="small" themeColor="textSecondary" style={styles.tipDetails}>
                    {tip.details}
                  </ThemedText>
                  <Button
                    title="Activate Optimization Node"
                    variant="outlined"
                    style={styles.activateButton}
                    onPress={() => {}}
                  />
                </Collapsible>
              </Card>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 130, // Clearance for custom tab bar
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Platform.OS === 'web' ? Spacing.four : 0,
    gap: Spacing.three,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    paddingVertical: Spacing.two,
  },
  appName: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    marginTop: Spacing.half,
    fontWeight: '800',
  },
  searchBar: {
    marginBottom: Spacing.two,
  },
  guidelinesSection: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 1.2,
    color: '#64748B',
  },
  tipsList: {
    gap: Spacing.three,
  },
  tipCard: {
    gap: Spacing.three,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  tipIconBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.half,
  },
  tipTitleGroup: {
    flex: 1,
    gap: Spacing.half,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  tipDetails: {
    lineHeight: 20,
    marginBottom: Spacing.three,
  },
  activateButton: {
    height: 40,
    borderRadius: 12,
  },
});
