import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { FolderHeaderTabs, FolderTabKey } from '../components/FolderHeaderTabs';
import { MenuItem } from '../components/MenuItem';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<FolderTabKey>('user');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.avatar} />

          <View style={styles.userTextContainer}>
            <Text style={styles.greeting}>Hallo {'<Name>'}</Text>
            <Text style={styles.email}>name@gmail.com</Text>
          </View>

          <View style={styles.proPill}>
            <Text style={styles.proText}>PRO</Text>
          </View>
        </View>

        <Card style={styles.outerCard}>
          <View style={styles.folderBlock}>
            <FolderHeaderTabs
              width={342}
              activeTab={activeTab}
              onTabPress={(tab) => setActiveTab(tab)}
              panelStyle={styles.folderPanel}
              userLabel="Nutzer"
              entscheidungenLabel="Entscheidungen"
            >
              {activeTab === 'user' ? (
                <View style={styles.menuContent}>
                  <View style={styles.group}>
                    <MenuItem label="Profil bearbeiten" />
                    <MenuItem label="Login-Methode" />
                    <MenuItem label="Mitgliedschaft Verwalten" />
                  </View>

                  <View style={styles.groupSeparator} />

                  <View style={styles.group}>
                    <MenuItem label="FAQ" />
                    <MenuItem label="App bewerten" />
                    <MenuItem label="Feedback senden" />
                    <MenuItem label="AGB" />
                  </View>

                  <View style={styles.versionFooter}>
                    <Text style={styles.version}>Version: 0.0.1</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.menuContent} />
              )}
            </FolderHeaderTabs>
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.profileBg,
  },
  content: {
    flex: 1,
    paddingHorizontal: 19,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.avatar,
  },
  userTextContainer: {
    flex: 1,
    marginLeft: spacing.md,
  },
  greeting: {
    color: colors.text,
    fontSize: typography.profileTitle,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  email: {
    color: colors.text,
    fontSize: typography.profileBody,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  proPill: {
    width: 100,
    height: 44,
    borderRadius: 20,
    backgroundColor: colors.proPill,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  proText: {
    color: colors.text,
    fontSize: typography.profileTitle,
    fontWeight: '700',
  },
  outerCard: {
    width: '100%',
    height: 550,
    borderRadius: 20,
    backgroundColor: colors.profileOuterCard,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 2, height: 8 },
    shadowRadius: 4,
    elevation: 3,
  },
  folderBlock: {
    marginBottom: 0,
    alignItems: 'center',
  },
  folderPanel: {
    flex: 1,
    width: 342,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: colors.profileInnerCard,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginTop: -1,
    shadowOpacity: 0,
    elevation: 0,
    minHeight: 430,
  },
  menuContent: {
    flex: 1,
  },
  group: {
    marginBottom: spacing.sm,
  },
  groupSeparator: {
    height: spacing.md,
  },
  versionFooter: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingTop: spacing.lg,
  },
  version: {
    color: colors.muted,
    fontSize: typography.profileMeta,
    fontWeight: '500',
  },
});
