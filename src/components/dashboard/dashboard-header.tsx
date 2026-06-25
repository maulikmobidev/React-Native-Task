import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Spacing } from '@/constants/theme';

export function DashboardHeader() {
  const theme = useTheme();
  
  // Notification Bell animation
  const bellScale = useSharedValue(1);
  const animatedBellStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: bellScale.value }],
    };
  });

  const handlePressBell = () => {
    bellScale.value = withSpring(1.2, { damping: 4, stiffness: 300 }, () => {
      bellScale.value = withSpring(1);
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {/* Peach/Orange Avatar Bubble with a clean server/hub icon */}
        <View style={[styles.avatar, { backgroundColor: '#F2A87A' }]}>
          <Svg width="16" height="22" viewBox="0 0 16 22" fill="none">
            <Rect x="1" y="1" width="14" height="20" rx="3.5" fill="#FFFFFF" />
            <Rect x="4" y="4" width="8" height="5" rx="1" fill="#E2E8F0" />
            <Circle cx="8" cy="14" r="2" fill="#E2E8F0" />
          </Svg>
        </View>
        <ThemedText style={styles.brandText}>EcoSync</ThemedText>
      </View>

      <Pressable onPress={handlePressBell}>
        <Animated.View style={[styles.bellButton, animatedBellStyle]}>
          <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={theme.text} strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </Svg>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    fontFamily: 'SpaceGrotesk',
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
