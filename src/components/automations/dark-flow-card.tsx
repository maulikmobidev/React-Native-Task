import React, { useEffect } from 'react';
import { View, StyleSheet, Pressable, ImageBackground } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Card } from '../ui/card';

interface DarkFlowCardProps {
  title: string;
  description: string;
  isActive: boolean;
  onToggle: () => void;
}

export function DarkFlowCard({
  title,
  description,
  isActive,
  onToggle,
}: DarkFlowCardProps) {
  const theme = useTheme();

  // Animated toggle values (calculated for track width 72, circle width 32, padding 3)
  const switchTranslate = useSharedValue(isActive ? 37 : 3);

  useEffect(() => {
    switchTranslate.value = withSpring(isActive ? 37 : 3, {
      damping: 15,
      stiffness: 180,
    });
  }, [isActive]);

  const animatedSwitchStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: switchTranslate.value }],
    };
  });

  return (
    <Card
      delay={0}
      style={[
        styles.card,
        {
          backgroundColor: '#1E293B', // Sleek slate-blue background matching mockup
          borderColor: 'transparent',
          shadowOpacity: 0,
          elevation: 0,
          overflow: 'hidden', // Clip background image corner overflow
        },
      ]}
    >
      <ImageBackground
        source={require('@/assets/images/bg.png')}
        style={styles.backgroundImage}
        imageStyle={styles.imageStyle}
        resizeMode="cover"
      >
        {/* Card Main Contents */}
        <View style={styles.cardContent}>
          <View style={styles.mainColumnsRow}>
            {/* Left Column containing Icon and Switch */}
            <View style={styles.leftColumn}>
              {/* Charger Icon Bubble (circular green background matching mockup) */}
              <View style={[styles.iconBubble, { backgroundColor: '#006B38' }]}>
                <Svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Charger Body */}
                  <Rect x="5" y="3" width="8" height="18" rx="1.5" />
                  {/* Screen with Lightning Bolt */}
                  <Path d="M7.5 7.5h3v2.5h-3z" />
                  <Path d="M9 13l-1.5 2.5h2.5L9 18" />
                  {/* Cable & Plug */}
                  <Path d="M13 11h1.5a2 2 0 0 1 2 2v3.5a1.5 1.5 0 0 0 1.5 1.5h1" />
                  <Path d="M19 14v4M18.5 14h1" />
                </Svg>
              </View>

              {/* Vertical Spacer */}
              <View style={styles.flexSpacer} />

              {/* Switch Toggle at bottom-left */}
              <Pressable
                onPress={onToggle}
                style={[
                  styles.switchContainer,
                  { backgroundColor: isActive ? '#00C853' : '#475569' },
                ]}
              >
                <Animated.View
                  style={[styles.switchCircle, animatedSwitchStyle]}
                />
              </Pressable>
            </View>

            {/* Right Column containing text contents */}
            <View style={styles.rightColumn}>
              <ThemedText style={styles.title}>{title}</ThemedText>
              <ThemedText style={styles.description}>
                {description}
              </ThemedText>
            </View>
          </View>
        </View>
      </ImageBackground>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0, // Padding set to 0 to allow ImageBackground full bleed
    borderRadius: 24, // Rounded corners matching stats cards
    minHeight: 215, // Set on card layout style so Card component extracts it
  },
  backgroundImage: {
    width: '100%',
    flex: 1, // Fill card container
  },
  imageStyle: {
    borderRadius: 24,
    width: '100%',
    height: '100%',
    opacity: 0.85, // Blend background image nicely with base color
  },
  cardContent: {
    padding: 24, // Spaced card content padding
    flex: 1, // Fill image background
  },
  mainColumnsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 20,
    flex: 1,
  },
  leftColumn: {
    alignItems: 'center',
    width: 72,
  },
  rightColumn: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 4,
  },
  iconBubble: {
    width: 68, // Scaled-up circular bubble
    height: 68,
    borderRadius: 34, // Perfect circle badge
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16, // Pushes the bubble down slightly to align with text
  },
  title: {
    fontFamily: 'SpaceGrotesk_700Bold', // font-headline font-bold
    fontSize: 28,                    // text-3xl
    fontWeight: '700',               // font-bold
    color: '#FFFFFF',
    letterSpacing: -0.5,             // tracking-tight
    lineHeight: 32,
    marginBottom: 6,
  },
  description: {
    fontFamily: 'Inter_400Regular',  // font-body (Inter)
    fontSize: 15,
    fontWeight: '400',             // normal weight
    color: '#CBD5E1',
    lineHeight: 22,
  },
  flexSpacer: {
    flex: 1,
    minHeight: 12,
  },
  switchContainer: {
    width: 72, // Large switch track matching mockup
    height: 38,
    borderRadius: 19,
    padding: 3,
    justifyContent: 'center',
  },
  switchCircle: {
    width: 32, // Large switch circle matching mockup
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
});
