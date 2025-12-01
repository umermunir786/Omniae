import {ActivityIndicator, Image, LogBox, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {Stack, usePathname, useSegments} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import FlashMessage from 'react-native-flash-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {appIcons} from '@/constants/assets';
import {colors as colorConstants} from '@/constants/colors';
import {useFonts} from '@/hooks/useFonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
// import { SocketProvider } from "@/context/SocketContext";
import {useAuthStore} from '@/store';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const fontsLoaded = useFonts();
  const {userData} = useAuthStore() as any;
  const path = usePathname();
  const colors = useThemeColor();
  const segments = useSegments();
  console.log(segments, path);
  // if (__DEV__) {
  //   require('../../ReactotronConfig');
  // }
  LogBox.ignoreLogs([
    'VirtualizedLists should never be nested inside plain ScrollViews',
  ]);

  // Show loading screen while fonts are loading
  if (!fontsLoaded) {
    return (
      <View
        style={{
          backgroundColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
        }}>
        <Image
          source={appIcons.logoGreen}
          style={{
            width: widthPixel(321),
            height: heightPixel(321),
            resizeMode: 'contain',
            tintColor: 'white',
          }}
        />
      </View>
    );

    // Alternative loading screen with gradient:
    // return (
    //   <LinearGradient
    //     colors={['#E0C7C6', '#C9A86B', '#153E36']}
    //     start={{x: 0, y: 0}}
    //     end={{x: 1, y: 1}}
    //     style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    //     <ActivityIndicator size="large" color="#ffffff" />
    //   </LinearGradient>
    // );
  }

  // Hide splash screen once fonts are loaded
  SplashScreen.hideAsync();

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <KeyboardProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              // borderRadius: wp(12),
              // overflow: 'hidden',
              // margin: wp(2),
            },
          }}>
          <Stack.Screen name="auth" />
        </Stack>
        <FlashMessage position="top" statusBarHeight={hp(3)} />
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
