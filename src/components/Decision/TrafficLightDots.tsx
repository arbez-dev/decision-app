import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { TrafficLightValue } from '../../types/decision';

type TrafficLightDotsProps = {
  value: TrafficLightValue;
  onChange: (next: Exclude<TrafficLightValue, null>) => void;
};

type DotConfig = {
  key: Exclude<TrafficLightValue, null>;
  color: string;
  accessibilityLabel: string;
};

const dots: DotConfig[] = [
  {
    key: 'green',
    color: colors.decisionGreen,
    accessibilityLabel: 'Grün auswählen',
  },
  {
    key: 'yellow',
    color: colors.decisionYellow,
    accessibilityLabel: 'Gelb auswählen',
  },
  {
    key: 'red',
    color: colors.decisionRed,
    accessibilityLabel: 'Rot auswählen',
  },
];

export function TrafficLightDots({ value, onChange }: TrafficLightDotsProps) {
  return (
    <View style={styles.container}>
      {dots.map((dot, index) => {
        const isSelected = value === dot.key;

        return (
          <Pressable
            key={dot.key}
            accessibilityRole="button"
            accessibilityLabel={dot.accessibilityLabel}
            onPress={() => onChange(dot.key)}
            style={[
              styles.dot,
              {
                backgroundColor: dot.color,
                opacity: isSelected ? 1 : 0.75,
                marginRight: index < dots.length - 1 ? spacing.xs + 2 : 0,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 999,
  },
});
