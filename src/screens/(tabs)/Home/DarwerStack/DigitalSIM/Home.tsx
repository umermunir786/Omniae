import React, {useEffect, useMemo, useState} from 'react';
import {
  BackHandler,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router, useLocalSearchParams, useNavigation} from 'expo-router';
import {
  Button,
  CustomTopTabs2,
  Header,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import {useDigitalSimStore} from '@/store';
import {useThemeStore} from '@/store/slices/themeSlice';

// ---------------- Tabs ---------------- //
const tabs = [
  {label: 'Popular', value: 'Popular'},
  {label: 'Local', value: 'Local'},
  {label: 'Regional', value: 'Regional'},
  {label: 'Global', value: 'Global'},
  {label: 'My Favorites', value: 'MyFavorites'},
];

// ---------------- Mock Data ---------------- //
const POPULAR = [
  {id: 1, title: 'United States', icon: appIcons.flag1, onPress: () => {}},
  {id: 2, title: 'Turkey', icon: appIcons.flag2, onPress: () => {}},
  {id: 3, title: 'Japan', icon: appIcons.flag3, onPress: () => {}},
  {id: 4, title: 'India', icon: appIcons.flag4, onPress: () => {}},
  {id: 5, title: 'United Kingdom', icon: appIcons.flag5, onPress: () => {}},
  {id: 6, title: 'Germany', icon: appIcons.flag6, onPress: () => {}},
];

const LOCAL = [
  {id: 1, title: 'United States', icon: appIcons.flag1, onPress: () => {}},
  {id: 2, title: 'Turkey', icon: appIcons.flag2, onPress: () => {}},
  {id: 3, title: 'Japan', icon: appIcons.flag3, onPress: () => {}},
  {id: 4, title: 'India', icon: appIcons.flag4, onPress: () => {}},
  {id: 5, title: 'United Kingdom', icon: appIcons.flag5, onPress: () => {}},
  {id: 6, title: 'Germany', icon: appIcons.flag6, onPress: () => {}},
  {
    id: 7,
    title: 'United Arab Emirates',
    icon: appIcons.flag7,
    onPress: () => {},
  },
  {id: 8, title: 'Canada', icon: appIcons.flag8, onPress: () => {}},
  {id: 9, title: 'Pakistan', icon: appIcons.pakistanFlag, onPress: () => {}},
];

const REGION = [
  {id: 1, title: 'Asia Explorer', subTitle: '19 Countries', onPress: () => {}},
  {
    id: 2,
    title: 'Europe Explorer',
    subTitle: '39 Countries',
    onPress: () => {},
  },
  {
    id: 3,
    title: 'Yo Asia Explorer',
    subTitle: '22 Countries',
    onPress: () => {},
  },
  {
    id: 4,
    title: 'Yo South American Explorer',
    subTitle: '15 Countries',
    onPress: () => {},
  },
  {
    id: 5,
    title: 'Asia 5 Star Explorer',
    subTitle: '5 Countries',
    onPress: () => {},
  },
  {
    id: 6,
    title: 'North American Explorer',
    subTitle: '2 Countries',
    onPress: () => {},
  },
  {
    id: 7,
    title: 'Middle East Explorer',
    subTitle: '10 Countries',
    onPress: () => {},
  },
  {id: 8, title: 'Sea Explorer', subTitle: '4 Countries', onPress: () => {}},
  {
    id: 9,
    title: 'The American Explorer',
    subTitle: '22 Countries',
    onPress: () => {},
  },
];

const GLOBAL = [
  {
    id: 1,
    title: '1 GB',
    subTitle: 'Price $4.99',
    validity: '90 Days',
    onPress: () => {},
    isFavorite: true,
  },
  {
    id: 2,
    title: '10 GB',
    subTitle: 'Price $12.99',
    validity: '90 Days',
    onPress: () => {},
    isFavorite: true,
  },
  {
    id: 3,
    title: '20 GB',
    subTitle: 'Price $24.99',
    validity: '90 Days',
    onPress: () => {},
    isFavorite: true,
  },
  {
    id: 4,
    title: '40 GB',
    subTitle: 'Price $40.99',
    validity: '90 Days',
    onPress: () => {},
    isFavorite: true,
  },
];

const BOOK_TRIP_DO = [
  {
    id: 1,
    title: 'Works in 100+ Countries',
    icon: appIcons.global1,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllMusts'});
    },
  },
  {
    id: 2,
    title: 'Reliable\nConnection',
    icon: appIcons.wifi,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDonts'});
    },
  },
  {
    id: 3,
    title: 'Instant\nActivation',
    icon: appIcons.chain,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDos'});
    },
  },
  {
    id: 4,
    title: 'No Roaming Surprises',
    icon: appIcons.roaming,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/LocalCustoms'});
    },
  },
];

// ---------------- Home Component ---------------- //
const Home = () => {
  const colors = useThemeColor();
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<string>('Popular');
  const [searchText, setSearchText] = useState<string>('');
  const styles = useMemo(() => createStyles(colors), [colors]);
  const theme = useThemeStore(state => state.theme);
  const [showFavIntro, setShowFavIntro] = useState<boolean>(false);
  const [shops, setShops] = useState(
    GLOBAL.map(item => ({...item, isFavorite: item.isFavorite})),
  );
  const {originPath} = useDigitalSimStore();
  useEffect(() => {
    if (activeTab === 'MyFavorites') {
      if (shops.length === 0) {
        setShowFavIntro(false);

        const t = setTimeout(() => {
          // ✅ Show favorites again after 5 seconds
          setShops(GLOBAL.map(item => ({...item, isFavorite: true})));
          setShowFavIntro(true);
        }, 5000);

        return () => clearTimeout(t);
      } else {
        setShowFavIntro(true);
      }
    } else {
      setShowFavIntro(false);
    }
  }, [activeTab, shops]);

  const getFilteredData = () => {
    const currentData =
      activeTab === 'Local'
        ? LOCAL
        : activeTab === 'Popular'
          ? POPULAR
          : activeTab === 'Regional'
            ? REGION
            : REGION;

    if (!searchText.trim()) return currentData;

    return currentData.filter(item =>
      item.title.toLowerCase().includes(searchText.toLowerCase()),
    );
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setSearchText('');
  };

  const filteredData = getFilteredData();

  useEffect(() => {
    const backAction = () => {
      if (originPath === 'PlanATripHome') {
        router.replace({
          pathname: '/Home/PlanATrip/CountryNeedToKnow',
          params: {from: 'digitalSIM'},
        });
      } else {
        router.replace('/(tabs)/Home/DarwerStack/Home');
      }

      return true; // important! prevents default back behavior
    };

    // // iOS swipe back + iOS NavBar back
    // const unsubscribe = navigation.addListener('beforeRemove', e => {
    //   // Only prevent default if we're not already navigating
    //   if (!e.data.action) {
    //     return;
    //   }

    //   e.preventDefault();

    //   // Execute custom navigation after preventing default
    //   if (originPath === 'PlanATripHome') {
    //     router.replace({
    //       pathname: '/Home/PlanATrip/CountryNeedToKnow',
    //       params: {from: 'digitalSIM'},
    //     });
    //   } else {
    //     router.replace('/(tabs)/Home/DarwerStack/Home?');
    //   }
    // });

    // Android hardware back button
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => {
      backHandler?.remove(); // remove Android listener
    };
  }, [originPath]);

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}} scrollable>
      <Header
        canGoBack
        title="Buy Digital SIM card"
        rightIcon={appIcons.trolley}
        rightIconStyle={{
          height: hp(3),
          width: hp(3),
        }}
        onBackPress={() => {
          console.log(originPath == 'PlanATripHome');
          if (originPath == 'PlanATripHome') {
            router.replace({
              pathname: '/Home/PlanATrip/CountryNeedToKnow',
              params: {from: 'digitalSIM'},
            });
          } else {
            router.replace('/(tabs)/Home/DarwerStack/Home');
          }
        }}
      />
      <Spacer height={20} />

      <TextInput
        linear
        placeholder={`Where do you need an esim`}
        editable
        value={searchText}
        leftIcon={appIcons.magnify}
        onChangeText={setSearchText}
      />
      <Spacer height={30} />

      <Text size={14} style={{lineHeight: 21}}>
        {
          'Stay connected wherever you go. Choose the plan that fits your trip and activate your Esim just a few taps'
        }
      </Text>
      <CustomTopTabs2
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      <Spacer height={20} />

      {activeTab === 'MyFavorites' ? (
        showFavIntro ? (
          <FlatList
            key="fav-intro"
            data={shops} // ✅ Changed from GLOBAL to shops
            keyExtractor={KeyExtractor}
            renderItem={({item}) => (
              <Pressable
                onPress={item.onPress}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: heightPixel(85),
                  marginTop: heightPixel(15),
                  justifyContent: 'center',
                  gap: wp(1.5),
                }}>
                <View style={globalStyles.rowBetween}>
                  <Text size={16} font="medium">
                    {item.title}
                  </Text>
                  <Pressable
                    onPress={() =>
                      setShops(
                        prev =>
                          item.isFavorite
                            ? prev.filter(s => s.id !== item.id) // ❌ remove if unfavorited
                            : [...prev, {...item, isFavorite: true}], // ✅ add back if needed
                      )
                    }
                    style={{alignItems: 'center', gap: heightPixel(5)}}>
                    <Image
                      source={
                        !item.isFavorite
                          ? appIcons.heartShine
                          : appIcons.heartFill
                      }
                      style={{
                        height: heightPixel(25),
                        width: heightPixel(25),
                      }}
                    />
                  </Pressable>
                </View>
                <View style={globalStyles.rowBetween}>
                  <Text size={14} color={colors.gray600}>
                    {'Validity: '}
                    <Text size={14}>{item.validity}</Text>
                  </Text>
                  <Text size={16} font="semiBold" color={colors.primary}>
                    {item.subTitle}
                  </Text>
                </View>
              </Pressable>
            )}
          />
        ) : (
          <View>
            <Spacer height={10} />
            <Text size={18} color={colors.text} font="semiBold">
              {'No Esim yet'}
            </Text>
            <Spacer height={50} />
            <FlatList
              key="grid-two-columns"
              data={BOOK_TRIP_DO}
              keyExtractor={KeyExtractor}
              numColumns={2}
              columnWrapperStyle={{justifyContent: 'space-between'}}
              renderItem={({item}) => (
                <View>
                  <Pressable
                    onPress={item.onPress}
                    style={[globalStyles.rowBetween, styles.card]}>
                    <View style={styles.iconRow}>
                      <Image
                        resizeMode="contain"
                        source={item.icon}
                        style={[
                          styles.cardIcon,
                          {
                            tintColor:
                              item.title === "All the Do's" && theme === 'light'
                                ? colors.primary
                                : undefined,
                          },
                        ]}
                      />
                      <Text
                        size={18}
                        color={colors.secondary}
                        font="semiBold"
                        style={{textAlign: 'center'}}>
                        {item.title}
                      </Text>
                    </View>
                  </Pressable>
                </View>
              )}
            />

            <Spacer height={20} />
            <Text size={14} color={colors.gray} style={{textAlign: 'center'}}>
              {'Add your first esim card to stay connected on your trip'}
            </Text>
            <Spacer height={40} />
            <Button
              title="Buy ESim"
              style={styles.bookTripBtn}
              onPress={() => {}}
            />
          </View>
        )
      ) : activeTab === 'Local' || activeTab === 'Popular' ? (
        <FlatList
          key={`list-${activeTab}`}
          data={filteredData}
          keyExtractor={KeyExtractor}
          renderItem={({item}) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname:
                    '/(tabs)/Home/DarwerStack/DigitalSIM/CountryDataPlan',
                  params: {
                    country: item.title,
                    flag: item.icon,
                  },
                })
              }
              style={[
                globalStyles.rowBetween,
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: heightPixel(60),
                  marginTop: heightPixel(15),
                },
              ]}>
              <View style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
                <Image
                  resizeMode="contain"
                  source={item.icon}
                  style={{
                    width: widthPixel(32),
                    height: heightPixel(32),
                    borderRadius: widthPixel(32),
                  }}
                />
                <Text size={16}>{item.title}</Text>
              </View>
            </Pressable>
          )}
        />
      ) : activeTab === 'Global' || activeTab === 'Regional' ? (
        <FlatList
          key={`list-${activeTab}`}
          data={filteredData}
          keyExtractor={KeyExtractor}
          renderItem={({item}) => (
            <Pressable
              onPress={() =>
                router.navigate({
                  pathname:
                    '/(tabs)/Home/DarwerStack/DigitalSIM/RegionalDataPlan',
                  params: {name: item.title, countries: item.subTitle},
                })
              }
              style={[
                globalStyles.rowBetween,
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: heightPixel(60),
                  marginTop: heightPixel(15),
                },
              ]}>
              <Text size={16} font="medium">
                {item.title}
              </Text>
              <Text size={16} font="semiBold" color={colors.primary}>
                {item.subTitle}
              </Text>
            </Pressable>
          )}
        />
      ) : null}
    </Wrapper>
  );
};

export default Home;

// ---------------- Styles ---------------- //
const createStyles = (colors: Colors) =>
  StyleSheet.create({
    gradientCard: {
      borderRadius: 18,
      padding: 1.47,
      marginTop: heightPixel(20),
      width: wp(42) + 3,
    },
    card: {
      backgroundColor: colors.transparent,
      borderRadius: 14,
      marginBottom: wp(5),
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
      width: widthPixel(185),
    },
  });
