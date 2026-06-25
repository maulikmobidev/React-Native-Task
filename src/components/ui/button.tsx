import React from 'react';
import { Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Spacing } from '@/constants/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'inverted' | 'outlined';

export interface ButtonProps {
  onPress?: () => void;
  title: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: any;
}

export function Button({
  onPress,
  title,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    if (disabled || loading) return;
    scale.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    if (disabled || loading) return;
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  // Get style styles based on variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          button: { backgroundColor: theme.primary },
          text: { color: '#FFFFFF' },
        };
      case 'secondary':
        return {
          button: { backgroundColor: theme.backgroundElement },
          text: { color: theme.text },
        };
      case 'inverted':
        return {
          button: { backgroundColor: theme.text },
          text: { color: theme.background },
        };
      case 'outlined':
        return {
          button: {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: theme.border,
          },
          text: { color: theme.text },
        };
      default:
        return {
          button: { backgroundColor: theme.primary },
          text: { color: '#FFFFFF' },
        };
    }
  };

  const variantStyles = getVariantStyles();

  // Extract layout/sizing styles to apply to the inner container
  const flattenedStyle = StyleSheet.flatten(style) || {};
  const containerStyle = {
    height: flattenedStyle.height ?? 52,
    borderRadius: flattenedStyle.borderRadius ?? 16,
    paddingHorizontal: flattenedStyle.paddingHorizontal,
    width: flattenedStyle.width,
    ...(flattenedStyle.backgroundColor ? { backgroundColor: flattenedStyle.backgroundColor } : {}),
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.pressable,
        disabled && styles.disabled,
        style,
        { borderRadius: containerStyle.borderRadius }, // Ensure outer matches inner
      ]}
    >
      <Animated.View
        style={[
          styles.container,
          variantStyles.button,
          containerStyle,
          animatedStyle,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={variantStyles.text.color} size="small" />
        ) : (
          <>
            {icon && <Animated.View style={styles.iconContainer}>{icon}</Animated.View>}
            <ThemedText style={[styles.text, variantStyles.text, { color: flattenedStyle.color ?? variantStyles.text.color }]}>
              {title}
            </ThemedText>
          </>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    alignSelf: 'stretch',
    borderRadius: 16,
    overflow: 'hidden',
  },
  container: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    borderRadius: 16,
    gap: Spacing.two,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  iconContainer: {
    marginRight: Spacing.one,
  },
  disabled: {
    opacity: 0.5,
  },
});
