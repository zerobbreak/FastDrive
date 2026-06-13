import React from 'react';
import { View, StyleSheet, Pressable, Platform } from 'react-native';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { useOnboarding } from '@/hooks/useOnboarding';
import { Spacing } from '@/constants/theme';

export default function CompleteScreen() {
  const { state, resetOnboarding } = useOnboarding();

  const handleFinish = () => {
    // Reset onboarding form state
    resetOnboarding();
    // Redirect to home dashboard
    router.replace('/');
  };

  return (
    <View style={[styles.container, { backgroundColor: '#1C2740' }]}>
      <View style={styles.content}>
        {/* Animated Shield Logo Wrapper */}
        <Animated.View
          entering={ZoomIn.delay(200).duration(600)}
          style={[styles.successIconWrapper, { backgroundColor: '#76D8C5' + '15', borderColor: '#76D8C5' }]}
        >
          <SymbolView
            name={{ ios: 'checkmark.shield.fill', android: 'verified_user', web: 'verified_user' }}
            tintColor="#76D8C5"
            size={72}
          />
        </Animated.View>

        {/* Heading */}
        <Animated.View entering={FadeIn.delay(400).duration(500)} style={styles.headerContainer}>
          <ThemedText style={styles.heading}>
            You&apos;re all set, {state.personal.firstName}!
          </ThemedText>
          <ThemedText style={styles.subtext}>
            We have created your vehicle profile and configured your Automotive Purse.
          </ThemedText>
        </Animated.View>

        {/* Summaries Card */}
        <Animated.View
          entering={FadeIn.delay(600).duration(500)}
          style={[styles.summaryCard, { backgroundColor: '#24334F', borderColor: '#202B43' }]}
        >
          {/* Vehicle summary row */}
          <View style={styles.summaryRow}>
            <View style={[styles.summaryIconWrapper, { backgroundColor: '#76D8C5' + '15' }]}>
              <SymbolView
                name={{ ios: 'car.fill', android: 'directions_car', web: 'directions_car' }}
                tintColor="#76D8C5"
                size={20}
              />
            </View>
            <View style={styles.summaryDetails}>
              <ThemedText style={styles.summaryLabel}>REGISTERED VEHICLE</ThemedText>
              <ThemedText style={styles.summaryValue}>
                {state.vehicle.year} {state.vehicle.make} {state.vehicle.model}
              </ThemedText>
              <ThemedText style={styles.summarySubValue}>
                {state.vehicle.licencePlate.toUpperCase()}
              </ThemedText>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Purse summary row */}
          <View style={styles.summaryRow}>
            <View style={[styles.summaryIconWrapper, { backgroundColor: '#76D8C5' + '15' }]}>
              <SymbolView
                name={{ ios: 'wallet.pass.fill', android: 'wallet', web: 'wallet' }}
                tintColor="#76D8C5"
                size={20}
              />
            </View>
            <View style={styles.summaryDetails}>
              <ThemedText style={styles.summaryLabel}>AUTOMOTIVE PURSE</ThemedText>
              <ThemedText style={styles.summaryValue}>
                {state.purse.goal} Savings Goal
              </ThemedText>
              <ThemedText style={styles.summarySubValue}>
                {state.purse.monthlyContribution}/month contribution
              </ThemedText>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Action Footer */}
      <Animated.View entering={FadeIn.delay(800).duration(500)} style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { backgroundColor: '#76D8C5' },
            pressed && styles.pressed,
          ]}
          onPress={handleFinish}
        >
          <ThemedText style={[styles.submitButtonText, { color: '#1C2740' }]}>
            Go to Dashboard
          </ThemedText>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: Spacing.five,
  },
  successIconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  headerContainer: {
    alignItems: 'center',
    gap: Spacing.two,
    maxWidth: 320,
  },
  heading: {
    fontFamily: 'Manrope',
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtext: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#98A2B3',
    textAlign: 'center',
    lineHeight: 22,
  },
  summaryCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  summaryIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryDetails: {
    flex: 1,
    gap: 2,
  },
  summaryLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
    color: '#98A2B3',
    letterSpacing: 1,
  },
  summaryValue: {
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  summarySubValue: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#98A2B3',
  },
  divider: {
    height: 1,
    backgroundColor: '#1C2740',
    marginVertical: 4,
  },
  footer: {
    width: '100%',
    maxWidth: 340,
  },
  submitButton: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#76D8C5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  submitButtonText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
