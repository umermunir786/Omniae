import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, usePathname} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel} from '@/services/responsive';
import {useDrawerStore} from '@/store/slices/drawerSlice';
import Spacer from '../basic/Spacer';
import Text from '../basic/Text';

const icons = {
  Home: {
    true: appIcons.HomeIconFocused,
    false: appIcons.HomeIcon,
  },
  MyTrips: {
    true: appIcons.MyTripsIconFocused,
    false: appIcons.MyTripsIcon,
  },
  MainMenu: {
    true: appIcons.MainMenuIconFocused,
    false: appIcons.MainMenuIcon,
  },
};

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const {bottom} = useSafeAreaInsets();
  const colors = useThemeColor();
  const pathname = usePathname();
  const {isDrawerOpen, setIsDrawerOpen} = useDrawerStore();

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
    '/Home/AddActivities/BookingInformation',
    '/main/CancelBooking',
    '/Home/AddActivities/Filter'
    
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
    '/Home/DarwerStack/DigitalSIM/RegionalDataPlan',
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

  if (shouldHideTabBar) {
    return null;
  }

  return (
    <View
      style={{
        backgroundColor: colors.background,
        borderTopColor: colors.border1,
        // borderTopEndRadius: heightPixel(10),
        // borderTopStartRadius: heightPixel(10),
        borderTopWidth: 1,
        flexDirection: 'row',
        height: bottom + heightPixel(70),
        paddingBottom: bottom,
        paddingTop: heightPixel(10),
      }}>
      <FlatList
        data={state.routes}
        scrollEnabled={false}
        keyExtractor={KeyExtractor}
        numColumns={3}
        renderItem={({item, index}) => {
          const {options} = descriptors[item.key];
          const label = options.title ?? item.name;
          const isFocused =
            label === 'MainMenu'
              ? isDrawerOpen
              : label === 'Home' && isDrawerOpen
                ? false
                : state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: item.key,
              canPreventDefault: true,
            });

            if (label === 'MainMenu') {
              router.push({
                pathname: '/(tabs)/Home/DarwerStack/Home',
                params: {openDrawer: 'true'},
              });
              return;
            } else if (label === 'Home') {
              router.navigate({
                pathname: '/(tabs)/Home/DarwerStack/Home',
              });
              return;
            } else {
              setIsDrawerOpen(false);
            }

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(item.name as keyof typeof icons);
            }
          };

          return (
            <TouchableOpacity
              onPress={onPress}
              style={{width: '33%'}}
              activeOpacity={0.9}>
              <View style={{flex: 1}}>
                <Image
                  source={
                    icons[item.name as keyof typeof icons][`${isFocused}`]
                  }
                  style={{
                    width:
                      label == 'MainMenu' ? widthPixel(28) : widthPixel(32),
                    height:
                      label == 'MainMenu' ? widthPixel(28) : widthPixel(32),
                    alignSelf: 'center',
                    tintColor: isFocused ? colors.primary : colors.gray400,
                  }}
                  resizeMode="contain"
                />
              </View>
              <Spacer height={5} />
              <Text
                size={12}
                color={isFocused ? colors.primary : colors.gray400}
                font="medium"
                style={{alignSelf: 'center'}}>
                {label == 'MainMenu' ? 'Main Menu' : label}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '75%',
  },
  focused: {
    // transform: [{ scale: 1.2 }],
  },
});
