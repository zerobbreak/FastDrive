import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export default function SignInScreen() {

  const handleMockSignIn = () => {
    // Simply redirect to home, which will then trigger onboarding if needed
    router.replace('/');
  };

  return (
    <View style={[styles.container, { backgroundColor: '#1C2740' }]}>
      <View style={styles.content}>
        <View style={[styles.iconWrapper, { backgroundColor: '#76D8C5' + '15' }]}>
          <SymbolView
            name={{ ios: 'lock.shield.fill', android: 'lock', web: 'lock' }}
            tintColor="#76D8C5"
            size={48}
          />
        </View>

        <View style={styles.textContainer}>
          <ThemedText style={styles.heading}>Sign In to Fair-Drive</ThemedText>
          <ThemedText style={styles.subtext}>
            Enter your details to access your vehicle garage and Automotive Purse.
          </ThemedText>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: '#76D8C5' },
            pressed && styles.pressed,
          ]}
          onPress={handleMockSignIn}
        >
          <ThemedText style={[styles.buttonText, { color: '#1C2740' }]}>
            Mock Sign In (user_1)
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
  content: {
    alignItems: 'center',
    gap: Spacing.four,
    width: '100%',
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  textContainer: {
    alignItems: 'center',
    gap: Spacing.one,
    maxWidth: 320,
    marginBottom: Spacing.three,
  },
  heading: {
    fontFamily: 'Manrope',
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtext: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#98A2B3',
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 320,
  },
  buttonText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
