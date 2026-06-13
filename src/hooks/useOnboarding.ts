import React, { createContext, useContext, useState } from 'react';
import { router } from 'expo-router';
import {
  personalSchema,
  vehicleSchema,
  purseSchema,
} from '@/lib/validators';
import { parseCents } from '@/lib/currency';

interface OnboardingState {
  personal: {
    firstName: string;
    lastName: string;
  };
  vehicle: {
    make: string;
    model: string;
    year: string; // Keep as string for text inputs, parse to int for validation
    licencePlate: string;
  };
  purse: {
    monthlyContribution: string; // Keep as string for currency text input
    goal: string; // Keep as string for currency text input
  };
}

interface OnboardingContextProps {
  state: OnboardingState;
  currentStep: number;
  isSubmitting: boolean;
  submitError: string | null;
  errors: {
    personal: Record<string, string>;
    vehicle: Record<string, string>;
    purse: Record<string, string>;
  };
  updatePersonal: (fields: Partial<OnboardingState['personal']>) => void;
  updateVehicle: (fields: Partial<OnboardingState['vehicle']>) => void;
  updatePurse: (fields: Partial<OnboardingState['purse']>) => void;
  nextStep: () => void;
  prevStep: () => void;
  validateStep: (step: number) => boolean;
  submitOnboarding: () => Promise<boolean>;
  resetOnboarding: () => void;
}

const OnboardingContext = createContext<OnboardingContextProps | undefined>(undefined);

const initialFormState: OnboardingState = {
  personal: { firstName: '', lastName: '' },
  vehicle: { make: '', model: '', year: '', licencePlate: '' },
  purse: { monthlyContribution: '', goal: '' },
};

export const OnboardingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<OnboardingState>(initialFormState);
  const [currentStep, setCurrentStep] = useState(0); // 0 = Welcome, 1 = Personal, 2 = Vehicle, 3 = Purse, 4 = Complete
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [errors, setErrors] = useState<OnboardingContextProps['errors']>({
    personal: {},
    vehicle: {},
    purse: {},
  });

  const updatePersonal = (fields: Partial<OnboardingState['personal']>) => {
    setState((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...fields },
    }));
    // Clear errors for fields being typed
    setErrors((prev) => {
      const nextPersonalErrors = { ...prev.personal };
      Object.keys(fields).forEach((key) => {
        delete nextPersonalErrors[key];
      });
      return { ...prev, personal: nextPersonalErrors };
    });
  };

  const updateVehicle = (fields: Partial<OnboardingState['vehicle']>) => {
    setState((prev) => ({
      ...prev,
      vehicle: { ...prev.vehicle, ...fields },
    }));
    // Clear errors for fields being typed
    setErrors((prev) => {
      const nextVehicleErrors = { ...prev.vehicle };
      Object.keys(fields).forEach((key) => {
        delete nextVehicleErrors[key];
      });
      return { ...prev, vehicle: nextVehicleErrors };
    });
  };

  const updatePurse = (fields: Partial<OnboardingState['purse']>) => {
    setState((prev) => ({
      ...prev,
      purse: { ...prev.purse, ...fields },
    }));
    // Clear errors for fields being typed
    setErrors((prev) => {
      const nextPurseErrors = { ...prev.purse };
      Object.keys(fields).forEach((key) => {
        delete nextPurseErrors[key];
      });
      return { ...prev, purse: nextPurseErrors };
    });
  };

  const validateStep = (step: number): boolean => {
    if (step === 1) {
      const result = personalSchema.safeParse(state.personal);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors((prev) => ({ ...prev, personal: fieldErrors }));
        return false;
      }
      setErrors((prev) => ({ ...prev, personal: {} }));
      return true;
    }

    if (step === 2) {
      const parsedYear = parseInt(state.vehicle.year, 10);
      const result = vehicleSchema.safeParse({
        ...state.vehicle,
        year: isNaN(parsedYear) ? undefined : parsedYear,
      });

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors((prev) => ({ ...prev, vehicle: fieldErrors }));
        return false;
      }
      setErrors((prev) => ({ ...prev, vehicle: {} }));
      return true;
    }

    if (step === 3) {
      const contributionCents = parseCents(state.purse.monthlyContribution);
      const goalCents = parseCents(state.purse.goal);
      
      const result = purseSchema.safeParse({
        monthlyContributionCents: contributionCents === 0 ? undefined : contributionCents,
        goalCents: goalCents === 0 ? undefined : goalCents,
      });

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors((prev) => ({ ...prev, purse: fieldErrors }));
        return false;
      }
      setErrors((prev) => ({ ...prev, purse: {} }));
      return true;
    }

    return true;
  };

  const nextStep = () => {
    if (currentStep === 0) {
      setCurrentStep(1);
      router.push('/onboarding/personal');
      return;
    }

    if (validateStep(currentStep)) {
      if (currentStep === 1) {
        setCurrentStep(2);
        router.push('/onboarding/vehicle');
      } else if (currentStep === 2) {
        setCurrentStep(3);
        router.push('/onboarding/purse');
      }
    }
  };

  const prevStep = () => {
    if (currentStep === 1) {
      setCurrentStep(0);
      router.back();
    } else if (currentStep === 2) {
      setCurrentStep(1);
      router.back();
    } else if (currentStep === 3) {
      setCurrentStep(2);
      router.back();
    }
  };

  const submitOnboarding = async (): Promise<boolean> => {
    if (!validateStep(3)) return false;

    setIsSubmitting(true);
    setSubmitError(null);

    const contributionCents = parseCents(state.purse.monthlyContribution);
    const goalCents = parseCents(state.purse.goal);

    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personal: state.personal,
          vehicle: {
            ...state.vehicle,
            year: parseInt(state.vehicle.year, 10),
          },
          purse: {
            monthlyContributionCents: contributionCents,
            goalCents: goalCents,
          },
        }),
      });

      const json = await response.json();

      if (!response.ok || json.error) {
        setSubmitError(json.error?.message || 'Failed to submit onboarding data.');
        setIsSubmitting(false);
        return false;
      }

      setIsSubmitting(false);
      setCurrentStep(4);
      router.push('/onboarding/complete');
      return true;
    } catch (err: any) {
      setSubmitError(err.message || 'Network error occurred. Please try again.');
      setIsSubmitting(false);
      return false;
    }
  };

  const resetOnboarding = () => {
    setState(initialFormState);
    setCurrentStep(0);
    setErrors({ personal: {}, vehicle: {}, purse: {} });
    setSubmitError(null);
    setIsSubmitting(false);
  };

  return React.createElement(
    OnboardingContext.Provider,
    {
      value: {
        state,
        currentStep,
        isSubmitting,
        submitError,
        errors,
        updatePersonal,
        updateVehicle,
        updatePurse,
        nextStep,
        prevStep,
        validateStep,
        submitOnboarding,
        resetOnboarding,
      },
    },
    children
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};
