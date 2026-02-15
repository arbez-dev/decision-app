import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type TabKey = 'left' | 'middle' | 'right';

type SegmentTabsProps = {
  defaultSelected?: TabKey;
};

type TabConfig = {
  key: TabKey;
  backgroundColor: string;
  accessibilityLabel: string;
};

const tabs: TabConfig[] = [
  { key: 'left', backgroundColor: colors.tabLeft, accessibilityLabel: 'Left tab' },
  {
    key: 'middle',
    backgroundColor: colors.tabSelected,
    accessibilityLabel: 'Middle tab',
  },
  { key: 'right', backgroundColor: colors.tabRight, accessibilityLabel: 'Right tab' },
];

export function SegmentTabs({ defaultSelected = 'middle' }: SegmentTabsProps) {
  const [selected, setSelected] = useState<TabKey>(defaultSelected);
  const [containerWidth, setContainerWidth] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const tabWidth = containerWidth
    ? Math.min(114, (containerWidth - spacing.xs * 2) / 3)
    : 114;

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {tabs.map((tab, index) => {
        const isSelected = tab.key === selected;

        return (
          <Pressable
            key={tab.key}
            onPress={() => setSelected(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.accessibilityLabel}
            style={[
              styles.tab,
              { width: tabWidth, backgroundColor: tab.backgroundColor },
              isSelected ? styles.selectedTab : null,
              index < tabs.length - 1 ? styles.tabGap : null,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tab: {
    height: 40,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 8 },
    shadowRadius: 4,
    shadowOpacity: 0.05,
    elevation: 3,
  },
  selectedTab: {
    shadowOffset: { width: 4, height: 4 },
    shadowRadius: 4,
    shadowOpacity: 0.25,
    elevation: 6,
  },
  tabGap: {
    marginRight: spacing.xs,
  },
});
