import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  title: string;
  subtitle?: string;
};

export function SmallTile({ title, subtitle }: Props) {
  return (
    <View style={styles.tile}>
      <View>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 140,
    height: 140,
    backgroundColor: colors.tile,
    borderRadius: 20,
    padding: 12,
    justifyContent: "center",
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 14,
    fontWeight: "500",
  },
});
