import React from 'react';
import {Stack} from 'expo-router';
import {useThemeColor} from '@/hooks/useThemeColor';

export default function Home() {
  const colors = useThemeColor();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#FFFFFF'},
        // gestureEnabled: false,
      }}
      initialRouteName="DarwerStack">
      <Stack.Screen name="DarwerStack" />

      <Stack.Screen name="BookATrip/PersonalizedExperience" />
      <Stack.Screen name="BookATrip/TripType" />
      <Stack.Screen name="BookATrip/TravelingType" />
      <Stack.Screen name="BookATrip/ExperienceLookingFor" />
      <Stack.Screen name="BookAFlight/FlightDetails" />
      <Stack.Screen name="BookAFlight/WhatToPack" />
      <Stack.Screen name="BookAFlight/EssentialsChecklist" />
      <Stack.Screen name="BookAFlight/TicketDetails" />
      <Stack.Screen name="BookAFlight/BookingInformation" />
      <Stack.Screen name="BookAFlight/TicketStatus" />
      <Stack.Screen name="BookAFlight/TravelInsurance" />
      <Stack.Screen name="BookAFlight/PaymentMethod" />
      <Stack.Screen name="BookAFlight/CardDetails" />
      <Stack.Screen name="BookAFlight/SaveYourTrip" />
      <Stack.Screen
        options={{statusBarBackgroundColor: colors.primary}}
        name="BookAFlight/BookSuccessQuote"
      />

      <Stack.Screen name="BookAHotel/SelectProperty" />
      <Stack.Screen name="BookAHotel/HotelDetails" />
      <Stack.Screen name="BookAHotel/Filter" />
      <Stack.Screen name="BookAHotel/BookingInformation" />
      <Stack.Screen name="BookAHotel/BookAStay" />
      <Stack.Screen name="BookAPackage/BookingInformation" />
      <Stack.Screen name="BookAPackage/PackageDetails" />
      <Stack.Screen name="BookAPackage/ActivityDetails" />
      <Stack.Screen name="BookAPackage/FlightDetails" />
      <Stack.Screen name="BookAPackage/HotelDetails" />
      <Stack.Screen name="BookAPackage/PopularPackages" />
      <Stack.Screen name="AddActivities/AllActivities" />
    </Stack>
  );
}
