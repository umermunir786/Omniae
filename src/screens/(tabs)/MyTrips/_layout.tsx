import React from 'react';
import {Stack} from 'expo-router';
import {useThemeColor} from '@/hooks/useThemeColor';

export default function MyTripsLayout() {
  const colors = useThemeColor();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#FFFFFF'},
        // gestureEnabled: false,
      }}
      initialRouteName="Home"
    />
  );
}
