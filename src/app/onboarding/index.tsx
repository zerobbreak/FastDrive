import React from 'react';
import { View, StyleSheet, Pressable, Image, Platform } from 'react-native';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { useOnboarding } from '@/hooks/useOnboarding';
import { Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  const { nextStep } = useOnboarding();

  return (
    <View style={[styles.container, { backgroundColor: '#1C2740' }]}>
      {/* Decorative Glow backdrop */}
      <Image
        source={require('@/assets/images/logo-glow.png')}
        style={styles.glowBackdrop}
        resizeMode="contain"
      />

      <View style={styles.content}>
        {/* Brand Logo & Wordmark */}
        <View style={styles.logoContainer}>
          <View style={[styles.logoIconWrapper, { backgroundColor: '#76D8C5' + '20' }]}>
            <SymbolView
              name={{ ios: 'shield.fill', android: 'shield', web: 'shield' }}
              tintColor="#76D8C5"
              size={56}
            />
          </View>
          <View style={styles.wordmarkRow}>
            <ThemedText style={styles.brandWord}>Fair</ThemedText>
            <ThemedText style={[styles.brandWord, { color: '#76D8C5' }]}>Drive</ThemedText>
          </View>
        </View>

        {/* Tagline & Value Prop */}
        <View style={styles.descriptionContainer}>
          <ThemedText style={styles.tagline}>
            Your vehicle. Your money. In control.
          </ThemedText>
          <ThemedText style={styles.valueProp}>
            Manage maintenance savings and automotive expenses with your personal ring-fenced Automotive Purse.
          </ThemedText>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: '#76D8C5' },
            pressed && styles.pressed,
          ]}
          onPress={nextStep}
        >
          <ThemedText style={[styles.primaryButtonText, { color: '#1C2740' }]}>
            Get Started
          </ThemedText>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
          onPress={() => router.push('/auth/sign-in')}
        >
          <ThemedText style={styles.secondaryButtonText}>
            Sign In
          </ThemedText>
        </Pressable>
      </View>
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
  glowBackdrop: {
    position: 'absolute',
    top: '10%',
    width: 380,
    height: 380,
    opacity: 0.45,
    zIndex: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.five,
    width: '100%',
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    gap: Spacing.three,
  },
  logoIconWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#76D8C5' + '40',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  brandWord: {
    fontFamily: 'Manrope',
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  descriptionContainer: {
    alignItems: 'center',
    gap: Spacing.three,
    maxWidth: 320,
  },
  tagline: {
    fontFamily: 'Manrope',
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    textAlign: 'center',
    lineHeight: 28,
  },
  valueProp: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#98A2B3',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 340,
    gap: Spacing.two,
    zIndex: 1,
  },
  primaryButton: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#76D8C5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  primaryButtonText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryButtonText: {
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: '600',
    color: '#76D8C5',
  },
  pressed: {
    opacity: 0.85,
  },
});
