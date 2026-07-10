import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Spacing } from '@/constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ConcentricRingsProps {
  energyValue: number; // e.g. 12.4
  energyMax?: number; // e.g. 20
  waterValue: number; // e.g. 240
  waterMax?: number; // e.g. 300
}

export function ConcentricRings({
  energyValue,
  energyMax = 20,
  waterValue,
  waterMax = 300,
}: ConcentricRingsProps) {
  const theme = useTheme();

  // SVG parameters
  const size = 280;
  const strokeWidthOuter = 18;
  const strokeWidthInner = 14;
  const center = size / 2;

  // Outer ring calculation
  const radiusOuter = 120;
  const circOuter = 2 * Math.PI * radiusOuter; // ~753.98

  // Inner ring calculation
  const radiusInner = 94;
  const circInner = 2 * Math.PI * radiusInner; // ~590.62

  // Animation values
  const energyAnim = useSharedValue(0);
  const waterAnim = useSharedValue(0);

  useEffect(() => {
    // Smooth timing transition for the progress ring values
    energyAnim.value = withTiming(energyValue / energyMax, {
      duration: 1500,
      easing: Easing.out(Easing.quad),
    });
    waterAnim.value = withTiming(waterValue / waterMax, {
      duration: 1500,
      easing: Easing.out(Easing.quad),
    });
  }, [energyValue, waterValue]);

  // Animated props for outer (energy) ring
  const outerCircleProps = useAnimatedProps(() => {
    const strokeDashoffset = circOuter * (1 - energyAnim.value);
    return {
      strokeDashoffset,
    };
  });

  // Animated props for inner (water) ring
  const innerCircleProps = useAnimatedProps(() => {
    const strokeDashoffset = circInner * (1 - waterAnim.value);
    return {
      strokeDashoffset,
    };
  });

  // Theme-specific track background (soft blueish gray in light, deep slate in dark)
  const trackColor = theme.background === '#F8FAFC' ? '#EBF2FC' : '#16223F';

  // Theme-specific active blue color (rich royal blue in light mode)
  const waterActiveColor = theme.background === '#F8FAFC' ? '#0060E6' : '#3B82F6';

  return (
    <View style={styles.container}>
      <View style={styles.chartWrapper}>
        <Svg width={size} height={size}>
          <G rotation="-90" origin={`${center}, ${center}`}>
            {/* Outer Ring Background (Energy) */}
            <Circle
              cx={center}
              cy={center}
              r={radiusOuter}
              fill="transparent"
              stroke={trackColor}
              strokeWidth={strokeWidthOuter}
            />
            {/* Outer Ring Active Progress (Green) */}
            <AnimatedCircle
              cx={center}
              cy={center}
              r={radiusOuter}
              fill="transparent"
              stroke={theme.primaryAccent}
              strokeWidth={strokeWidthOuter}
              strokeDasharray={circOuter}
              animatedProps={outerCircleProps}
              strokeLinecap="round"
            />

            {/* Inner Ring Background (Water) */}
            <Circle
              cx={center}
              cy={center}
              r={radiusInner}
              fill="transparent"
              stroke={trackColor}
              strokeWidth={strokeWidthInner}
            />
            {/* Inner Ring Active Progress (Blue) */}
            <AnimatedCircle
              cx={center}
              cy={center}
              r={radiusInner}
              fill="transparent"
              stroke={waterActiveColor}
              strokeWidth={strokeWidthInner}
              strokeDasharray={circInner}
              animatedProps={innerCircleProps}
              strokeLinecap="round"
            />
          </G>
        </Svg>

        {/* Text values aligned in the center of the concentric rings */}
        <View style={styles.centerContent}>
          <ThemedText style={styles.largeValue}>{energyValue.toFixed(1)}</ThemedText>
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            KWH TODAY
          </ThemedText>

          {/* Water info layout (Blue water droplet filled and value) */}
          <View style={styles.waterInfo}>
            <Svg width="16" height="20" viewBox="0 0 24 24" fill={waterActiveColor}>
              <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </Svg>
            <ThemedText style={[styles.waterText, { color: waterActiveColor }]}>
              {waterValue}L
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.four,
  },
  chartWrapper: {
    position: 'relative',
    width: 280,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeValue: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 56,                    // text-5xl (3.5rem)
    fontWeight: '700',               // font-bold
    letterSpacing: -2,
    lineHeight: 60,
  },
  subtitle: {
    fontFamily: 'Inter_500Medium',      // font-medium (label font = Inter)
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 2.0,
    marginTop: 6,
  },
  waterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },
  waterText: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 20,                    // text-xl
    fontWeight: '700',               // font-bold
  },
});
