import React, {useMemo, useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router, useLocalSearchParams} from 'expo-router';
import CountryPicker from 'react-native-country-picker-modal';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

const BOOK_TRIP_DO = [
  {
    id: 1,
    title: 'Luxury Brands\nMall',
    name: 'Luxury Brands Mall',
    icon: appIcons.musts1,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllMusts'});
    },
  },
  {
    id: 2,
    title: 'Artisan &\nHandcraft\nMarkets',
    name: 'Artisan & Handcraft Markets',
    icon: appIcons.donts,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDonts'});
    },
  },
  {
    id: 3,
    title: 'Souvenir Shops',
    name: 'Souvenir Shops',
    icon: appIcons.dos,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDos'});
    },
  },
  {
    id: 4,
    title: 'Everyday\nEssentials',
    name: 'Everyday Essentials',
    icon: appIcons.earth,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/PlanATrip/LocalCustoms',
      });
    },
  },
  {
    id: 5,
    title: 'Outlet Stores',
    name: 'Outlet Stores',
    icon: appIcons.whatToPack,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
      });
    },
  },
  {
    id: 6,
    title: 'Tech &\nElectronics\nStores',
    name: 'Tech & Electronics Stores',
    icon: appIcons.health,
    onPress: () => {
      router.navigate({pathname: '/Home/DarwerStack/HealthnSafety'});
    },
  },
  {
    id: 7,
    title: 'Local Food\nMarket',
    name: 'Local Food Market',
    icon: appIcons.navigation,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/NeighbourInfo'});
    },
  },
  {
    id: 8,
    title: 'Fashion\nLifestyle\nBountique',
    name: 'Fashion Lifestyle Bountique',
    icon: appIcons.sims,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
      });
    },
  },
  {
    id: 9,
    title: 'Culture &\nAntique Shops',
    name: 'Culture & Antique Shops',
    icon: appIcons.shopping,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
      });
    },
  },
  {
    id: 9,
    title: 'Jewelry &\nAccessories',
    name: 'Jewelry & Accessories',
    icon: appIcons.shopping,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
      });
    },
  },
];

const BestShoping = () => {
  const colors = useThemeColor();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const theme = useThemeStore(state => state.theme);
  const {country} = useLocalSearchParams();
  const {bottom, top} = useSafeAreaInsets();
  const [isCountryPickerVisible, setIsCountryPickerVisible] =
    useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<any>('');
  const [countryNeedKnow, setCountryNeedKnow] = useState<boolean>(false);

  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={styles.wrapperContainer}
      scrollable>
      <Header
        titleStyle={{width: wp(80)}}
        containerStyle={styles.header}
        canGoBack
        title={`The best shopping In ${country}`}
      />
      <Spacer height={10} />
      <Text size={16} style={{paddingHorizontal: wp(4)}}>
        {
          'From Luxury malls to local artisan markets this are the most recommended places to shop in lebanon'
        }
      </Text>
      <Spacer height={10} />
      <View style={styles.flexContainer}>
        <View style={styles.innerContainer}>
          {/* <Spacer height={20} /> */}

          <FlatList
            data={BOOK_TRIP_DO}
            keyExtractor={KeyExtractor}
            numColumns={2}
            columnWrapperStyle={{justifyContent: 'space-between'}}
            renderItem={({item}: {item: any}) => (
              <LinearGradient
                colors={['#E0C7C6', '#C9A86B', '#153E36']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={styles.gradientCard}>
                <Pressable
                  onPress={() => {
                    router.navigate({
                      pathname: '/Home/PlanATrip/ShoppingDetails',
                      params: {title: item.name},
                    });
                  }}
                  style={[globalStyles.rowBetween, styles.card]}>
                  <View style={[styles.iconRow]}>
                    <Text
                      size={18}
                      font="semiBold"
                      style={{textAlign: 'center'}}>
                      {item.title}
                    </Text>
                  </View>

                  {/* <Ionicons
                      name="chevron-forward"
                      size={fontPixel(20)}
                      color={colors.text}
                    /> */}
                </Pressable>
              </LinearGradient>
            )}
          />

          {/* Country Picker */}
          {isCountryPickerVisible && (
            // @ts-ignore
            <CountryPicker
              visible={isCountryPickerVisible}
              onClose={() => setIsCountryPickerVisible(false)}
              onSelect={country => {
                setSelectedCountry(country.name);
                setIsCountryPickerVisible(false);
              }}
              withFilter
              withFlag
              withCountryNameButton
              withAlphaFilter
              withCallingCode={false}
              preferredCountries={['US', 'GB', 'CA']}
            />
          )}
        </View>
      </View>
    </Wrapper>
  );
};

export default BestShoping;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    wrapperContainer: {
      paddingHorizontal: wp(0),
      flex: 1,
    },
    wrapper: {
      position: 'absolute',
      right: wp(5),
      bottom: wp(25),
      zIndex: 999,
    },
    header: {
      marginHorizontal: wp(4),
    },
    countryPickerField: {
      marginHorizontal: wp(3.5),
    },
    gradientBorder: {
      borderRadius: 50,
      padding: heightPixel(1.5), // thickness of "fake border"
    },
    innerBackground: {
      backgroundColor: colors.border1,
      borderRadius: 50,
      overflow: 'hidden', // keeps gradient clean around edges
    },
    chatbotBtn: {
      borderRadius: heightPixel(50),
      height: heightPixel(50),
      width: heightPixel(50),

      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    chatbotIcon: {
      width: heightPixel(34),
      height: heightPixel(50),
      borderRadius: 0,
    },
    flexContainer: {
      flex: 1,
      // zIndex: 99,
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: screenWidth,
      height: screenHeight * 2,
      opacity: 0.85,
      zIndex: 1,
    },
    innerContainer: {
      marginHorizontal: wp(3.5),
    },
    gradientCard: {
      borderRadius: 18,
      padding: 4,
      marginTop: heightPixel(20),
      width: wp(42) + 8,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 14,

      height: heightPixel(120),
      width: wp(42),
      alignItems: 'center',
      justifyContent: 'center',
    },
    tickIcon: {
      width: widthPixel(20),
      height: heightPixel(20),
      tintColor: colors.primary,
    },
    iconRow: {
      gap: heightPixel(5),
    },
    cardIcon: {
      width: widthPixel(80),
      height: heightPixel(80),
      alignSelf: 'center',
    },
    healthSafety: {
      gap: 5,
      marginTop: heightPixel(15),
    },
    underline: {
      textDecorationLine: 'underline',
    },
    bookTripBtn: {
      position: 'absolute',
      bottom: 20,
      paddingTop: 0,
    },
  });
