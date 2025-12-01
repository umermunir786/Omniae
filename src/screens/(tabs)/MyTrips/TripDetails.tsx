import React, {useEffect, useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import MyTripCard from '@/components/complex/MyTripCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const MY_TRIPS = [
  {
    title: 'Qatar Airways',
    city: 'Melbourne - Dubai / ',
    airport: 'Birmingham Ai...',
    date: '06 Mar, Mon - 05:10 pm  ',
    price: '$256',
    iconStyle: {width: widthPixel(110.5), height: heightPixel(132)},
    icon: appImages.qatarPort,
    onPress: () => {},
    titleIcon: false,
    rightIconImage: appIcons.tickCircle,
    type: 'ticket',
  },
  {
    title: 'Murbad, India',
    city: 'Melbourne - Dubai / ',
    airport: 'Birmingham Ai...',
    date: 'Apr 16 - 21 at 05:16 PM  ',
    night: ' night',
    price: '$256',
    iconStyle: {width: widthPixel(110.5), height: heightPixel(132)},
    icon: appImages.bedroom,
    onPress: () => {},
    titleIcon: false,
    rightIconImage: appIcons.tickCircle,
    type: 'stay',
  },
];

const MY_ACTIVITIES = [
  {
    title: 'Desert Safari – Dubai',
    subtitle: 'Experience the gPasten dunes with du...',
    date: '06 Mar, Mon - 05:10 pm',
    price: ' $47',
    iconStyle: {width: widthPixel(110.5), height: heightPixel(132)},
    icon: appImages.desert,
    onPress: () => {},
    titleIcon: false,
    rightIconImage: appIcons.tickCircle,
    type: 'activity',
  },
];

const BOOK_TRIP_DO = [
  {
    id: 1,
    title: 'All the Musts',
    icon: appIcons.musts,
    onPress: () => {
      router.navigate({pathname: '/main/AllMusts'});
    },
  },
  {
    id: 2,
    title: "All the Don'ts",
    icon: appIcons.donts,
    onPress: () => {
      router.navigate({pathname: '/main/AllDonts'});
    },
  },
  {
    id: 3,
    title: "All the Do's",
    icon: appIcons.dos,
    onPress: () => {
      router.navigate({pathname: '/main/AllDos'});
    },
  },
  {
    id: 4,
    title: 'What to Pack',
    icon: appIcons.whatToPack,
    onPress: () => {
      router.navigate({pathname: '/MyTrips/PackingAssistance'});
    },
  },
];

const TripDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {theme} = useThemeStore();
  const [showModal, setShowModal] = useState(false);
  const {
    title = '',
    insurance = 'false',
    iternity = 'false',
  } = useLocalSearchParams();
  const globaletheme = getThemedGlobalStyles(colors);
  const [check, setCheck] = useState(false);
  const [hasInsurance, setHasInsurance] = useState(false);
  const [hasIternity, setHasIternity] = useState(false);

  useEffect(() => {
    setHasInsurance(insurance === 'true');
    setHasIternity(iternity === 'true');
  }, [insurance, iternity]);

  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header title={title} canGoBack />

        <Spacer height={20} />

        <FlatList
          data={MY_TRIPS}
          scrollEnabled={false}
          renderItem={({item}) => (
            <MyTripCard
              onPress={() => {
                item?.type === 'ticket'
                  ? router.navigate({
                      pathname: '/main/TicketDetails',
                      params: {
                        insurance: hasInsurance ? 'true' : null,
                        type: item?.type,
                        data: JSON.stringify(item),
                      },
                    })
                  : router.navigate({
                      pathname: '/MyTrips/BookingInformation',
                      params: {
                        insurance: hasInsurance ? 'true' : null,
                        type: item?.type,
                        data: JSON.stringify(item),
                      },
                    });
              }}
              item={item}
            />
          )}
          keyExtractor={KeyExtractor}
        />

        <Spacer height={20} />

        <Text size={18} font="semiBold">
          My Activities
        </Text>

        <FlatList
          data={MY_ACTIVITIES}
          scrollEnabled={false}
          renderItem={({item}) => (
            <MyTripCard
              onPress={() => {
                router.navigate({
                  pathname: '/MyTrips/BookingInformation',
                  params: {
                    insurance: hasInsurance ? true : false,
                    type: item?.type,
                    data: JSON.stringify(item),
                  },
                });
              }}
              item={item}
            />
          )}
          keyExtractor={KeyExtractor}
        />

        <Spacer height={20} />

        {/* Trip Summary */}
        <View
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            padding: wp(4),
            backgroundColor: colors.card,
            marginHorizontal: wp(0.4),
            borderWidth: 1,
            borderColor: colors.border1,
          }}>
          <Text font="semiBold" size={16}>
            Trip Summary
          </Text>

          <View style={{marginTop: heightPixel(20)}}>
            {[
              {title: 'Flight', price: '$150'},
              {title: 'Hotel', price: '$50'},
              {title: 'Activities', price: '$60'},
              {title: 'Insurance', price: '$100'},
              {title: 'Total', price: '$360'},
            ].map((item, index) => (
              <React.Fragment key={index}>
                <Pressable
                  onPress={() => {}}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}>
                  <Text
                    color={colors.gray600}
                    size={16}
                    style={{marginTop: heightPixel(5)}}>
                    {item.title}
                  </Text>
                  <Text
                    font={item.title === 'Total' ? 'semiBold' : 'medium'}
                    size={16}
                    color={
                      item.title === 'Total' ? colors.primary : colors.text
                    }
                    style={{marginTop: heightPixel(5)}}>
                    {item.price}
                  </Text>
                </Pressable>
                {index !== 4 && (
                  <View
                    style={[
                      globaletheme.spacer,
                      {marginVertical: heightPixel(20)},
                    ]}
                  />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        <Spacer height={20} />

        <Text size={18} font={'semiBold'}>
          All the Musts & Don’ts
        </Text>
        <View>
          <FlatList
            data={BOOK_TRIP_DO}
            keyExtractor={KeyExtractor}
            contentContainerStyle={{paddingBottom: heightPixel(100)}}
            renderItem={({item}) => (
              <LinearGradient
                colors={['#E0C7C6', '#C9A86B', '#153E36']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={styles.gradientCard}>
                <Pressable
                  onPress={item.onPress}
                  style={[
                    globalStyles.rowBetween,
                    {
                      backgroundColor: colors.card,
                      borderRadius: 16,
                      paddingHorizontal: widthPixel(16),
                      height: heightPixel(72),
                    },
                  ]}>
                  <View
                    style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
                    <Image
                      source={item.icon}
                      style={{
                        width: widthPixel(40),
                        height: widthPixel(40),
                        resizeMode: 'contain',
                        tintColor:
                          item.title == "All the Do's" && theme == 'light'
                            ? colors.primary
                            : 'none',
                      }}
                    />
                    <Text size={16} font="medium">
                      {item.title}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={fontPixel(20)}
                    color={colors.text}
                  />
                </Pressable>
              </LinearGradient>
            )}
            ListFooterComponent={() => (
              <>
                <Pressable
                  onPress={() => router.navigate({pathname:"/Home/DarwerStack/HealthnSafety"})}
                  style={[
                    globalStyles.rowCenter,
                    {gap: 5, marginTop: heightPixel(15)},
                  ]}>
                  <Text
                    size={16}
                    style={{textDecorationLine: 'underline'}}
                    color={colors.pink}
                    font="semiBold">
                    Health & Safety
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={fontPixel(20)}
                    color={colors.pink}
                  />
                </Pressable>

                <Spacer height={20} />
                <Text size={18} font={'semiBold'}>
                  Nearby Places:
                </Text>
                <Spacer height={10} />

                <Pressable
                  onPress={() =>
                    router.navigate({pathname: '/MyTrips/Nearby'})
                  }>
                  <Image
                    style={{height: 172, width: 390, borderRadius: 10}}
                    source={appImages.newYorkMap}
                    resizeMode="contain"
                  />
                </Pressable>

                <Spacer height={20} />
                <View style={globalStyles.rowBetween}>
                  <Text size={18} font={'semiBold'}>
                    SOS
                  </Text>
                  <Pressable onPress={() => setCheck(!check)}>
                    <Ionicons
                      name={check ? 'checkbox' : 'square-outline'}
                      size={20}
                      color={colors.primary}
                    />
                  </Pressable>
                </View>

                <Spacer height={20} />
                <Text size={16} font="thin" color={colors.gray600}>
                  Alert a family member/friend of their last known location if
                  they don’t log into the app within a certain number of hours?
                </Text>
              </>
            )}
          />
        </View>
      </Wrapper>

      {/* ✅ Bottom Action Button */}
      <View
        style={{
          backgroundColor: colors.background,
          width: wp(100),
          padding: wp(3.5),
        }}>
        {hasInsurance ? (
          <Button
            style={{
              backgroundColor: `${colors.secondary}`,
              width: wp(93),
            }}
            disabled
            title="See Insurance Benefits"
            titleStyle={{color: colors.black}}
            onPress={() => {
              router.navigate({
                pathname: '/Home/CommonScreens/TravelInsaurance',
                params: {
                  title: 'Protect Your Trip',
                  description:
                    'Flight delays or cancellations? We’ve got you covered.',
                },
              });
            }}
          />
        ) : hasIternity ? (
          <Button
            style={{
              // backgroundColor: colors.background,
              // borderWidth: wp(0.2),
              // borderColor: colors.primary,
              width: wp(93),
            }}
            title="My Itinerary"
            titleStyle={{color: colors.white}}
            onPress={() => {
              router.navigate({
                pathname:
                  '/(tabs)/Home/DarwerStack/MyIternities/CurrentIternities',
              });
            }}
          />
        ) : null}
      </View>
    </>
  );
};

export default TripDetails;

const styles = StyleSheet.create({
  icon32: {
    width: widthPixel(35),
    height: widthPixel(35),
  },
  flexContainer: {
    flex: 1,
    paddingHorizontal: wp(3.5),
  },
  gradientCard: {
    borderRadius: 18,
    padding: 2,
    marginTop: heightPixel(15),
  },
});
