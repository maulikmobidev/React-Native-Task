import React from 'react';
import { View, StyleSheet, ScrollView, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { Card } from '@/components/ui/card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export default function SettingsScreen() {
  const theme = useTheme();

  const settingsOptions = [
    { title: 'Profile & Account', subtitle: 'Manage personal data and credentials' },
    { title: 'Connected Hubs', subtitle: 'View system link status and connected nodes' },
    { title: 'Notifications', subtitle: 'Configure alert triggers and intervals' },
    { title: 'Developer Tools', subtitle: 'Access sandbox configs and raw parameters' },
  ];

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ThemedText style={styles.appName} themeColor="textSecondary">
            VERIDIAN FLOW
          </ThemedText>
          <ThemedText type="subtitle" style={styles.title}>
            Settings
          </ThemedText>
        </View>

        <View style={styles.list}>
          {settingsOptions.map((option, idx) => (
            <Card key={idx} delay={idx * 50} style={styles.card}>
              <Pressable style={styles.optionButton}>
                <View style={styles.optionInfo}>
                  <ThemedText style={styles.optionTitle}>{option.title}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {option.subtitle}
                  </ThemedText>
                </View>
                <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.textSecondary} strokeWidth="2.5">
                  <Path d="M9 18l6-6-6-6" />
                </Svg>
              </Pressable>
            </Card>
          ))}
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
    paddingBottom: 130,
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
  list: {
    gap: Spacing.three,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.four,
  },
  optionInfo: {
    gap: Spacing.half,
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
});
