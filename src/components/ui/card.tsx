import React from 'react';
import { StyleSheet, Pressable, type ViewProps } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
  delay?: number;
  animate?: boolean;
}

export function Card({ children, onPress, style, delay, animate, ...rest }: CardProps) {
  const theme = useTheme();

  // Press-scale interaction animation (preserved)
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98, { damping: 10, stiffness: 200 });
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    }
  };

  const CardWrapper = onPress ? Pressable : Animated.View;
  const pressProps = onPress
    ? {
        onPress,
        onPressIn: handlePressIn,
        onPressOut: handlePressOut,
      }
    : {};

  // Flatten and split styles so that layout-related properties (like flex, width, margin)
  // are applied to the outer CardWrapper. This ensures flex layout behaves correctly.
  const flatStyle = StyleSheet.flatten(style) || {};
  const layoutStyle: any = {};
  const containerStyle: any = {};

  const layoutKeys = [
    'flex', 'flexGrow', 'flexShrink', 'flexBasis',
    'margin', 'marginLeft', 'marginRight', 'marginTop', 'marginBottom', 'marginHorizontal', 'marginVertical',
    'position', 'top', 'bottom', 'left', 'right',
    'width', 'height', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight',
    'alignSelf', 'justifySelf',
  ];

  Object.keys(flatStyle).forEach(key => {
    if (layoutKeys.includes(key)) {
      layoutStyle[key] = flatStyle[key];
    } else {
      containerStyle[key] = flatStyle[key];
    }
  });

  return (
    <CardWrapper
      {...pressProps}
      style={[styles.pressableWrapper, layoutStyle]}
    >
      <Animated.View
        style={[
          styles.container,
          {
            backgroundColor: theme.cardBackground,
            borderColor: theme.border,
          },
          animatedStyle,
          (layoutStyle.flex || layoutStyle.height || layoutStyle.minHeight) ? { flex: 1 } : undefined,
          containerStyle,
        ]}
        {...rest}
      >
        {children}
      </Animated.View>
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  pressableWrapper: {
    alignSelf: 'stretch',
  },
  container: {
    borderRadius: 24,
    borderWidth: 1,
    padding: Spacing.four,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
    alignSelf: 'stretch',
  },
});

