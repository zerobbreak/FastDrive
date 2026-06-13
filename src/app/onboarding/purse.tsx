import React, { useState } from 'react';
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
  ActivityIndicator,
} from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress';
import { PursePreviewCard } from '@/components/onboarding/PursePreviewCard';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { parseCents } from '@/lib/currency';
import { purseSchema } from '@/lib/validators';

export default function PurseDetailsScreen() {
  const theme = useTheme();
  const {
    state,
    isSubmitting,
    submitError,
    updatePurse,
    prevStep,
    submitOnboarding,
  } = useOnboarding();

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  // Helper to format text input to ZAR representation (e.g. "R299" or "R5,000")
  const formatInputText = (text: string) => {
    const clean = text.replace(/[^0-9]/g, '');
    if (!clean) return '';
    const num = parseInt(clean, 10);
    return 'R' + num.toLocaleString('en-ZA');
  };

  const handleChange = (field: 'monthlyContribution' | 'goal', text: string) => {
    const formatted = formatInputText(text);
    updatePurse({ [field]: formatted });

    if (touched[field]) {
      validateField(field, formatted);
    }
  };

  const validateField = (field: 'monthlyContribution' | 'goal', value: string) => {
    const cents = parseCents(value);
    const contributionCents = field === 'monthlyContribution' ? cents : parseCents(state.purse.monthlyContribution);
    const goalCents = field === 'goal' ? cents : parseCents(state.purse.goal);

    const res = purseSchema.safeParse({
      monthlyContributionCents: contributionCents === 0 ? undefined : contributionCents,
      goalCents: goalCents === 0 ? undefined : goalCents,
    });

    if (!res.success) {
      // Find the specific error for the field
      const err = res.error.issues.find((e) => {
        if (field === 'monthlyContribution') {
          return e.path[0] === 'monthlyContributionCents';
        }
        return e.path[0] === 'goalCents';
      });

      if (err) {
        setLocalErrors((prev) => ({ ...prev, [field]: err.message }));
      } else {
        setLocalErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    } else {
      setLocalErrors({});
    }
  };

  const handleBlur = (field: 'monthlyContribution' | 'goal') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val = state.purse[field];
    validateField(field, val);
  };

  const contributionVal = parseCents(state.purse.monthlyContribution);
  const goalVal = parseCents(state.purse.goal);

  // Check if both fields are non-empty and schema passes validation
  const validationRes = purseSchema.safeParse({
    monthlyContributionCents: contributionVal === 0 ? undefined : contributionVal,
    goalCents: goalVal === 0 ? undefined : goalVal,
  });

  const isButtonDisabled =
    !state.purse.monthlyContribution ||
    !state.purse.goal ||
    Object.keys(localErrors).length > 0 ||
    !validationRes.success ||
    isSubmitting;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardView}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            {/* Nav Header */}
            <View style={styles.navRow}>
              <Pressable style={styles.backButton} onPress={prevStep} disabled={isSubmitting}>
                <SymbolView
                  name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
                  tintColor={theme.text}
                  size={24}
                />
              </Pressable>
              <OnboardingProgress currentStep={3} />
              <View style={styles.placeholder} />
            </View>

            {/* Error Banner */}
            {submitError && (
              <View style={[styles.errorBanner, { backgroundColor: theme.error + '15', borderColor: theme.error }]}>
                <SymbolView
                  name={{ ios: 'exclamationmark.octagon.fill', android: 'error', web: 'error' }}
                  tintColor={theme.error}
                  size={20}
                />
                <ThemedText style={[styles.errorBannerText, { color: theme.error }]}>
                  {submitError}
                </ThemedText>
              </View>
            )}

            {/* Heading */}
            <View style={styles.headerContainer}>
              <ThemedText style={styles.heading}>Set up your Automotive Purse</ThemedText>
              <ThemedText style={styles.subtext}>
                Save a little each month towards your vehicle servicing and repair costs.
              </ThemedText>
            </View>

            {/* Live Preview Card */}
            <View style={styles.previewContainer}>
              <PursePreviewCard
                monthlyContributionCents={contributionVal}
                goalCents={goalVal}
                balanceCents={0}
              />
            </View>

            {/* Form Inputs */}
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>Monthly Contribution</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: touched.monthlyContribution && localErrors.monthlyContribution ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.purse.monthlyContribution}
                  onChangeText={(val) => handleChange('monthlyContribution', val)}
                  onBlur={() => handleBlur('monthlyContribution')}
                  placeholder="R299"
                  placeholderTextColor="#98A2B3"
                  keyboardType="numeric"
                  editable={!isSubmitting}
                />
                {touched.monthlyContribution && localErrors.monthlyContribution && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {localErrors.monthlyContribution}
                  </ThemedText>
                )}
              </View>

              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>Savings Goal</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: touched.goal && localErrors.goal ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.purse.goal}
                  onChangeText={(val) => handleChange('goal', val)}
                  onBlur={() => handleBlur('goal')}
                  placeholder="R5,000"
                  placeholderTextColor="#98A2B3"
                  keyboardType="numeric"
                  editable={!isSubmitting}
                />
                {touched.goal && localErrors.goal && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {localErrors.goal}
                  </ThemedText>
                )}
              </View>
            </View>

            {/* CTA */}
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
                onPress={submitOnboarding}
              >
                {isSubmitting ? (
                  <ActivityIndicator size="small" color="#1C2740" />
                ) : (
                  <ThemedText
                    style={[
                      styles.submitButtonText,
                      { color: isButtonDisabled ? '#1C274060' : '#1C2740' },
                    ]}
                  >
                    Create My Purse
                  </ThemedText>
                )}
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
    marginBottom: Spacing.three,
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
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  errorBannerText: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  headerContainer: {
    gap: Spacing.one,
    marginBottom: Spacing.four,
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
  previewContainer: {
    marginBottom: Spacing.four,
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
