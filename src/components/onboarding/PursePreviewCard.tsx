import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { formatZAR } from '@/lib/currency';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

interface PursePreviewCardProps {
  monthlyContributionCents: number;
  goalCents: number;
  balanceCents?: number;
}

export function PursePreviewCard({
  monthlyContributionCents,
  goalCents,
  balanceCents = 0,
}: PursePreviewCardProps) {
  const theme = useTheme();
  
  // Calculate progress percent (clamped between 0 and 100)
  const progressPercent = goalCents > 0 
    ? Math.min(100, Math.max(0, (balanceCents / goalCents) * 100))
    : 0;

  return (
    <ThemedView type="backgroundElement" style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <View style={styles.headerText}>
          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.walletLabel}>
            Automotive Purse
          </ThemedText>
          <ThemedText type="code" themeColor="textSecondary" style={styles.walletId}>
            Wallet ID: FD-MOCK-PURSE
          </ThemedText>
        </View>
        <View style={[styles.iconWrapper, { backgroundColor: theme.accent + '20' }]}>
          <SymbolView
            name={{ ios: 'wallet.pass.fill', android: 'wallet', web: 'wallet' }}
            tintColor={theme.accentSecondary}
            size={24}
          />
        </View>
      </View>

      <View style={styles.balanceContainer}>
        <ThemedText style={styles.balanceLabel}>CURRENT BALANCE</ThemedText>
        <ThemedText style={styles.balanceText}>
          {formatZAR(balanceCents, true)}
        </ThemedText>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTextRow}>
          <ThemedText type="smallBold" themeColor="textSecondary">
            Progress
          </ThemedText>
          <ThemedText type="smallBold" themeColor="textSecondary">
            {Math.round(progressPercent)}%
          </ThemedText>
        </View>
        
        {/* Progress bar track */}
        <View style={styles.progressTrack}>
          {/* Progress bar fill */}
          <View 
            style={[
              styles.progressFill, 
              { 
                backgroundColor: theme.accent, 
                width: `${progressPercent}%` 
              }
            ]} 
          />
        </View>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.footerCol}>
          <ThemedText style={styles.footerLabel}>CONTRIBUTION</ThemedText>
          <ThemedText style={styles.footerValue}>
            {formatZAR(monthlyContributionCents)}/mo
          </ThemedText>
        </View>

        <View style={styles.footerCol}>
          <ThemedText style={styles.footerLabel}>SAVINGS GOAL</ThemedText>
          <ThemedText style={styles.footerValue}>
            {formatZAR(goalCents)}
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    padding: Spacing.four,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E6E8EC',
    shadowColor: '#1C2740',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 3,
    gap: Spacing.three,
    alignSelf: 'stretch',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  headerText: {
    gap: 2,
    backgroundColor: 'transparent',
  },
  walletLabel: {
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
  },
  walletId: {
    fontSize: 10,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceContainer: {
    gap: Spacing.one,
    backgroundColor: 'transparent',
  },
  balanceLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    color: '#8B95A7',
  },
  balanceText: {
    fontFamily: 'Manrope',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    ...Platform.select({
      ios: { fontVariant: ['tabular-nums'] },
      android: { fontVariant: ['tabular-nums'] },
      web: { fontVariant: ['tabular-nums'] },
    }),
  },
  progressContainer: {
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  progressTrack: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E6E8EC',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F3',
    backgroundColor: 'transparent',
  },
  footerCol: {
    gap: 2,
    backgroundColor: 'transparent',
  },
  footerLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    color: '#8B95A7',
  },
  footerValue: {
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
  },
});
