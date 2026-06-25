import React, { useEffect } from 'react';
import { View, Pressable, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import Svg, { Path, Circle, Line, Rect } from 'react-native-svg';
import { ThemedText } from '../themed-text';

export function TabBar({ state, descriptors, navigation }: any) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const getIcon = (routeName: string, isFocused: boolean) => {
    const tintColor = isFocused ? theme.primary : theme.textSecondary;
    const strokeWidth = 2.2;

    switch (routeName) {
      case 'index':
        return (
          <Svg width="22" height="22" viewBox="0 0 24 24" fill={tintColor}>
            <Rect x="4" y="4" width="7" height="7" rx="1.5" />
            <Rect x="13" y="4" width="7" height="7" rx="1.5" />
            <Rect x="4" y="13" width="7" height="7" rx="1.5" />
            <Rect x="13" y="13" width="7" height="7" rx="1.5" />
          </Svg>
        );
      case 'usage':
        return (
          <Svg width="22" height="22" viewBox="0 0 24 24" fill={tintColor}>
            <Rect x="5" y="11" width="4" height="9" rx="1.5" />
            <Rect x="10" y="6" width="4" height="14" rx="1.5" />
            <Rect x="15" y="13" width="4" height="7" rx="1.5" />
          </Svg>
        );
      case 'automations':
        return (
          <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={tintColor} strokeWidth="2.2" strokeLinecap="round">
            <Line x1="6" y1="3" x2="6" y2="21" />
            <Line x1="12" y1="3" x2="12" y2="21" />
            <Line x1="18" y1="3" x2="18" y2="21" />
            <Rect x="3" y="10" width="6" height="4" rx="1" fill={tintColor} stroke="none" />
            <Rect x="9" y="5" width="6" height="4" rx="1" fill={tintColor} stroke="none" />
            <Rect x="15" y="13" width="6" height="4" rx="1" fill={tintColor} stroke="none" />
          </Svg>
        );
      case 'settings':
        return (
          <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={tintColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <Circle cx="12" cy="12" r="3" />
            <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </Svg>
        );
      default:
        return null;
    }
  };

  const getLabel = (routeName: string) => {
    switch (routeName) {
      case 'index':
        return 'DASHBOARD';
      case 'usage':
        return 'USAGE';
      case 'automations':
        return 'AUTOMATIONS';
      case 'settings':
        return 'SETTINGS';
      default:
        return routeName.toUpperCase();
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.cardBackground,
          borderTopColor: theme.border,
          paddingTop: 14,
          paddingBottom: Math.max(insets.bottom, 14),
        },
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        // Skip rendering hidden tabs
        if (options.href === null || route.name === 'explore') {
          return null;
        }

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabButton}
          >
            <AnimatedTabIcon isFocused={isFocused}>
              {getIcon(route.name, isFocused)}
            </AnimatedTabIcon>
            <ThemedText
              style={[
                styles.label,
                { color: isFocused ? theme.primary : theme.textSecondary },
              ]}
            >
              {getLabel(route.name)}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

function AnimatedTabIcon({ children, isFocused }: { children: React.ReactNode; isFocused: boolean }) {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1.15 : 1, { damping: 10, stiffness: 200 });
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Animated.View style={[styles.iconWrapper, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    elevation: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginTop: 2,
  },
});
