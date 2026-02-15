import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

export type FolderTabKey = 'user' | 'entscheidungen';

type FolderHeaderTabsProps = {
  width: number;
  activeTab: FolderTabKey;
  onTabPress: (tab: FolderTabKey) => void;
  children?: React.ReactNode;
  panelStyle?: ViewStyle;
  userLabel?: string;
  entscheidungenLabel?: string;
};

const EAR_WIDTH = 184;
const EAR_HEIGHT = 40;
export function FolderHeaderTabs({
  width,
  activeTab,
  onTabPress,
  children,
  panelStyle,
  userLabel = 'User',
  entscheidungenLabel = 'Entscheidungen',
}: FolderHeaderTabsProps) {
  const isUserActive = activeTab === 'user';

  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.earsLayer}>
        <Pressable
          hitSlop={8}
          onPress={() => onTabPress('user')}
          style={[
            styles.ear,
            styles.leftEar,
            isUserActive ? styles.activeEar : styles.inactiveEar,
            isUserActive ? styles.activeElevation : styles.inactiveElevation,
          ]}
        >
          <Text style={styles.label}>{userLabel}</Text>
        </Pressable>

        <Pressable
          hitSlop={8}
          onPress={() => onTabPress('entscheidungen')}
          style={[
            styles.ear,
            styles.rightEar,
            !isUserActive ? styles.activeEar : styles.inactiveEar,
            !isUserActive ? styles.activeElevation : styles.inactiveElevation,
          ]}
        >
          <Text style={styles.label}>{entscheidungenLabel}</Text>
        </Pressable>
      </View>

      <View style={[styles.panel, panelStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'center',
    overflow: 'visible',
  },
  earsLayer: {
    position: 'relative',
    width: '100%',
    height: EAR_HEIGHT,
    overflow: 'visible',
  },
  ear: {
    position: 'absolute',
    top: 0,
    width: EAR_WIDTH,
    height: EAR_HEIGHT,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftEar: {
    left: 0,
  },
  rightEar: {
    right: 0,
  },
  activeEar: {
    backgroundColor: colors.profileInnerCard,
  },
  inactiveEar: {
    backgroundColor: 'hsl(0, 0%, 80%)',
  },
  activeElevation: {
    zIndex: 3,
    elevation: 3,
  },
  inactiveElevation: {
    zIndex: 2,
    elevation: 1,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  panel: {
    width: '100%',
    marginTop: -1,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: colors.profileInnerCard,
    zIndex: 1,
    elevation: 0,
  },
});
