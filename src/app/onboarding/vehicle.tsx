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
} from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { vehicleSchema } from '@/lib/validators';

export default function VehicleDetailsScreen() {
  const theme = useTheme();
  const { state, updateVehicle, nextStep, prevStep } = useOnboarding();
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  const validateField = (field: 'make' | 'model' | 'year' | 'licencePlate', value: string) => {
    let toValidate: any = value;
    if (field === 'year') {
      const parsed = parseInt(value, 10);
      toValidate = isNaN(parsed) ? undefined : parsed;
    }

    // Safely extract the schema for the specific key
    const fieldSchema = (vehicleSchema as any).shape[field];
    if (!fieldSchema) return;

    const res = fieldSchema.safeParse(toValidate);
    if (!res.success) {
      setLocalErrors((prev) => ({ ...prev, [field]: res.error.errors[0].message }));
    } else {
      setLocalErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlur = (field: 'make' | 'model' | 'year' | 'licencePlate') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val = state.vehicle[field];
    validateField(field, val);
  };

  const handleChange = (field: 'make' | 'model' | 'year' | 'licencePlate', val: string) => {
    let cleanVal = val;
    if (field === 'licencePlate') {
      cleanVal = val.toUpperCase();
    }
    updateVehicle({ [field]: cleanVal });

    // Revalidate if touched
    if (touched[field]) {
      validateField(field, cleanVal);
    }
  };

  // Check if all fields are non-empty and have no errors
  const parsedYear = parseInt(state.vehicle.year, 10);
  const zodValidation = vehicleSchema.safeParse({
    ...state.vehicle,
    year: isNaN(parsedYear) ? undefined : parsedYear,
  });

  const isButtonDisabled = 
    !state.vehicle.make.trim() ||
    !state.vehicle.model.trim() ||
    !state.vehicle.year.trim() ||
    !state.vehicle.licencePlate.trim() ||
    Object.keys(localErrors).length > 0 ||
    !zodValidation.success;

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
              <Pressable style={styles.backButton} onPress={prevStep}>
                <SymbolView
                  name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
                  tintColor={theme.text}
                  size={24}
                />
              </Pressable>
              <OnboardingProgress currentStep={2} />
              <View style={styles.placeholder} />
            </View>

            {/* Heading */}
            <View style={styles.headerContainer}>
              <ThemedText style={styles.heading}>Tell us about your vehicle</ThemedText>
              <ThemedText style={styles.subtext}>
                We will link your Automotive Purse to this vehicle.
              </ThemedText>
            </View>

            {/* Form */}
            <View style={styles.form}>
              {/* Make Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>Make</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: touched.make && localErrors.make ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.vehicle.make}
                  onChangeText={(val) => handleChange('make', val)}
                  onBlur={() => handleBlur('make')}
                  placeholder="e.g. Volkswagen"
                  placeholderTextColor="#98A2B3"
                  autoCapitalize="words"
                  autoCorrect={false}
                />
                {touched.make && localErrors.make && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {localErrors.make}
                  </ThemedText>
                )}
              </View>

              {/* Model Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>Model</ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor: touched.model && localErrors.model ? theme.error : '#E6E8EC',
                      color: theme.text,
                    },
                  ]}
                  value={state.vehicle.model}
                  onChangeText={(val) => handleChange('model', val)}
                  onBlur={() => handleBlur('model')}
                  placeholder="e.g. Polo TSI"
                  placeholderTextColor="#98A2B3"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                {touched.model && localErrors.model && (
                  <ThemedText style={[styles.errorText, { color: theme.error }]}>
                    {localErrors.model}
                  </ThemedText>
                )}
              </View>

              {/* Year & Licence Plate side-by-side */}
              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1.2 }]}>
                  <ThemedText style={styles.label}>Year</ThemedText>
                  <TextInput
                    style={[
                      styles.textInput,
                      {
                        borderColor: touched.year && localErrors.year ? theme.error : '#E6E8EC',
                        color: theme.text,
                      },
                    ]}
                    value={state.vehicle.year}
                    onChangeText={(val) => handleChange('year', val)}
                    onBlur={() => handleBlur('year')}
                    placeholder="e.g. 2021"
                    placeholderTextColor="#98A2B3"
                    keyboardType="numeric"
                    maxLength={4}
                  />
                  {touched.year && localErrors.year && (
                    <ThemedText style={[styles.errorText, { color: theme.error }]}>
                      {localErrors.year}
                    </ThemedText>
                  )}
                </View>

                <View style={[styles.inputGroup, { flex: 2.3 }]}>
                  <ThemedText style={styles.label}>Licence Plate</ThemedText>
                  <TextInput
                    style={[
                      styles.textInput,
                      {
                        borderColor: touched.licencePlate && localErrors.licencePlate ? theme.error : '#E6E8EC',
                        color: theme.text,
                      },
                    ]}
                    value={state.vehicle.licencePlate}
                    onChangeText={(val) => handleChange('licencePlate', val)}
                    onBlur={() => handleBlur('licencePlate')}
                    placeholder="GP 234 JHB"
                    placeholderTextColor="#98A2B3"
                    autoCapitalize="characters"
                    autoCorrect={false}
                    maxLength={10}
                  />
                  {touched.licencePlate && localErrors.licencePlate && (
                    <ThemedText style={[styles.errorText, { color: theme.error }]}>
                      {localErrors.licencePlate}
                    </ThemedText>
                  )}
                </View>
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
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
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
