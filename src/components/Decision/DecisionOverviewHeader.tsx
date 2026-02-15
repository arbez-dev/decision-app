import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { PieChart } from './PieChart';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

type DecisionOverviewHeaderProps = {
  topInset: number;
  headerHeight: number;
  counts: {
    green: number;
    yellow: number;
    red: number;
  };
};

export function DecisionOverviewHeader({ topInset, headerHeight, counts }: DecisionOverviewHeaderProps) {
  return (
    <View style={[styles.wrapper, { height: headerHeight }]}> 
      <BlurView intensity={50} tint="light" style={styles.glassCard}>
        <View style={[styles.overlay, { paddingTop: topInset + spacing.sm }]}> 
          <View style={styles.headerTextBlock}>
            <Text style={styles.title}>Entscheidung</Text>
            <Text style={styles.score}>Score: 0</Text>
          </View>

          <View style={styles.pieRow}>
            <PieChart size={100} green={counts.green} yellow={counts.yellow} red={counts.red} />
          </View>
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  glassCard: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'rgba(255,255,255,0.35)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 4,
  },
  overlay: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.35)',
    paddingLeft: 24,
    paddingRight: 24,
    paddingBottom: 24,
  },
  headerTextBlock: {
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  score: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  pieRow: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
});
