import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, ProgressBar } from '../../../shared/components';
import { BigContainerCard } from '../../../components/BigContainerCard';
import { useDecisionStats } from '../../decisions/store/decisionStore';
const scrollHorizontalPadding = 12;

function formatEuro(cents: number) {
  return `${Math.round(cents / 100)}€`;
}

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {
    savedThisWeekCents,
    reviewedCount,
    totalCount,
    monthScorePercent,
    biggestDecisionCents,
    progressCurrentCents,
    progressTargetCents,
    progressPercent,
  } = useDecisionStats();
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View
        style={[
          styles.content,
          {
            paddingTop: 8,
            paddingBottom: 60 + insets.bottom + 16,
          },
        ]}
      >
        <View style={styles.figmaSectionContainer}>
          <View style={styles.summaryContainer}>
            <Card style={styles.savingsCard} padding={14}>
              <Text style={styles.label} numberOfLines={2}>
                Diese Woche gespart
              </Text>
              <Text style={styles.savingsValue}>{formatEuro(savedThisWeekCents)}</Text>
            </Card>

            <Card style={styles.reviewCard}>
              <View style={styles.trendIconPlaceholder}>
                <Text style={styles.trendIconText}>↗</Text>
              </View>
              <Text style={styles.reviewText} numberOfLines={2} ellipsizeMode="tail">
                {reviewedCount} von {totalCount} Käufe überdacht
              </Text>
            </Card>
          </View>

          <View style={styles.progressHeader}>
            <Text style={styles.progressLeft}>
              {formatEuro(progressCurrentCents)} von {formatEuro(progressTargetCents)}
            </Text>
            <Text style={styles.progressRight}>{Math.round(progressPercent)}%</Text>
          </View>

          <ProgressBar value={Math.max(0, Math.min(1, progressPercent / 100))} />
        </View>

        <View style={styles.sectionSpacing}>
          <BigContainerCard
            monthScorePercent={monthScorePercent}
            biggestDecisionText={formatEuro(biggestDecisionCents)}
          />
        </View>

        <View
          style={[
            styles.figmaSectionContainer,
            styles.sectionSpacing,
            styles.bottomSection,
          ]}
        >
          <View style={styles.listSection}>
            <View style={styles.listHeader}>
              <Text style={styles.filterText}>Filter</Text>
              <Text style={styles.listTitle}>Bisher getätigte Entscheidungen</Text>
              <Text style={styles.countText}>{totalCount}</Text>
            </View>
            <Text style={styles.emptyStateText}>Keine Entscheidungen vorhanden</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'hsl(0, 0%, 90%)',
  },
  content: {
    flex: 1,
    paddingHorizontal: scrollHorizontalPadding,
  },
  figmaSectionContainer: {
    width: '100%',
    backgroundColor: 'hsl(0, 0%, 95%)',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  sectionSpacing: {
    marginTop: 20,
  },
  bottomSection: {
    flex: 1,
  },
  summaryContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },
  savingsCard: {
    flex: 1.6,
    height: 128,
    backgroundColor: 'hsl(0, 0%, 95%)',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 8,
  },
  savingsValue: {
    fontSize: 40,
    fontWeight: '700',
    color: '#111827',
  },
  reviewCard: {
    flex: 1,
    height: 128,
    backgroundColor: 'hsl(0, 0%, 95%)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  trendIconPlaceholder: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendIconText: {
    color: '#15803d',
    fontSize: 16,
    fontWeight: '700',
  },
  reviewText: {
    flex: 1,
    flexShrink: 1,
    color: '#111827',
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500',
  },
  progressHeader: {
    marginTop: 18,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLeft: {
    color: '#374151',
    fontSize: 14,
  },
  progressRight: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
  },
  listSection: {
    backgroundColor: 'hsl(0, 0%, 95%)',
    borderRadius: 20,
    padding: 12,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  filterText: {
    fontSize: 13,
    color: '#4b5563',
  },
  listTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  countText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  emptyStateText: {
    color: '#6b7280',
    fontSize: 14,
  },
});
