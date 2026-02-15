import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

type DecisionRowProps = {
  title: string;
  price: string;
  score: string;
  style?: StyleProp<ViewStyle>;
};

export function DecisionRow({ title, price, score, style }: DecisionRowProps) {
  return (
    <View style={[styles.row, style]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.score}>Score: {score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: 999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 11,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  price: {
    width: 72,
    textAlign: 'right',
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    marginLeft: 10,
  },
  score: {
    width: 92,
    textAlign: 'right',
    fontSize: 13,
    color: '#c24141',
    fontWeight: '600',
  },
});
