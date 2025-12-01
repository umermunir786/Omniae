import React, {useEffect, useMemo, useState} from 'react';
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
import {useDigitalSimStore} from '@/store';
import {useThemeStore} from '@/store/slices/themeSlice';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

const PlanATripHome = () => {
  const colors = useThemeColor();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const theme = useThemeStore(state => state.theme);
  const {setOriginPath, planATrip, setPlanATrip} = useDigitalSimStore();
  const {booked, hotel, activity, from} = useLocalSearchParams();
  const {bottom, top} = useSafeAreaInsets();
  const [isCountryPickerVisible, setIsCountryPickerVisible] = useState<boolean>(
    planATrip?.isCountryPickerVisible ?? false,
  );
  const [selectedCountry, setSelectedCountry] = useState<any>('');
  const [countryNeedKnow, setCountryNeedKnow] = useState<boolean>(
    planATrip?.countryNeedKnow ?? false,
  );

  useEffect(() => {
    setPlanATrip({selectedCountry});
  }, [selectedCountry]);

  useEffect(() => {
    setPlanATrip({isCountryPickerVisible});
  }, [isCountryPickerVisible]);

  useEffect(() => {
    setPlanATrip({countryNeedKnow});
  }, [countryNeedKnow]);

  const BOOK_TRIP_STATUS = [
    {
      id: 1,
      title: 'General Country Info',
      onPress: () => {
        router.navigate({
          pathname: '/(tabs)/Home/PlanATrip/CountryInfo',
          params: {country: selectedCountry},
        });
      },
    },
    {
      id: 2,
      title: "Country's Need to knows",
      onPress: () => {
        // setCountryNeedKnow(true);
        router.navigate({
          pathname: '/(tabs)/Home/PlanATrip/CountryNeedToKnow',
          params: {country: selectedCountry},
        });
      },
    },
  ];
  const BOOK_TRIP_DO = [
    {
      id: 1,
      title: 'All the Musts',
      icon: appIcons.musts1,
      onPress: () => {
        router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllMusts'});
      },
    },
    {
      id: 2,
      title: "All the Don'ts",
      icon: appIcons.donts,
      onPress: () => {
        router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDonts'});
      },
    },
    {
      id: 3,
      title: "All the Do's",
      icon: appIcons.dos,
      onPress: () => {
        router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDos'});
      },
    },
    {
      id: 4,
      title: 'Common\nLocals Customs',
      icon: appIcons.earth,
      onPress: () => {
        router.navigate({
          pathname: '/(tabs)/Home/PlanATrip/LocalCustoms',
        });
      },
    },
    {
      id: 5,
      title: 'What to Pack',
      icon: appIcons.whatToPack,
      onPress: () => {
        router.navigate({
          pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
        });
      },
    },
    {
      id: 6,
      title: 'Health & Safety',
      icon: appIcons.health,
      onPress: () => {
        router.navigate({pathname:"/Home/DarwerStack/HealthnSafety"});
      },
    },
    {
      id: 7,
      title: 'Neighborhood\nInfo',
      icon: appIcons.navigation,
      onPress: () => {
        router.navigate({pathname: '/(tabs)/Home/PlanATrip/NeighbourInfo'});
      },
    },
    {
      id: 8,
      title: 'Buy eSim Card',
      icon: appIcons.sims,
      onPress: () => {
        setOriginPath('PlanATripHome');
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Home',
        });
      },
    },
    {
      id: 9,
      title: 'The best\nshopping',
      icon: appIcons.shopping,
      onPress: () => {
        router.navigate({
          pathname: '/(tabs)/Home/PlanATrip/BestShopping',
          params: {country: selectedCountry},
        });
      },
    },
  ];
  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={styles.wrapperContainer}
      scrollable>
      <Header containerStyle={styles.header} canGoBack title={'Plan a Trip'} />
      <Spacer height={10} />

      <CountryPickerField
        value={selectedCountry}
        onSelect={country => setSelectedCountry(country)}
        containerStyle={styles.countryPickerField}
      />

      {selectedCountry === '' && (
        <View style={styles.wrapper}>
          <LinearGradient
            colors={['#E0C7C6', '#C9A86B', '#153E36']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.gradientBorder}>
            <View style={styles.innerBackground}>
              <Pressable
                onPress={() => router.navigate({pathname: '/main/ChatBot'})}
                style={styles.chatbotBtn}>
                <Image
                  source={appIcons.agent}
                  resizeMode="cover"
                  style={styles.chatbotIcon}
                />
              </Pressable>
            </View>
          </LinearGradient>
        </View>
      )}

      <View style={styles.flexContainer}>
        {selectedCountry === '' && (
          <Pressable
            onPress={() => {}}
            style={[styles.overlay, {backgroundColor: colors.background}]}
          />
        )}

        <View style={styles.innerContainer}>
          {/* Country Info Cards */}

          <FlatList
            data={BOOK_TRIP_STATUS}
            keyExtractor={KeyExtractor}
            renderItem={({item, index}: any) => (
              <LinearGradient
                colors={['#E0C7C6', '#C9A86B', '#153E36']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={[styles.gradientCard, {width: wp(92), padding: 2}]}>
                <Pressable
                  onPress={item.onPress}
                  style={[
                    globalStyles.rowBetween,
                    styles.card,
                    {
                      width: wp(92) - 4,
                      height: heightPixel(72),
                      borderRadius: 16,
                      paddingHorizontal: widthPixel(16),
                    },
                    globalStyles.rowBetween,
                  ]}>
                  <Text size={16} font="medium">
                    {item.title}
                  </Text>

                  {(booked && index === 0) ||
                  (hotel && index === 1) ||
                  (activity && index === 2) ? (
                    <Image source={appIcons.tick} style={styles.tickIcon} />
                  ) : (
                    <Ionicons
                      name="chevron-forward"
                      size={fontPixel(20)}
                      color={colors.text}
                    />
                  )}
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

        <Button
          disabled={!selectedCountry}
          title="Book a Trip"
          style={styles.bookTripBtn}
          onPress={() =>
            router.navigate({
              pathname: '/(tabs)/Home/BookATrip/PersonalizedExperience',
            })
          }
        />
      </View>
    </Wrapper>
  );
};

export default PlanATripHome;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    wrapperContainer: {
      paddingHorizontal: 0,
      flex: 1,
    },
    wrapper: {
      position: 'absolute',
      right: wp(5),
      bottom: wp(35),
      zIndex: 999,
    },
    header: {
      marginHorizontal: wp(3.5),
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

      height: heightPixel(157),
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
