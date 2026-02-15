import { StyleSheet, View } from 'react-native';
import { SmallTile } from './SmallTile';
import { colors } from '../theme/colors';

const CONTAINER_HEIGHT = 240;
const P = 16;

type BigContainerCardProps = {
  monthScorePercent: number;
  biggestDecisionText: string;
};

export function BigContainerCard({
  monthScorePercent,
  biggestDecisionText,
}: BigContainerCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.row}>
          <SmallTile title="Monat" subtitle={`Score: ${monthScorePercent}%`} />
          <View style={styles.tileGap} />
          <SmallTile title="Groesste Entscheidung" subtitle={biggestDecisionText} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: CONTAINER_HEIGHT,
    borderRadius: 20,
    backgroundColor: colors.card,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 8 },
    shadowRadius: 4,
    shadowOpacity: 0.05,
    elevation: 3,
  },
  content: {
    flex: 1,
    padding: P,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileGap: {
    width: P,
  },
});
