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
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useDigitalSimStore} from '@/store';
import {useThemeStore} from '@/store/slices/themeSlice';

const CountryNeedToKnow = () => {
  const colors = useThemeColor();
  const theme = useThemeStore(state => state.theme);
  const {country} = useLocalSearchParams();
  const {setOriginPath, setPlanATrip, planATrip} = useDigitalSimStore();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const initialCountry =
    typeof country === 'string' ? country : (planATrip?.selectedCountry ?? '');
  const [selectedCountry, setSelectedCountry] =
    useState<string>(initialCountry);

  // Keep local selectedCountry in sync with params/store
  useEffect(() => {
    const resolved =
      typeof country === 'string'
        ? country
        : (planATrip?.selectedCountry ?? '');
    if (resolved && resolved !== selectedCountry) {
      setSelectedCountry(resolved);
    }
  }, [country, planATrip?.selectedCountry]);

  // Persist local changes back to global store
  useEffect(() => {
    if (selectedCountry) {
      setPlanATrip({selectedCountry});
    }
  }, [selectedCountry]);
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
        router.navigate({pathname: '/Home/DarwerStack/HealthnSafety'});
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
        // Persist selected country globally before navigating to Digital SIM
        if (selectedCountry) {
          setPlanATrip({selectedCountry});
        }
        router.replace({
          pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Home',
          params: {country: selectedCountry},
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
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}} scrollable>
      <Header canGoBack title="Country's Need to knows" />
      <Spacer height={10} />

      <CountryPickerField
        value={selectedCountry}
        onSelect={country => setSelectedCountry(country)}
        containerStyle={styles.countryPickerField}
      />
      <Spacer height={10} />
      <View>
        <Text style={{textAlign: 'center'}} size={14} color={colors.gray}>
          {'Your current nationality is Sharjah UAE.'}
        </Text>

        {/* Musts & Don'ts Cards */}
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
                onPress={item.onPress}
                style={[globalStyles.rowBetween, styles.card]}>
                <View style={[styles.iconRow]}>
                  <Image
                    resizeMode="contain"
                    source={item.icon}
                    style={[
                      styles.cardIcon,
                      {
                        tintColor:
                          item.title == "All the Do's" && theme == 'light'
                            ? colors.primary
                            : 'none',
                      },
                    ]}
                  />
                  <Text size={18} font="semiBold" style={{textAlign: 'center'}}>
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
          // ListFooterComponent={() => (
          //   <>
          //     <Pressable
          //       onPress={() => router.navigate('/main/HealthnSafety')}
          //       style={[globalStyles.rowCenter, styles.healthSafety]}>
          //       <Text
          //         size={16}
          //         style={styles.underline}
          //         color={colors.pink}
          //         font="semiBold">
          //         {'Health & Safety'}
          //       </Text>
          //       <Ionicons
          //         name="arrow-forward"
          //         size={fontPixel(20)}
          //         color={colors.pink}
          //       />
          //     </Pressable>
          //     <Spacer height={80} />
          //   </>
          // )}
        />
      </View>
    </Wrapper>
  );
};

export default CountryNeedToKnow;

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
      //   marginHorizontal: wp(3.5),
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
