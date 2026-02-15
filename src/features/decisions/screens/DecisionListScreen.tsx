import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTabBarContentPaddingBottom } from '../../../shared/constants';
import { useDecisions } from '../store/decisionStore';

export function DecisionListScreen() {
  const { decisions } = useDecisions();
  const isEmpty = decisions.length === 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: getTabBarContentPaddingBottom() },
        ]}
      >
        <View style={styles.container}>
          {isEmpty ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Noch keine Entscheidungen</Text>
              <Text style={styles.emptySubtitle}>
                Erstelle deine erste Entscheidung, um Statistiken zu sehen.
              </Text>
              <Pressable style={styles.primaryButton} onPress={() => {}}>
                <Text style={styles.primaryButtonText}>Neue Entscheidung</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 18,
    maxWidth: 320,
  },
  primaryButton: {
    backgroundColor: '#111827',
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
