import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

type ProgressBarProps = {
  value: number;
  style?: StyleProp<ViewStyle>;
};

export function ProgressBar({ value, style }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, value));

  return (
    <View style={[styles.track, style]}>
      <View style={styles.inner}>
        <View style={[styles.fill, { width: `${clamped * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 15,
    borderRadius: 999,
    backgroundColor: '#e5e7eb',
    padding: 2,
  },
  inner: {
    flex: 1,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#1f2937',
  },
});
