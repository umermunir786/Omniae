import {Text, View} from 'react-native';
import {Stack} from 'expo-router';

export default function LayoutDrawerSettings() {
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
