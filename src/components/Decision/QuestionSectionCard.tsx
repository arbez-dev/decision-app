import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../Card';
import { TrafficLightDots } from './TrafficLightDots';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { DecisionQuestion, TrafficLightValue } from '../../types/decision';

type QuestionSectionCardProps = {
  title: string;
  questions: DecisionQuestion[];
  answers: Record<string, TrafficLightValue>;
  onAnswer: (questionId: string, value: Exclude<TrafficLightValue, null>) => void;
};

export function QuestionSectionCard({
  title,
  questions,
  answers,
  onAnswer,
}: QuestionSectionCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {questions.map((question, index) => (
        <View
          key={question.id}
          style={[styles.row, index < questions.length - 1 ? styles.rowSpacing : null]}
        >
          <Text style={styles.questionText}>{question.text}</Text>
          <TrafficLightDots
            value={answers[question.id] ?? null}
            onChange={(value) => onAnswer(question.id, value)}
          />
        </View>
      ))}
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
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  rowSpacing: {
    marginBottom: spacing.sm + 2,
  },
  questionText: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 19,
    paddingRight: spacing.xs,
  },
});
