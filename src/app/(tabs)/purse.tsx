import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useDashboardData } from '@/hooks/useDashboardData';
import { formatZAR } from '@/lib/currency';

export default function PurseScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();
  const { data } = useDashboardData();

  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top || Spacing.four,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    ios: {
      paddingTop: Spacing.four,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const purse = data?.purse || {
    balanceCents: 239400, // Default R2,394
    monthlyContributionCents: 29900,
    goalCents: 500000,
  };

  // Mock ZAR transactions based on South African context
  const transactions = [
    { id: '1', type: 'Purse Contribution', date: 'Today, 8:00 AM', amount: `+${formatZAR(purse.monthlyContributionCents)}`, success: true },
    { id: '2', type: 'Workshop Service Payment', date: 'Jun 10, 2:30 PM', amount: '-R1,250.00', success: true },
    { id: '3', type: 'Quick Topup', date: 'May 28, 10:15 AM', amount: '+R500.00', success: true },
    { id: '4', type: 'Diagnostic Scan Fee', date: 'May 15, 9:20 AM', amount: '-R150.00', success: true },
  ];

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <ThemedView style={styles.container}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>My Purse</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.subtitle}>
            Manage your funds and recurring savings history
          </ThemedText>
        </ThemedView>

        {/* Balance Card */}
        <ThemedView type="backgroundSelected" style={styles.balanceCard}>
          <ThemedText themeColor="textSecondary" style={styles.balanceLabel}>
            TOTAL BALANCE
          </ThemedText>
          <ThemedText style={styles.balanceValue}>
            {formatZAR(purse.balanceCents, true)}
          </ThemedText>
          <ThemedText type="code" themeColor="textSecondary" style={styles.walletId}>
            Wallet ID: FD-PURSE-{data?.vehicle?.licencePlate.replace(' ', '') || 'ACTIVE'}
          </ThemedText>
        </ThemedView>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Pressable style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.actionIconWrapper}>
              <SymbolView
                name={{ ios: 'plus.circle.fill', android: 'add_circle', web: 'add_circle' }}
                tintColor={theme.text}
                size={22}
              />
            </ThemedView>
            <ThemedText style={styles.actionLabel}>Add Funds</ThemedText>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.actionIconWrapper}>
              <SymbolView
                name={{ ios: 'arrow.up.right.circle.fill', android: 'send', web: 'send' }}
                tintColor={theme.text}
                size={22}
              />
            </ThemedView>
            <ThemedText style={styles.actionLabel}>Pay Workshop</ThemedText>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.actionIconWrapper}>
              <SymbolView
                name={{ ios: 'arrow.clockwise.circle.fill', android: 'history', web: 'history' }}
                tintColor={theme.text}
                size={22}
              />
            </ThemedView>
            <ThemedText style={styles.actionLabel}>Auto-Save</ThemedText>
          </Pressable>
        </View>

        {/* Transactions List */}
        <ThemedView style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Recent Activity</ThemedText>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.transactionsContainer}>
          {transactions.map((tx, idx) => (
            <ThemedView
              key={tx.id}
              style={[
                styles.transactionRow,
                idx < transactions.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: theme.backgroundSelected,
                },
              ]}
            >
              <View style={styles.txLeft}>
                <SymbolView
                  name={{
                    ios: tx.amount.startsWith('+')
                      ? 'arrow.down.left.circle.fill'
                      : 'arrow.up.right.circle.fill',
                    android: tx.amount.startsWith('+') ? 'arrow_downward' : 'arrow_upward',
                    web: tx.amount.startsWith('+') ? 'arrow_downward' : 'arrow_upward',
                  }}
                  tintColor={tx.amount.startsWith('+') ? '#22c55e' : theme.text}
                  size={20}
                />
                <View style={styles.txDetails}>
                  <ThemedText style={styles.txType}>{tx.type}</ThemedText>
                  <ThemedText type="code" themeColor="textSecondary" style={styles.txDate}>
                    {tx.date}
                  </ThemedText>
                </View>
              </View>
              <ThemedText
                style={[
                  styles.txAmount,
                  { color: tx.amount.startsWith('+') ? '#22c55e' : theme.text },
                ]}
              >
                {tx.amount}
              </ThemedText>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
    paddingVertical: Spacing.three,
  },
  title: {
    fontFamily: 'Manrope',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
  },
  balanceCard: {
    padding: Spacing.four,
    borderRadius: 24,
    gap: Spacing.one,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  balanceLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  balanceValue: {
    fontFamily: 'Manrope',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
  },
  walletId: {
    fontSize: 10,
    marginTop: Spacing.one,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.two,
  },
  actionButton: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  actionIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  actionLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
  sectionHeader: {
    paddingTop: Spacing.two,
  },
  sectionTitle: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  transactionsContainer: {
    borderRadius: 20,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  txDetails: {
    gap: 2,
    backgroundColor: 'transparent',
  },
  txType: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '600',
  },
  txDate: {
    fontSize: 10,
  },
  txAmount: {
    fontFamily: 'Manrope',
    fontSize: 14,
    fontWeight: '700',
  },
});
