import {StatusBar} from 'react-native';
import {Tabs, usePathname} from 'expo-router';
import {CustomTabBar} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';

export default function TabLayout() {
  const colors = useThemeColor();
  const pathname = usePathname();
  // console.log(pathname);
  return (
    <>
      <StatusBar
        backgroundColor={colors.background}
        barStyle={'dark-content'}
        translucent={true}
      />
      <Tabs
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{headerShown: false}}>
        <Tabs.Screen name="Home" options={{title: 'Home'}} />
        <Tabs.Screen name="MyTrips" options={{title: 'My Trips'}} />
        {/* <Tabs.Screen name="Home/DarwerStack" options={{title: 'Main Menu'}} /> */}
      </Tabs>
    </>
  );
}
