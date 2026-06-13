import React from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function PersonalDetailsScreen() {
  const theme = useTheme();
  const { state, errors, updatePersonal, nextStep, prevStep } = useOnboarding();

  // Button is disabled if either field is empty
  const isButtonDisabled = !state.personal.firstName.trim() || !state.personal.lastName.trim();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardView}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            {/* Header / Back navigation */}
            <View style={styles.navRow}>
              <Pressable style={styles.backButton} onPress={prevStep}>
                <SymbolView
                  name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
                  tintColor={theme.text}
                  size={24}
                />
              </Pressable>
              <OnboardingProgress currentStep={1} />
              <View style={styles.placeholder} />
            </View>

            {/* Typography Heading */}
            <View style={styles.headerContainer}>
              <ThemedText style={styles.heading}>What should we call you?</ThemedText>
              <ThemedText style={styles.subtext}>
                Your name will appear on your home dashboard.
              </ThemedText>
            </View>

            {/* Form Fields */}
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>First Name</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: errors.personal.firstName ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.personal.firstName}
                  onChangeText={(val) => updatePersonal({ firstName: val })}
                  placeholder="Thandi"
                  placeholderTextColor="#98A2B3"
                  autoCapitalize="words"
                  autoCorrect={false}
                />
                {errors.personal.firstName && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {errors.personal.firstName}
                  </ThemedText>
                )}
              </View>

              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>Last Name</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: errors.personal.lastName ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.personal.lastName}
                  onChangeText={(val) => updatePersonal({ lastName: val })}
                  placeholder="Molefe"
                  placeholderTextColor="#98A2B3"
                  autoCapitalize="words"
                  autoCorrect={false}
                />
                {errors.personal.lastName && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {errors.personal.lastName}
                  </ThemedText>
                )}
              </View>
            </View>

            {/* CTA Button */}
            <View style={styles.ctaWrapper}>
              <Pressable
                style={({ pressed }) => [
                  styles.submitButton,
                  {
                    backgroundColor: isButtonDisabled ? '#76D8C540' : '#76D8C5',
                  },
                  !isButtonDisabled && pressed && styles.pressed,
                ]}
                disabled={isButtonDisabled}
                onPress={nextStep}
              >
                <ThemedText
                  style={[
                    styles.submitButtonText,
                    { color: isButtonDisabled ? '#1C274060' : '#1C2740' },
                  ]}
                >
                  Continue
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.four,
    justifyContent: 'space-between',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 44,
  },
  headerContainer: {
    gap: Spacing.one,
    marginBottom: Spacing.five,
  },
  heading: {
    fontFamily: 'Manrope',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtext: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#667085',
    lineHeight: 20,
  },
  form: {
    flex: 1,
    gap: Spacing.four,
    justifyContent: 'flex-start',
    marginBottom: Spacing.five,
  },
  inputGroup: {
    gap: Spacing.one,
  },
  label: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
    color: '#8B95A7',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInput: {
    height: 52,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    fontFamily: 'Inter',
    fontSize: 16,
    backgroundColor: '#F5F6F8',
  },
  errorText: {
    fontFamily: 'Inter',
    fontSize: 12,
    marginTop: 2,
  },
  ctaWrapper: {
    width: '100%',
    marginTop: 'auto',
  },
  submitButton: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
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
