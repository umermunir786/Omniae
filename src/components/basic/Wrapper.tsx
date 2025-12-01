import React from 'react';
import {StatusBar, View, ViewStyle} from 'react-native';
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from 'react-native-keyboard-controller';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';
import Spacer from './Spacer';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'react-native';
import { appIcons } from '@/constants/assets';
import { StyleSheet } from 'react-native';
import { ThemeColors } from '@/constants/colors';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { usePathname } from 'expo-router';

interface WrapperProps {
  children: React.ReactNode;
  canGoBack?: boolean;
  title?: string;
  scrollable?: boolean;
  bottomComponent?: React.ReactNode;
  containerStyle?: ViewStyle;
  statusbar?: boolean;
  statusbarColor?: string;
  keyboardProps?: KeyboardAwareScrollViewProps;
}

const Wrapper = (props: WrapperProps) => {
  const {
    children,
    scrollable = true,
    containerStyle = {},
    statusbar = true,
    statusbarColor,
    keyboardProps,
  } = props;
  const colors = useThemeColor();
  const {top, bottom} = useSafeAreaInsets();
  const {theme} = useThemeStore();
  const pathname = usePathname();
  
 
   // Show the bottom TabBar on all screens except specific flows.
   const hidePrefixes = [
     '/Home/BookATrip/',
     '/Home/BookAFlight/',
     '/Home/BookAHotel/',
     '/Home/PlanATrip/',
     '/Home/CommonScreens/',
     '/Home/DarwerStack/DigitalSIM',
     '/Home/DarwerStack/TravelTools',
     '/Home/DarwerStack/MyIternities',
     '/Home/DarwerStack/Settings',
     '/MyTrips/Nearby',
     '/Home/BookAPackage/',
     // Tabs-prefixed variants
     '/(tabs)/Home/BookATrip/',
     '/(tabs)/Home/BookAFlight/',
     '/(tabs)/Home/BookAHotel/',
     '/(tabs)/Home/PlanATrip/',
     '/(tabs)/Home/CommonScreens/',
     '/(tabs)/Home/DarwerStack/DigitalSIM',
     '/(tabs)/Home/DarwerStack/TravelTools',
     '/(tabs)/Home/DarwerStack/MyIternities',
     '/(tabs)/Home/DarwerStack/Settings',
     '/(tabs)/MyTrips/Nearby',
     '/(tabs)/Home/BookAPackage/',
     '/Home/AddActivities/ActivitiesDetails',
     '/Home/DarwerStack/GettingAround',
     '/MyTrips/BookingInformation',
     '/Home/AddActivities/BookingInformation'
   ];
 
   const showExceptions = [
     '/Home/BookATrip/BookATrip',
     '/Home/BookAFlight/FlightSearch',
     '/Home/BookAFlight/BookATripStatus',
     '/Home/BookAHotel/BookAStay',
     '/Home/BookAPackage/PopularPackages',
     '/Home/DarwerStack/DigitalSIM/Home',
     '/Home/DarwerStack/MyIternities/CurrentIternities',
     '/MyTrips/Home',
     '/Home/CommonScreens/BookATrip',
     // Tabs-prefixed variants
     '/(tabs)/Home/BookAFlight/BookATripStatus',
     '/(tabs)/Home/BookAHotel/BookAStay',
     '/(tabs)/Home/BookAPackage/PopularPackages',
     '/(tabs)/Home/DarwerStack/DigitalSIM/Home',
     '/(tabs)/Home/DarwerStack/MyIternities/CurrentIternities',
     '/(tabs)/MyTrips/Home',
     '/(tabs)/Home/CommonScreens/BookATrip',
 
     '/Home/PlanATrip/CountryNeedToKnow',
     '/Home/PlanATrip/AllMusts',
     '/Home/PlanATrip/AllDonts',
     '/Home/PlanATrip/AllDos',
     '/Home/BookAFlight/WhatToPack',
     '/main/HealthnSafety',
     '/Home/DarwerStack/TravelTools/MyESIM',
     '/Home/DarwerStack/TravelTools/SIMCardDetails',
     '/Home/DarwerStack/MyIternities/IternitiesDetails',
     '/Home/DarwerStack/DigitalSIM/CountryDataPlan',
     '/Home/DarwerStack/TravelTools/Favorites',
     '/Home/DarwerStack/Settings/TermsOfServices',
     '/Home/DarwerStack/Settings/PrivacyPolicy',
     '/Home/DarwerStack/Settings/AboutUs',
     '/Home/DarwerStack/Settings/InsurancePolicy',
     '/Home/DarwerStack/Settings/FAQ',
     '/Home/DarwerStack/Settings/ManageTravelPartners',
     '/Home/CommonScreens/Notification',
     '/Home/PlanATrip/CountryInfo',
     '/Home/PlanATrip/NeighbourInfo',
     '/Home/PlanATrip/LocalCustoms',
     '/Home/PlanATrip/BestShopping',
     '/Home/PlanATrip/ShoppingDetails',
    "/Home/DarwerStack/HealthnSafety"
     
   ];
 
   const shouldHideTabBar =
     hidePrefixes.some(p => pathname?.startsWith(p)) &&
     !showExceptions.some(e => pathname?.startsWith(e));
 
  const styles = createStyles(colors, top, bottom, scrollable,shouldHideTabBar);
  
  // Draggable button position using Reanimated
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });
  
  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = {
        x: translateX.value,
        y: translateY.value,
      };
    })
    .onUpdate((event) => {
      translateX.value = event.translationX + context.value.x;
      translateY.value = event.translationY + context.value.y;
    })
    .onEnd(() => {
      translateX.value = withSpring(translateX.value);
      translateY.value = withSpring(translateY.value);
    });
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: wp(3.5),
        paddingBottom: scrollable ? 0 : bottom,
        ...containerStyle,
      }}>
      {statusbar && (
        <>
          <View
            style={{
              height: top,
              backgroundColor: statusbarColor
                ? statusbarColor
                : colors.background,
            }}
          />
          <StatusBar
            barStyle={theme == 'dark' ? 'light-content' : 'dark-content'}
          />
        </>
      )}
       <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.gradientBorder, animatedStyle]}>
          <LinearGradient
            colors={['#E0C7C6', '#C9A86B', '#153E36']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={{borderRadius: heightPixel(50), padding: heightPixel(1.5)}}>
            <View style={styles.innerBackground}>
              <Image
                source={appIcons.agent}
                resizeMode="contain"
                style={styles.icon24x29}
              />
            </View>
          </LinearGradient>
        </Animated.View>
      </GestureDetector>
      {scrollable ? (
        <KeyboardAwareScrollView
          style={{flex: 1}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
          }}
          {...keyboardProps}>
          {children}
         
          <Spacer height={bottom} />
         
        </KeyboardAwareScrollView>
      ) : (
        children
      )}
    </View>
  );
};

export default Wrapper;

const createStyles = (
  colors: ThemeColors,
  top: number,
  bottom: number,
  scrollable: boolean,
  shouldHideTabBar: boolean
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingTop: top,
      paddingBottom: bottom,
    },
    content: {
      flex: 1,
      paddingTop: top,
      paddingBottom: bottom,
    },
    gradientBorder: {
      position: 'absolute',
      bottom: bottom + (shouldHideTabBar ? heightPixel(150) : heightPixel(-10)),
      zIndex: 999,
      right: widthPixel(20),
      borderRadius: heightPixel(50),
      padding: heightPixel(1.5),
      elevation: 8, // Android shadow
      shadowColor: '#000', // iOS shadow
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.3,
      shadowRadius: 6,
    },
    innerBackground: {
      backgroundColor: colors.border1,
      borderRadius: heightPixel(50),
      overflow: 'hidden',
    },
    icon24x29: {
      width: widthPixel(40),
      height: widthPixel(40),
    },
  });
