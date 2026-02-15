import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Card } from '../Card';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

type InputCardProps = {
  product: string;
  price: string;
  category: string;
  onChangeProduct: (value: string) => void;
  onChangePrice: (value: string) => void;
  onChangeCategory: (value: string) => void;
};

export function InputCard({
  product,
  price,
  category,
  onChangeProduct,
  onChangePrice,
  onChangeCategory,
}: InputCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Produkt</Text>
      </View>

      <TextInput
        value={product}
        onChangeText={onChangeProduct}
        placeholder="Was möchtest du kaufen?"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />

      <TextInput
        value={price}
        onChangeText={onChangePrice}
        placeholder="Wie viel kostet es?"
        placeholderTextColor={colors.muted}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        value={category}
        onChangeText={onChangeCategory}
        placeholder="Kategorie"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: spacing.md,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.profileInnerCard,
    borderRadius: 999,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs,
    marginBottom: spacing.sm,
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm + 2,
    marginBottom: spacing.sm,
  },
});
