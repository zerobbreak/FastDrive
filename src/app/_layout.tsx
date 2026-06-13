import React, { useEffect, useState } from 'react';
import { useColorScheme, ActivityIndicator, View } from 'react-native';
import { DarkTheme, DefaultTheme, ThemeProvider, Stack, useSegments, router } from 'expo-router';
import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const segments = useSegments();
  const [isReady, setIsReady] = useState(false);
  const [hasVehicle, setHasVehicle] = useState<boolean | null>(null);

  // Gating check: query the API to see if the user has completed onboarding (i.e. has a vehicle)
  const checkOnboardingStatus = async () => {
    try {
      const res = await fetch('/api/dashboard');
      if (!res.ok) {
        throw new Error('Network response not ok');
      }
      const json = await res.json();
      const vehicleExists = !!(json.data && json.data.vehicle);
      setHasVehicle(vehicleExists);
    } catch (err) {
      console.warn('Redirect status check failed, defaulting to false:', err);
      setHasVehicle(false);
    } finally {
      setIsReady(true);
    }
  };

  const segmentsPath = segments.join('/');

  // Re-run status check on mount and whenever the segment changes (e.g. from complete to dashboard)
  useEffect(() => {
    const timer = setTimeout(() => {
      checkOnboardingStatus();
    }, 0);
    return () => clearTimeout(timer);
  }, [segmentsPath]);

  // Handle routing redirects based on status
  useEffect(() => {
    if (!isReady || hasVehicle === null) return;

    const firstSegment = segmentsPath.split('/')[0];
    const inOnboardingGroup = firstSegment === 'onboarding';
    const inAuthGroup = firstSegment === 'auth';

    if (!hasVehicle && !inOnboardingGroup && !inAuthGroup) {
      // User is logged in but has no registered vehicle: redirect to onboarding welcome
      // Timeout ensures the router is fully mounted before replacement
      const timer = setTimeout(() => {
        router.replace('/onboarding');
      }, 100);
      return () => clearTimeout(timer);
    } else if (hasVehicle && inOnboardingGroup) {
      // User registered a vehicle: redirect back to home dashboard
      const timer = setTimeout(() => {
        router.replace('/');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isReady, hasVehicle, segmentsPath]);

  if (!isReady || hasVehicle === null) {
    // Show a premium landing loader during state check
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1C2740' }}>
        <ActivityIndicator size="large" color="#76D8C5" />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth" />
      </Stack>
    </ThemeProvider>
  );
}
