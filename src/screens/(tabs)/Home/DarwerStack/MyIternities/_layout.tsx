import {Text, View} from 'react-native';
import {Stack} from 'expo-router';

export default function LayoutDrawer() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#FFFFFF'},
        // gestureEnabled: false,
      }}
      initialRouteName="CurrentIternities"
    />
  );
}
