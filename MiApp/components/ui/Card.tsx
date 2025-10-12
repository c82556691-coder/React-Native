import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof Spacing;
  shadow?: 'small' | 'medium' | 'large';
  borderRadius?: keyof typeof BorderRadius;
}

export default function Card({
  children,
  style,
  padding = 'md',
  shadow = 'small',
  borderRadius = 'md',
}: CardProps) {
  return (
    <View
      style={[
        styles.card,
        {
          padding: Spacing[padding],
          borderRadius: BorderRadius[borderRadius],
        },
        Shadows[shadow],
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
  },
});