import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';
import type { AnswerValue } from '../types/decision';

type TrafficLightProps = {
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

type LightValue = Exclude<AnswerValue, null>;

const lightColors: Record<LightValue, string> = {
  green: colors.success,
  yellow: colors.warning,
  red: colors.danger,
};

const order: LightValue[] = ['green', 'yellow', 'red'];

export function TrafficLight({ value, onChange }: TrafficLightProps) {
  const handlePress = (nextValue: LightValue) => {
    onChange(value === nextValue ? null : nextValue);
  };

  return (
    <View style={styles.container}>
      {order.map((light) => {
        const isSelected = value === light;
        const isLast = light === order[order.length - 1];

        return (
          <Pressable
            key={light}
            accessibilityRole="button"
            accessibilityLabel={`${light} light`}
            onPress={() => handlePress(light)}
            style={[
              styles.light,
              {
                backgroundColor: lightColors[light],
                marginRight: isLast ? 0 : 8,
                opacity: isSelected ? 1 : 0.75,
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
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  light: {
    borderRadius: 999,
    height: 14,
    width: 14,
  },
});
