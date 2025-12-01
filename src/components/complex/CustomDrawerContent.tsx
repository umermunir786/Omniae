import React, {useState} from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {router, useNavigation} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {appImages, drawerIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, hp, widthPixel, wp} from '@/services/responsive';
import {useAuthStore, useDigitalSimStore} from '@/store';
import {useDrawerStore} from '@/store/slices/drawerSlice';
import Text from '../basic/Text';
import Wrapper from '../basic/Wrapper';

interface MenuSection {
  id: string;
  title: string;
  icon?: ImageSourcePropType;
  isExpandable: boolean;
  isExpanded?: boolean;
  items?: MenuItem[];
  route?: () => void;
}

interface MenuItem {
  id: string;
  title: string;
  icon?: ImageSourcePropType;
  onPress?: () => void;
}

const CustomDrawerContent = (props: any) => {
  const colors = useThemeColor();
  const navigation = useNavigation();
  const {logout} = useAuthStore();
  const {setOriginPath} = useDigitalSimStore();
  const {setIsDrawerOpen} = useDrawerStore();

  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    planTrip: false,
    culturalInsights: false,
    bookingHub: false,
    myBookings: false,
    myPurchases: false,
    myItineraries: false,
    purchaseNew: false,
    travelTools: false,
    settings: false,
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const menuSections: MenuSection[] = [
    {
      id: 'notifications',
      title: 'Notifications',
      icon: drawerIcons.NotificationsIcon,
      isExpandable: false,
      route: () =>
        router.navigate({pathname: '/(tabs)/Home/CommonScreens/Notification'}),
    },
    {
      id: 'translation',
      title: 'Translation',
      icon: drawerIcons.Translate,
      isExpandable: false,
      route: () => router.navigate('/(tabs)/Home/DarwerStack/Translation'),
    },
    {
      id: 'planTrip',
      title: 'PLAN A TRIP',
      isExpandable: true,
      isExpanded: expandedSections.planTrip,
      items: [
        {
          id: 'generalInfo',
          title: 'General Country Info',
          icon: drawerIcons.GenralIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/CountryInfo',
            });
          },
        },
        {
          id: 'connectivity',
          title: 'Connectivity',
          icon: drawerIcons.ConectivityIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/PLanATrip/Connectivity',
            });
          },
        },
        {
          id: 'neighborhoodInfo',
          title: 'Neighborhood Info',
          icon: drawerIcons.NeighborhoodIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/NeighbourInfo',
            });
          },
        },
        {
          id: 'healthSafety',
          title: 'Health & Safety',
          icon: drawerIcons.HealthIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/HealthnSafety',
            });
          },
        },
        {
          id: 'safetyTips',
          title: 'Safety Tips for Women',
          icon: drawerIcons.SafetyIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/HealthnSafety',
              params: {},
            });
          },
        },
        {
          id: 'localCustoms',
          title: 'Common Local Customs',
          icon: drawerIcons.CustomsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/LocalCustoms',
            });
          },
        },
        {
          id: 'travelTips',
          title: 'Travel Tips',
          icon: drawerIcons.TravelTipsIcon,
          onPress: () => {
            router.push({
              pathname: '/(tabs)/Home/DarwerStack/TravelTips/Home',
            });
          },
        },
        {
          id: 'myCart',
          title: 'My Cart',
          icon: drawerIcons.CartIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Cart',
            });
          },
        },
      ],
    },
    {
      id: 'culturalInsights',
      title: 'CULTURAL INSIGHTS',
      isExpandable: true,
      isExpanded: expandedSections.culturalInsights,
      items: [
        {
          id: 'musts',
          title: 'All the Musts',
          icon: drawerIcons.MustsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/AllMusts',
            });
          },
        },
        {
          id: 'dos',
          title: "All the Do's",
          icon: drawerIcons.DosIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/AllDos',
            });
          },
        },
        {
          id: 'donts',
          title: "All the Don'ts",
          icon: drawerIcons.DontsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/AllDonts',
            });
          },
        },
      ],
    },
    {
      id: 'bookingHub',
      title: 'BOOKING HUB',
      isExpandable: true,
      isExpanded: expandedSections.bookingHub,
      items: [
        {
          id: 'currentTrips',
          title: 'Current Trips',
          icon: drawerIcons.CurrentTripIcon,
          onPress: () => {
            router.navigate({
              pathname: '/MyTrips/Home',
              params: {type: 'CurrentTrips'},
            });
          },
        },
        {
          id: 'pasttTrips',
          title: 'Past Trips',
          icon: drawerIcons.PastTripIcon,
          onPress: () => {
            router.navigate({
              pathname: '/MyTrips/Home',
              params: {type: 'PastTrips'},
            });
          },
        },
        {
          id: 'visitedCountries',
          title: 'My Visited Countries',
          icon: drawerIcons.VisitedCountriesIcon,
          onPress: () => {
            router.navigate({
              pathname:
                '/(tabs)/Home/DarwerStack/BookingHub/MyVisitedCountries',
            });
          },
        },
      ],
    },
    {
      id: 'myBookings',
      title: 'My Bookings',
      isExpandable: true,
      isExpanded: expandedSections.myBookings,
      items: [
        {
          id: 'flights',
          title: 'Flights',
          icon: drawerIcons.FlightsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/MyBookings/MyFlights',
            });
          },
        },
        {
          id: 'hotels',
          title: 'Hotels',
          icon: drawerIcons.HotelsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/MyBookings/MyHotels',
            });
          },
        },
        {
          id: 'tours',
          title: 'Tours',
          icon: drawerIcons.ToursIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/MyTrips/Home',
            });
          },
        },
        {
          id: 'activities',
          title: 'Activities',
          icon: drawerIcons.ActivityIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/MyBookings/MyActivities',
            });
          },
        },
      ],
    },
    {
      id: 'myPurchases',
      title: 'My Purchases',
      isExpandable: true,
      isExpanded: expandedSections.myPurchases,
      items: [
        {
          id: 'esim',
          title: 'eSims Card',
          icon: drawerIcons.EsimIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/TravelTools/MyESIM',
              params: {fromDrawer: 'false'},
            });
          },
        },
      ],
    },
    {
      id: 'myItineraries',
      title: 'My Itineraries',
      isExpandable: true,
      isExpanded: expandedSections.myItineraries,
      items: [
        {
          id: 'currentItineraries',
          title: 'Current Itineraries',
          icon: drawerIcons.CurrentItinerariesIcon,
          onPress: () => {
            router.navigate({
              pathname:
                '/(tabs)/Home/DarwerStack/MyIternities/CurrentIternities',
            });
          },
        },
      ],
    },
    {
      id: 'purchaseNew',
      title: 'Purchase Something New',
      isExpandable: true,
      isExpanded: expandedSections.purchaseNew,
      items: [
        {
          id: 'bookFlight',
          title: 'Book a Flight',
          icon: drawerIcons.BookFlightIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/FlightDetails',
            });
          },
        },
        {
          id: 'bookHotel',
          title: 'Book a Hotel',
          icon: drawerIcons.BookHotelIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAHotel/BookAStay',
            });
          },
        },
        {
          id: 'bookTour',
          title: 'Book a Package',
          icon: drawerIcons.BookTourIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
            });
          },
        },
        {
          id: 'bookActivity',
          title: 'Book a Activity',
          icon: drawerIcons.ActivityIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/AddActivities/Activities',
            });
          },
        },
        {
          id: 'buyEsim',
          title: 'Buy eSim Card',
          icon: drawerIcons.BuyEsimIcon,
          onPress: () => {
            setOriginPath('PurchaseNew');
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Home',
            });
          },
        },
        // {
        //   id: 'powerPlug',
        //   title: 'Power Plug Adapter',
        //   icon: drawerIcons.PowerPlugIcon,
        //   onPress: () => {
        //     router.navigate({
        //       pathname:
        //         '/(tabs)/Home/DarwerStack/PurchaseSomethingNew/BuyPowerPlug',
        //     });
        //   },
        // },
      ],
    },
    {
      id: 'travelTools',
      title: 'Travel Tools',
      isExpandable: true,
      isExpanded: expandedSections.travelTools,
      items: [
        {
          id: 'gettingArround',
          title: 'Getting Arround',
          icon: drawerIcons.GettingArroundIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/GettingAround',
            });
          },
        },
        {
          id: 'favorites',
          title: 'Favorites',
          icon: drawerIcons.FavoritesIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/TravelTools/Favorites',
            });
          },
        },
        {
          id: 'myEsim',
          title: 'My eSim',
          icon: drawerIcons.MyEsimIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/TravelTools/MyESIM',
              params: {fromDrawer: 'true'},
            });
          },
        },
        {
          id: 'whatTopPack',
          title: 'What To Pack',
          icon: drawerIcons.PackIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
            });
          },
        },
      ],
    },
    {
      id: 'settings',
      title: 'Settings',
      isExpandable: true,
      isExpanded: expandedSections.settings,
      items: [
        {
          id: 'setting',
          title: 'Settings',
          icon: drawerIcons.SettingsIcon,
          onPress: () => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/Settings/Home',
            });
          },
        },
      ],
    },
  ];

  const renderMenuItem = (item: MenuSection) => {
    return (
      <View key={item.id}>
        <Pressable
          style={[styles.menuItem]}
          onPress={() => {
            if (item.isExpandable) {
              toggleSection(item.id);
            } else if (item?.route) {
              // navigation.dispatch(DrawerActions.closeDrawer());
              item?.route();
            }
          }}>
          <View style={styles.menuItemLeft}>
            {item.icon && (
              <Image
                source={item.icon}
                style={[styles.subMenuIcon, {tintColor: colors.text}]}
              />
            )}
            <Text
              font={item?.isExpandable ? 'medium' : 'regular'}
              color={item?.isExpandable ? colors.text : colors.gray600}
              size={item?.isExpandable ? 14 : 16}
              style={{
                textTransform: item.isExpandable ? 'uppercase' : 'capitalize',
              }}>
              {item.title}
            </Text>
          </View>

          {item.isExpandable && (
            <Ionicons
              name={item.isExpanded ? 'caret-up' : 'caret-down'}
              size={widthPixel(16)}
              color={colors.text}
            />
          )}
        </Pressable>

        {/* Render subitems if expanded */}
        {item.isExpandable && item.isExpanded && item.items && (
          <>
            {item.items.map(subItem => (
              <Pressable
                key={subItem.id}
                style={styles.subMenuItem}
                onPress={() => {
                  setIsDrawerOpen(false);
                  subItem?.onPress?.();
                }}>
                {subItem.icon && (
                  <Image
                    source={subItem.icon}
                    style={[styles.subMenuIcon, {tintColor: colors.gray600}]}
                  />
                )}
                <Text size={16} color={colors.gray600}>
                  {subItem.title}
                </Text>
              </Pressable>
            ))}
          </>
        )}
      </View>
    );
  };

  return (
    <Wrapper scrollable={false} containerStyle={{paddingBottom: 0}}>
      {/* Main Menu Title */}
      <Text font="medium" size={14} style={styles.mainMenuTitle}>
        Main Menu
      </Text>

      {/* User Profile Section */}
      <View style={styles.profileSection}>
        <Pressable
          onPress={() =>
            router.navigate({
              pathname: '/Home/DarwerStack/Settings/EditProfile',
            })
          }>
          <Image source={appImages.profile_image} style={styles.profileImage} />
        </Pressable>

        <Text font="semiBold">SOPHIA CARTER</Text>
      </View>

      {/* Menu Items */}
      <ScrollView
        style={styles.menuContainer}
        showsVerticalScrollIndicator={false}>
        {menuSections.map(renderMenuItem)}
      </ScrollView>
      <Pressable
        style={styles.subMenuItem}
        onPress={() => {
          logout();
          router.replace('/auth/GetStarted');
        }}>
        <Ionicons
          name={'log-out-outline'}
          size={fontPixel(28)}
          color={colors.text}
          style={{marginRight: 5}}
        />
        <Text size={16} font="thin" color={colors.text}>
          {'Logout'}
        </Text>
      </Pressable>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainMenuTitle: {
    textAlign: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2),
    gap: 10,
  },
  profileImage: {
    width: widthPixel(52),
    height: widthPixel(62),
    borderRadius: widthPixel(30),
  },
  menuContainer: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(1.5),
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    marginRight: wp(2.5),
  },
  subItemsContainer: {
    paddingTop: hp(0.5),
  },
  subMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1),
  },
  subMenuIcon: {
    marginRight: wp(2.5),
    width: widthPixel(20),
    height: widthPixel(20),
    resizeMode: 'contain',
  },
});

export default CustomDrawerContent;
