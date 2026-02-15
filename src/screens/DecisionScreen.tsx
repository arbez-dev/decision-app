import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DecisionOverviewHeader } from '../components/Decision/DecisionOverviewHeader';
import { InputCard } from '../components/Decision/InputCard';
import { QuestionSectionCard } from '../components/Decision/QuestionSectionCard';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { DecisionSection, TrafficLightValue } from '../types/decision';

const HEADER_HEIGHT = 240;

const sections: DecisionSection[] = [
  {
    id: 'kauf-check',
    title: 'Kauf-Check',
    questions: [
      { id: 'kc-1', text: 'Brauche ich es wirklich in den nächsten 14 Tagen?' },
      { id: 'kc-2', text: 'Kann ich es leihen, mieten oder gebraucht kaufen?' },
      { id: 'kc-3', text: 'Passt der Kauf zu meinem aktuellen Budget?' },
    ],
  },
  {
    id: 'nutzen-alltag',
    title: 'Nutzen & Alltag',
    questions: [
      { id: 'na-1', text: 'Nutze ich es mindestens 2–3x pro Woche?' },
      { id: 'na-2', text: 'Spart es mir Zeit oder reduziert es meinen Stress?' },
      { id: 'na-3', text: 'Ersetzt es etwas, das ich schon habe?' },
    ],
  },
  {
    id: 'gesundheit-performance',
    title: 'Gesundheit & Performance',
    questions: [
      { id: 'gp-1', text: 'Verbessert es Schlaf, Fokus oder Energie im Alltag spürbar?' },
      { id: 'gp-2', text: 'Hilft es bei Training, Regeneration oder Haltung?' },
    ],
  },
  {
    id: 'risiko-qualitaet',
    title: 'Risiko & Qualität',
    questions: [
      { id: 'rq-1', text: 'Sind Qualität, Garantie und Rückgabe klar geregelt?' },
      { id: 'rq-2', text: 'Gibt es günstigere Alternativen mit gleichem Nutzen?' },
    ],
  },
];

export default function DecisionScreen() {
  const insets = useSafeAreaInsets();
  const [product, setProduct] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [answers, setAnswers] = useState<Record<string, TrafficLightValue>>({});

  const updateAnswer = (questionId: string, value: Exclude<TrafficLightValue, null>) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === value ? null : value,
    }));
  };

  const counts = useMemo(
    () =>
      Object.values(answers).reduce(
        (acc, item) => {
          if (item === 'green') acc.green += 1;
          if (item === 'yellow') acc.yellow += 1;
          if (item === 'red') acc.red += 1;
          return acc;
        },
        { green: 0, yellow: 0, red: 0 }
      ),
    [answers]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.root}>
        <View style={styles.floatingHeader}>
          <DecisionOverviewHeader topInset={insets.top} headerHeight={HEADER_HEIGHT} counts={counts} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={[styles.content, { paddingTop: HEADER_HEIGHT + 16 }]}
        >
          <InputCard
            product={product}
            price={price}
            category={category}
            onChangeProduct={setProduct}
            onChangePrice={setPrice}
            onChangeCategory={setCategory}
          />

          {sections.map((section) => (
            <View key={section.id} style={styles.sectionSpacing}>
              <QuestionSectionCard
                title={section.title}
                questions={section.questions}
                answers={answers}
                onAnswer={updateAnswer}
              />
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  root: {
    flex: 1,
  },
  floatingHeader: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 1000,
  },
  content: {
    paddingHorizontal: 19,
    paddingBottom: spacing.xl + spacing.sm,
  },
  sectionSpacing: {
    marginTop: spacing.md,
  },
});
