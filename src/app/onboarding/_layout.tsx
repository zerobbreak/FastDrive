import { Stack } from 'expo-router';
import { OnboardingProvider } from '@/hooks/useOnboarding';

export default function OnboardingLayout() {
  return (
    <OnboardingProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          gestureEnabled: false, // Disables back gesture globally inside onboarding
        }}
      >
        <Stack.Screen name="index" options={{ gestureEnabled: false }} />
        <Stack.Screen name="personal" options={{ gestureEnabled: true }} />
        <Stack.Screen name="vehicle" options={{ gestureEnabled: true }} />
        <Stack.Screen name="purse" options={{ gestureEnabled: true }} />
        <Stack.Screen name="complete" options={{ gestureEnabled: false }} />
      </Stack>
    </OnboardingProvider>
  );
}
