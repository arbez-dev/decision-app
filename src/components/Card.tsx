import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    // iOS shadow (wie Figma)
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 2, height: 8 },
    shadowRadius: 4,
    // Android
    elevation: 3,
  },
});
