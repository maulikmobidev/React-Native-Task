import React, { useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';
import { Spacing } from '@/constants/theme';

interface FlowCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isActive: boolean;
  onToggle: () => void;
  footerLeft: React.ReactNode;
  footerRight: React.ReactNode;
  cardStyle?: any;
  type?: 'eco' | 'water';
}

export function FlowCard({
  title,
  description,
  icon,
  isActive,
  onToggle,
  footerLeft,
  footerRight,
  cardStyle,
  type = 'eco',
}: FlowCardProps) {
  const theme = useTheme();

  // Custom switch toggle anim values (calculated for track width 50, circle width 24, padding 2)
  const switchTranslate = useSharedValue(isActive ? 24 : 2);

  useEffect(() => {
    switchTranslate.value = withSpring(isActive ? 24 : 2, {
      damping: 15,
      stiffness: 180,
    });
  }, [isActive]);

  const animatedSwitchStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: switchTranslate.value }],
    };
  });

  // Dynamic card colors based on state and type
  const getCardThemeColors = () => {
    const isLight = theme.background === '#F8FAFC';

    if (!isActive) {
      return {
        bg: isLight ? '#F1F5F9' : '#111827',
        divider: 'transparent',
        iconBg: isLight ? '#E2E8F0' : '#1F2937',
        iconColor: isLight ? '#64748B' : '#9CA3AF',
        switchBg: isLight ? '#CBD5E1' : '#475569',
        titleColor: isLight ? '#475569' : '#9CA3AF',
        descColor: isLight ? '#94A3B8' : '#6B7280',
        glowColor: 'transparent',
        hasDivider: false,
      };
    }

    if (type === 'water') {
      return {
        bg: isLight ? '#E7F0FD' : '#132135',
        divider: isLight ? '#CAD9ED' : '#243754',
        iconBg: isLight ? '#D4E4FC' : '#1C2E49',
        iconColor: isLight ? '#0060E6' : '#3B82F6',
        switchBg: isLight ? '#0060E6' : '#3B82F6',
        titleColor: isLight ? '#0B2240' : '#F8FAFC',
        descColor: isLight ? '#475569' : '#9CA3AF',
        glowColor: isLight ? '#94C3FD' : '#1E3A8A', // soft blue glow
        hasDivider: true,
      };
    }

    // Default to 'eco'
    return {
      bg: isLight ? '#FFFFFF' : '#11221A',
      divider: 'transparent',
      iconBg: isLight ? '#E5F4EA' : '#193F2B',
      iconColor: isLight ? '#006B38' : '#00D166',
      switchBg: isLight ? '#006B38' : '#00D166',
      titleColor: isLight ? '#0B2240' : '#F8FAFC',
      descColor: isLight ? '#475569' : '#9CA3AF',
      glowColor: isLight ? '#A3F7BF' : '#0B3F24', // soft green glow
      hasDivider: false,
    };
  };

  const cardTheme = getCardThemeColors();

  // Intercept the icon component and inject theme stroke/fill color dynamically
  const renderedIcon = React.isValidElement(icon)
    ? React.cloneElement(icon as React.ReactElement<any>, {
        stroke: cardTheme.iconColor,
        fill: (icon as any).props.fill === 'none' ? 'none' : cardTheme.iconColor,
      })
    : icon;

  return (
    <Card
      delay={0}
      onPress={onToggle}
      style={[
        styles.card,
        {
          backgroundColor: cardTheme.bg,
          borderWidth: 0,
          shadowOpacity: isActive && type === 'eco' ? 0.04 : 0, // Very soft shadow for active white card
          elevation: isActive && type === 'eco' ? 2 : 0,
          minHeight: type === 'eco' ? 330 : 280, // Guarantee premium height matching mockup
          overflow: 'hidden', // Clip the glow effect to the card's border radius
        },
        cardStyle,
      ]}
    >
      {/* Top-Right Glow Effect (Active state only, pointerEvents="none" for click-through) */}
      {isActive && (
        <View style={styles.glowContainer} pointerEvents="none">
          <Svg width="140" height="140" viewBox="0 0 100 100">
            <Defs>
              <RadialGradient
                id={`glow-${type}`}
                cx="100%"
                cy="0%"
                rx="100%"
                ry="100%"
                fx="100%"
                fy="0%"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset="0%" stopColor={cardTheme.glowColor} stopOpacity="1" />
                <Stop offset="100%" stopColor={cardTheme.glowColor} stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill={`url(#glow-${type})`} />
          </Svg>
        </View>
      )}

      {/* Top row with icon bubble and switch */}
      <View style={styles.topRow}>
        <View style={[styles.iconBubble, { backgroundColor: cardTheme.iconBg }]}>
          {renderedIcon}
        </View>

        {/* Custom Animated Toggle Switch (visual-only, card handles onPress) */}
        <View
          style={[
            styles.switchContainer,
            { backgroundColor: cardTheme.switchBg },
          ]}
        >
          <Animated.View
            style={[styles.switchCircle, animatedSwitchStyle]}
          />
        </View>
      </View>

      {/* Middle row with text info */}
      <View style={styles.textGroup}>
        <ThemedText style={[styles.title, { color: cardTheme.titleColor }]}>{title}</ThemedText>
        <ThemedText style={[styles.description, { color: cardTheme.descColor }]}>
          {description}
        </ThemedText>
      </View>

      {/* Spacer to push footer to the bottom of the card */}
      <View style={styles.flexSpacer} />

      {/* Footer divider (rendered conditionally per mockup spec) */}
      {cardTheme.hasDivider && (
        <View style={[styles.divider, { backgroundColor: cardTheme.divider }]} />
      )}

      {/* Footer stats row with dynamic top margin based on divider presence */}
      <View style={[styles.footerRow, { marginTop: cardTheme.hasDivider ? 0 : 8 }]}>
        <View style={styles.footerLeft}>{footerLeft}</View>
        <View style={styles.footerRight}>{footerRight}</View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24, // Spaced padding matching mockup
    borderRadius: 20, // Reduced border radius matching mockup
  },
  glowContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 140,
    height: 140,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBubble: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchContainer: {
    width: 50,
    height: 28,
    borderRadius: 14,
    padding: 2,
    justifyContent: 'center',
  },
  switchCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  textGroup: {
    marginTop: 20, // Clean vertical gap from top row
    gap: 8,
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline font-bold
    fontSize: 24,                    // text-2xl to text-3xl (24px common ground)
    fontWeight: '700',               // font-bold
    letterSpacing: -0.5,             // tracking-tight
    lineHeight: 28,
  },
  description: {
    fontFamily: 'Inter_400Regular',  // font-body (Inter)
    fontSize: 16,                  // text-lg (on main) / text-sm (on side) — 16px middle ground
    fontWeight: '400',             // normal weight
    lineHeight: 24,
  },
  flexSpacer: {
    flex: 1,
    minHeight: 16, // Ensure a minimum gap even if text expands
  },
  divider: {
    height: 1,
    marginTop: 18,
    marginBottom: 16,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
