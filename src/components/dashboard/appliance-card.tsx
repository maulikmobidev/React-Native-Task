import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

interface ApplianceCardProps {
  title: string;
  icon: React.ReactNode;
  isActive: boolean;
  onToggle: () => void;
  drawValue: number; // e.g. 1.2
  drawMax?: number; // e.g. 3.0
  drawUnit?: string; // e.g. "kW"
}

export function ApplianceCard({
  title,
  icon,
  isActive,
  onToggle,
  drawValue,
  drawMax = 3.0,
  drawUnit = 'kW',
}: ApplianceCardProps) {
  const theme = useTheme();

  // Animation values for custom toggle switch
  const switchTranslate = useSharedValue(isActive ? 20 : 2);
  const progressWidth = useSharedValue(0);

  // Calculate draw percentage
  const percentage = Math.min((drawValue / drawMax) * 100, 100);

  useEffect(() => {
    switchTranslate.value = withSpring(isActive ? 20 : 2, {
      damping: 15,
      stiffness: 180,
    });
    
    // Smooth timing transition for the progress bar width
    progressWidth.value = withTiming(isActive ? percentage : 0, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
  }, [isActive, percentage]);

  const animatedSwitchStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: switchTranslate.value }],
    };
  });

  const animatedProgressStyle = useAnimatedStyle(() => {
    return {
      width: `${progressWidth.value}%`,
    };
  });

  // Dynamic colors for state changes
  const cardBg = theme.background === '#F8FAFC' ? '#F0F4FC' : '#131B2E';
  
  // Icon bubble background: soft teal/mint when active, grey when inactive
  const iconBg = isActive
    ? (theme.background === '#F8FAFC' ? '#D2F5EC' : '#14382F')
    : (theme.background === '#F8FAFC' ? '#E2E8F0' : '#1F2937');

  // Intercept the icon component and clone it with dynamic colors based on active state
  const activeIconColor = theme.background === '#F8FAFC' ? '#006B38' : '#00D166';
  const inactiveIconColor = theme.background === '#F8FAFC' ? '#64748B' : '#475569';
  const iconColor = isActive ? activeIconColor : inactiveIconColor;

  const renderedIcon = React.isValidElement(icon)
    ? React.cloneElement(icon as React.ReactElement<any>, {
        stroke: iconColor,
        // Also override fill if the svg shape relies on fill color (but keep "none" intact)
        fill: (icon as any).props.fill === 'none' ? 'none' : iconColor,
      })
    : icon;

  return (
    <Card
      delay={0}
      onPress={onToggle}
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
      <View style={styles.header}>
        {/* Rounded Icon Bubble (mint color when active, soft grey when inactive) */}
        <View style={[styles.iconBubble, { backgroundColor: iconBg }]}>
          {renderedIcon}
        </View>

        {/* Custom Animated Toggle Switch (visual representation only, card handles onPress) */}
        <View
          style={[
            styles.switchContainer,
            { backgroundColor: isActive ? theme.primary : '#CBD5E1' },
          ]}
        >
          <Animated.View
            style={[styles.switchCircle, animatedSwitchStyle]}
          />
        </View>
      </View>

      <View style={styles.body}>
        <ThemedText style={styles.title}>{title}</ThemedText>
      </View>

      <View style={styles.footer}>
        <View style={styles.drawTextRow}>
          <ThemedText style={styles.labelText} themeColor="textSecondary">
            Current Draw
          </ThemedText>
          <ThemedText style={styles.drawValue}>
            {isActive ? `${drawValue.toFixed(1)} ${drawUnit}` : `0.0 ${drawUnit}`}
          </ThemedText>
        </View>

        {/* Progress Bar showing load proportion (thickened & animated) */}
        <View style={styles.progressBg}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                backgroundColor: theme.primary,
              },
              animatedProgressStyle,
            ]}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    padding: 16,
    gap: 16,
    borderRadius: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBubble: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchContainer: {
    width: 44,
    height: 24,
    borderRadius: 12,
    padding: 2,
    justifyContent: 'center',
  },
  switchCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  body: {
    marginTop: 2,
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline
    fontSize: 18,                    // text-lg
    fontWeight: '700',               // font-bold
  },
  footer: {
    gap: 8,
  },
  drawTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelText: {
    fontSize: 12,        // text-sm (label)
    fontWeight: '400',   // normal weight (text-outline in HTML has no font-weight)
  },
  drawValue: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline font-bold
    fontSize: 14,                    // text-sm
    fontWeight: '700',               // font-bold
  },
  progressBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
});
