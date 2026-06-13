import React from 'react';
import { View, StyleSheet, ScrollView, Pressable, Platform, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { formatZAR } from '@/lib/currency';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useTheme } from '@/hooks/use-theme';
import { Spacing, BottomTabInset, MaxContentWidth } from '@/constants/theme';

export default function HomeScreen() {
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

  const name = data?.name || 'Thandi Molefe';
  const vehicle = data?.vehicle || {
    make: 'Volkswagen',
    model: 'Polo TSI',
    year: 2021,
    licencePlate: 'GP 234 JHB',
  };
  const purse = data?.purse || {
    balanceCents: 239400, // R2,394
    monthlyContributionCents: 29900, // R299
    goalCents: 500000, // R5,000
  };

  const progressPercent = purse.goalCents > 0
    ? Math.min(100, Math.max(0, (purse.balanceCents / purse.goalCents) * 100))
    : 0;

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <View style={styles.container}>
        {/* Welcome Header */}
        <View style={styles.header}>
          <ThemedText style={styles.greetingEyebrow}>Good Day,</ThemedText>
          <ThemedText style={styles.greetingName}>{name}</ThemedText>
        </View>

        {/* Vehicle Hero Card (Dark Navy with decorative circles) */}
        <View style={[styles.heroCard, { backgroundColor: '#1C2740' }]}>
          {/* Decorative Glow & Circles */}
          <Image
            source={require('@/assets/images/logo-glow.png')}
            style={styles.heroGlow}
            resizeMode="contain"
          />
          <View style={styles.circleDecorator} />

          <View style={styles.heroContent}>
            <View style={styles.vehicleDetails}>
              <ThemedText style={styles.heroCardLabel}>ACTIVE VEHICLE</ThemedText>
              <ThemedText style={styles.vehicleTitle}>
                {vehicle.year} {vehicle.make} {vehicle.model}
              </ThemedText>
            </View>

            <View style={styles.licencePlateBadge}>
              <ThemedText style={styles.licenceText}>
                {vehicle.licencePlate.toUpperCase()}
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Purse Financial Card */}
        <View style={[styles.purseCard, { backgroundColor: '#FFFFFF', borderColor: '#E6E8EC' }]}>
          <View style={styles.purseHeader}>
            <View style={styles.purseTitleGroup}>
              <ThemedText style={styles.purseLabel}>AUTOMOTIVE PURSE</ThemedText>
              <ThemedText style={styles.purseBalance}>
                {formatZAR(purse.balanceCents, true)}
              </ThemedText>
            </View>
            <View style={[styles.purseIconWrapper, { backgroundColor: '#76D8C5' + '15' }]}>
              <SymbolView
                name={{ ios: 'wallet.pass.fill', android: 'wallet', web: 'wallet' }}
                tintColor="#4D9E93"
                size={22}
              />
            </View>
          </View>

          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { backgroundColor: '#76D8C5', width: `${progressPercent}%` },
                ]}
              />
            </View>
            <View style={styles.progressLabelRow}>
              <ThemedText style={styles.progressValueText}>
                {Math.round(progressPercent)}% of savings goal
              </ThemedText>
              <ThemedText style={styles.progressGoalText}>
                Goal: {formatZAR(purse.goalCents)}
              </ThemedText>
            </View>
          </View>

          {/* Monthly info */}
          <View style={styles.purseFooter}>
            <ThemedText style={styles.contributionText}>
              Contribution: <ThemedText style={styles.boldText}>{formatZAR(purse.monthlyContributionCents)}/mo</ThemedText>
            </ThemedText>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Quick Actions</ThemedText>
        </View>

        <View style={styles.quickActionsContainer}>
          <Pressable
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            onPress={() => router.push('/purse')}
          >
            <View style={[styles.actionIconWrapper, { backgroundColor: '#F0F0F3' }]}>
              <SymbolView
                name={{ ios: 'plus.circle.fill', android: 'add_circle', web: 'add_circle' }}
                tintColor="#1C2740"
                size={20}
              />
            </View>
            <ThemedText style={styles.actionLabel}>Add Funds</ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            onPress={() => router.push('/booking')}
          >
            <View style={[styles.actionIconWrapper, { backgroundColor: '#F0F0F3' }]}>
              <SymbolView
                name={{ ios: 'calendar.badge.plus', android: 'event', web: 'event' }}
                tintColor="#1C2740"
                size={20}
              />
            </View>
            <ThemedText style={styles.actionLabel}>Book Service</ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            onPress={() => router.push('/repair')}
          >
            <View style={[styles.actionIconWrapper, { backgroundColor: '#F0F0F3' }]}>
              <SymbolView
                name={{ ios: 'wrench.and.screwdriver.fill', android: 'construction', web: 'construction' }}
                tintColor="#1C2740"
                size={20}
              />
            </View>
            <ThemedText style={styles.actionLabel}>Repairs</ThemedText>
          </Pressable>
        </View>
      </View>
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
    paddingVertical: Spacing.two,
    gap: 2,
  },
  greetingEyebrow: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#8B95A7',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  greetingName: {
    fontFamily: 'Manrope',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  heroCard: {
    height: 140,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    position: 'relative',
    shadowColor: '#1C2740',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  heroGlow: {
    position: 'absolute',
    right: -50,
    width: 260,
    height: 260,
    opacity: 0.35,
    zIndex: 0,
  },
  circleDecorator: {
    position: 'absolute',
    left: -20,
    bottom: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#76D8C5',
    opacity: 0.05,
    zIndex: 0,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
    backgroundColor: 'transparent',
  },
  vehicleDetails: {
    gap: 4,
    backgroundColor: 'transparent',
  },
  heroCardLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    color: '#76D8C5',
    letterSpacing: 1,
  },
  vehicleTitle: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  licencePlateBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  licenceText: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '700',
    color: '#1C2740',
  },
  purseCard: {
    padding: Spacing.four,
    borderRadius: 24,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: Spacing.three,
  },
  purseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  purseTitleGroup: {
    gap: 4,
  },
  purseLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    color: '#8B95A7',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  purseBalance: {
    fontFamily: 'Manrope',
    fontSize: 36,
    fontWeight: '800',
    color: '#1C2740',
    letterSpacing: -1,
  },
  purseIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    gap: Spacing.two,
  },
  progressBarTrack: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E6E8EC',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressValueText: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '500',
    color: '#667085',
  },
  progressGoalText: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
    color: '#1C2740',
  },
  purseFooter: {
    paddingTop: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F3',
  },
  contributionText: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#667085',
  },
  boldText: {
    fontWeight: '700',
    color: '#1C2740',
  },
  sectionHeader: {
    paddingTop: Spacing.one,
  },
  sectionTitle: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E8EC',
    gap: Spacing.two,
  },
  actionIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
});
