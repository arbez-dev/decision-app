import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { BigContainerCard } from "../components/BigContainerCard";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <BigContainerCard monthScorePercent={0} biggestDecisionText="0€" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 19, // wie dein Figma X=19
    paddingTop: 16,
    paddingBottom: 24,
  },
});
