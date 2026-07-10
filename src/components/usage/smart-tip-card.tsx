import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Spacing } from '@/constants/theme';

export function SmartTipCard() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Card themes matching mockup exactly
  const cardBg = isDark ? '#1E1B4B' : '#EEF2FF';
  const bulbBg = isDark ? '#312E81' : '#D4E4FC'; // Soft light blue-grey bubble
  const bulbColor = isDark ? '#F8FAFC' : '#0B2240'; // Solid navy bulb in light mode
  
  const titleColor = isDark ? '#F8FAFC' : '#0B2240';
  const descColor = isDark ? '#C7D2FE' : '#475569';

  // Button style overrides
  const buttonBg = isDark ? '#00D166' : '#0B2240';
  const buttonTextColor = isDark ? '#0F172A' : '#FFFFFF';

  return (
    <Card
      delay={0}
      style={[
        styles.card,
        {
          backgroundColor: cardBg,
          borderColor: 'transparent',
          shadowOpacity: 0,
          elevation: 0,
        },
      ]}
    >
      <View style={styles.container}>
        {/* Bulb Icon Bubble (centered at top) */}
        <View style={[styles.bulbBubble, { backgroundColor: bulbBg }]}>
          <Svg width="20" height="20" viewBox="0 0 24 24" fill={bulbColor}>
            <Path d="M12 2C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2 18h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1z" />
          </Svg>
        </View>

        {/* Content Stack */}
        <View style={styles.textGroup}>
          <ThemedText style={[styles.title, { color: titleColor }]}>
            Smart Optimization Tip
          </ThemedText>
          <ThemedText style={[styles.description, { color: descColor }]}>
            {"Your hot water usage peaks between 7 AM and 8 AM. Shifting your dishwasher cycle to "}<ThemedText style={{ fontWeight: '700' }}>11 PM</ThemedText>{" could save you "}<ThemedText style={{ fontWeight: '700' }}>$14.50/month</ThemedText>{" on off-peak rates."}
          </ThemedText>
        </View>

        {/* Action Button (Centered with fixed width) */}
        <Button
          title="Automate Now"
          variant="primary"
          style={[
            styles.button,
            {
              backgroundColor: buttonBg,
              color: buttonTextColor,
            },
          ]}
          onPress={() => {}}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    borderRadius: 20,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
  },
  bulbBubble: {
    width: 52, // Slightly larger matching mockup
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  title: {
    fontSize: 20, // Mockup font size
    fontWeight: '700',
    fontFamily: 'SpaceGrotesk_700Bold',
    textAlign: 'center',
    lineHeight: 24,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  button: {
    height: 48,
    width: 180, // Centered fixed-width button
    borderRadius: 12,
    marginTop: 4,
    alignSelf: 'center',
  },
});
