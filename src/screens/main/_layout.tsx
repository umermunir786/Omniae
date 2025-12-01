import React from 'react';
import {Stack} from 'expo-router';

export default function Home() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        // gestureEnabled: false,
      }}>
      <Stack.Screen name="Notification" />
      <Stack.Screen name="HealthnSafety" />
    </Stack>
  );
}
