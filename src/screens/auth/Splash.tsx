import React, {useEffect} from 'react';
import {ImageBackground, StatusBar, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text} from '@/components';
import {appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel, wp} from '@/services/responsive';
import {Storage} from '@/services/storage';
import {useAuthStore} from '@/store';

const Splash = () => {
  const colors = useThemeColor();
  const {token, isLoggedIn} = useAuthStore();
  const {bottom} = useSafeAreaInsets();

  useEffect(() => {
    let timeout: any;

    const init = async () => {
      const isOnboarding = await Storage.getItem('isOnboarding');
      timeout = setTimeout(() => {
        if (isOnboarding) {
          isLoggedIn
            ? router.replace('/(tabs)/Home/DarwerStack/Home')
            : router.replace('/auth/GetStarted');
        } else {
          router.replace('/auth/OnBoarding');
        }
      }, 2000);
    };

    init();

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <ImageBackground
        source={appImages.onBoarding1}
        style={styles.slide}
        resizeMode="cover">
        <View style={[styles.flashContainer, {paddingBottom: bottom + hp(2)}]}>
          <Text size={24} color={colors.white} font="bold">
            Welcome to
          </Text>
          <Text size={52} color={colors.secondary} font="semiBold">
            OMNIÆ
          </Text>
          <Text size={16} color={colors.white}>
            A  travel app designed for women. Book flights and hotels, plan
            routes, and get safety and helpful alerts — all personalized for
            you.
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    width: wp(100),
    height: '100%',
  },
  flashContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingVertical: wp(7),
    width: widthPixel(390),
    alignSelf: 'center',
  },
});
