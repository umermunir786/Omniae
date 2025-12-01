import {useCallback, useEffect} from 'react';
import {BackHandler, Platform} from 'react-native';
import {useNavigation} from 'expo-router';

/**
 * Custom hook to handle back button press (Android) and swipe back gesture (iOS)
 *
 * @param callback - Function to execute when back action is triggered
 *                   Return true to prevent default back action
 *                   Return false to allow default back action
 *
 * @example
 * ```tsx
 * useBackHandler(() => {
 *   Alert.alert('Exit', 'Are you sure?', [
 *     { text: 'Cancel', style: 'cancel' },
 *     { text: 'Yes', onPress: () => router.back() }
 *   ]);
 *   return true; // Prevent default back
 * });
 * ```
 */
export const useBackHandler = (callback: () => boolean | void) => {
  const navigation = useNavigation();

  // Memoize callback to prevent unnecessary re-renders
  const memoizedCallback = useCallback(callback, [callback]);

  useEffect(() => {
    // Android hardware back button handler
    if (Platform.OS === 'android') {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          const result = memoizedCallback();
          // If callback returns undefined, treat as true (prevent default)
          return result === undefined ? true : result;
        },
      );

      return () => backHandler.remove();
    }

    // iOS swipe back gesture handler
    if (Platform.OS === 'ios') {
      const unsubscribe = navigation.addListener('beforeRemove', e => {
        const shouldPrevent = memoizedCallback();

        // If callback returns true or undefined, prevent default back
        if (shouldPrevent !== false) {
          e.preventDefault();
        }
      });

      return unsubscribe;
    }
  }, [memoizedCallback, navigation]);
};

/**
 * Hook to disable back gesture/button on a screen
 * Useful for screens where you don't want users to go back
 */
export const useDisableBack = () => {
  const navigation = useNavigation();

  useEffect(() => {
    if (Platform.OS === 'android') {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => true, // Block back button
      );
      return () => backHandler.remove();
    }

    if (Platform.OS === 'ios') {
      navigation.setOptions({
        gestureEnabled: false, // Disable swipe back
      });
    }
  }, [navigation]);
};
