import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

interface OnboardingProgressProps {
  currentStep: number; // 1, 2, or 3
  totalSteps?: number;
}

export function OnboardingProgress({ currentStep, totalSteps = 3 }: OnboardingProgressProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ThemedText type="smallBold" themeColor="textSecondary" style={styles.stepText}>
        Step {currentStep} of {totalSteps}
      </ThemedText>
      <View style={styles.dotsContainer}>
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const stepNum = idx + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;

          return (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor: isActive
                    ? theme.accent
                    : isCompleted
                    ? theme.accentSecondary
                    : theme.backgroundSelected,
                  width: isActive ? 24 : 8,
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    gap: Spacing.one,
  },
  stepText: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    transitionProperty: 'width, background-color',
    transitionDuration: '300ms',
  } as any, // Cast as any because transitionProperty is web-specific but tolerated by RN style sheet compilation
});
