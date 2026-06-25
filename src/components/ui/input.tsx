import React from 'react';
import { View, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, interpolateColor, withTiming } from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import Svg, { Path } from 'react-native-svg';

export interface InputProps extends TextInputProps {
  icon?: React.ReactNode;
  containerStyle?: any;
}

export function Input({ icon, containerStyle, onFocus, onBlur, ...rest }: InputProps) {
  const theme = useTheme();
  const focusProgress = useSharedValue(0);

  const animatedContainerStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusProgress.value,
      [0, 1],
      [theme.border, theme.primary]
    );

    return {
      borderColor,
      transform: [
        {
          scale: withTiming(focusProgress.value === 1 ? 1.01 : 1, { duration: 150 }),
        },
      ],
      shadowOpacity: withTiming(focusProgress.value === 1 ? 0.08 : 0, { duration: 150 }),
    };
  });

  const handleFocus = (e: any) => {
    focusProgress.value = withTiming(1, { duration: 200 });
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    focusProgress.value = withTiming(0, { duration: 200 });
    if (onBlur) onBlur(e);
  };

  const defaultSearchIcon = (
    <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M19 11 A8 8 0 0 1 11 19 A8 8 0 0 1 3 11 A8 8 0 0 1 11 3 A8 8 0 0 1 19 11 z" />
      <Path d="M21 21l-4.35-4.35" />
    </Svg>
  );

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundElement,
        },
        animatedContainerStyle,
        containerStyle,
      ]}
    >
      <View style={styles.iconContainer}>
        {icon !== undefined ? icon : defaultSearchIcon}
      </View>
      <TextInput
        style={[
          styles.textInput,
          {
            color: theme.text,
          },
        ]}
        placeholderTextColor={theme.textSecondary}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...rest}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: Spacing.three,
    shadowColor: '#006B38',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  iconContainer: {
    marginRight: Spacing.two,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    fontWeight: '500',
    outlineStyle: 'none', // For web focus ring removal
  } as any,
});
