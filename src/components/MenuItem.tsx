import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type MenuItemProps = {
  label: string;
  onPress?: () => void;
};

export function MenuItem({ label, onPress }: MenuItemProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 40,
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  label: {
    color: colors.text,
    fontSize: typography.profileBody,
    fontWeight: '700',
  },
});
