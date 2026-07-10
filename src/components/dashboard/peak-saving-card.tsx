import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Spacing } from '@/constants/theme';

export function PeakSavingCard() {
  const theme = useTheme();

  // Solid decorative color for the lightning bolt silhouette
  const boltColor = theme.background === '#F8FAFC' ? '#F1F5F9' : '#151D30';

  return (
    <Card delay={0} style={styles.card}>
      {/* Background Lightning Bolt decoration (solid fill silhouette) */}
      <View style={styles.boltWrapper}>
        <Svg width="150" height="150" viewBox="0 0 24 24" fill={boltColor}>
          <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </Svg>
      </View>

      <View style={styles.content}>
        <ThemedText style={styles.title}>Peak Saving Window</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
          Lower rates available between 11 PM and 5 AM. Schedule your EV charge now.
        </ThemedText>

        <Button
          title="Schedule Now"
          variant="primary"
          style={styles.button}
          onPress={() => {}}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    position: 'relative',
    padding: Spacing.four,
    borderRadius: 32,
  },
  boltWrapper: {
    position: 'absolute',
    bottom: -30,
    right: -20,
    zIndex: 1,
  },
  content: {
    zIndex: 2,
    gap: 12,
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 20,                    // text-xl
    fontWeight: '700',               // font-bold
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    maxWidth: '85%',
  },
  button: {
    height: 48,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    borderRadius: 14,
    marginTop: 6,
  },
});
