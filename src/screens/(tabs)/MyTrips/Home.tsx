import React, {useEffect, useState} from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Button,
  CustomTopTabs,
  Header,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import MyTripCard from '@/components/complex/MyTripCard';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const MY_TRIPS = [
  {
    title: 'Bali Bliss Gateaway',
    subtitle: 'Bali - Indonesia',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(110.5), height: heightPixel(132)},
    onPress: () => {},
    titleIcon: appIcons.greenShield,
    insurance: true,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    titleIcon: appIcons.greenShield,
    insurance: true,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    insurance: false,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    insurance: false,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    insurance: false,
    type: 'trip',
  },
];

const PAST_TRIPS = [
  {
    title: 'Bali Bliss Gateaway',
    subtitle: 'Bali - Indonesia',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(110.5), height: heightPixel(132)},
    onPress: () => {},
    titleIcon: appIcons.pencil,
    iternity: true,
    insurance: false,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    iternity: false,
    insurance: false,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    iternity: false,
    insurance: false,
    type: 'trip',
  },
  {
    title: 'Dubai Trip',
    subtitle: 'Melbourne - Dubai / Birmingham Airport',
    date: '06 Mar, Mon - 10 Mat, Tue',
    price: ' $280',
    day: '(5 Days)',
    iconStyle: {width: widthPixel(120), height: heightPixel(122)},
    onPress: () => {},
    iternity: false,
    insurance: false,
    type: 'trip',
  },
];

const tabs = [
  {label: 'Upcoming Trips', value: 'Upcoming Trips'},
  {label: 'Past Trips', value: 'Past Trips'},
];

const Home = () => {
  const colors = useThemeColor();
  const {type = ''} = useLocalSearchParams();
  const {top} = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>(
    type === 'PastTrips' ? 'Past Trips' : 'Upcoming Trips',
  );
  const [search, setSearch] = useState<string>('');
  const [trips, setTrips] = useState<boolean>(false);

  useEffect(() => {
    if (type === 'PastTrips') {
      setActiveTab('Past Trips');
    } else {
      setActiveTab('Upcoming Trips');
    }

    setTimeout(() => {
      setTrips(true);
    }, 3000);
  }, [type]);

  // ✅ Filter trips only by title
  const filteredData = (
    activeTab === 'Past Trips' ? PAST_TRIPS : MY_TRIPS
  ).filter(item => item.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <Wrapper
      containerStyle={{paddingHorizontal: 0}}
      keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        title="My Trips"
        showShadow
        containerStyle={{
          paddingHorizontal: wp(3.5),
          backgroundColor: colors.background,
          height: heightPixel(120 - top),
        }}
        canGoBack
        onBackPress={() => {
          router?.back();
          // router.replace('/(tabs)/Home/DarwerStack/Home')
        }}
        rightIcon={appIcons.NotificationIcon}
        onRightPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/CommonScreens/Notification',
          });
        }}
        rightIconStyle={styles.icon32}
      />

      <Spacer height={20} />
      <View style={styles.flexContainer}>
        <TextInput
          linear
          placeholder="Search Trip"
          leftIcon={appIcons.magnify}
          value={search}
          onChangeText={setSearch}
        />
        <Spacer height={20} />
        <CustomTopTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={value => setActiveTab(value)}
        />

        <Spacer height={20} />
        {trips ? (
          <FlatList
            data={filteredData}
            scrollEnabled={false}
            renderItem={({item}: {item: any}) => (
              <MyTripCard
                onPress={() => {
                  if (activeTab === 'Past Trips') {
                    router.navigate({
                      pathname: '/(tabs)/MyTrips/TripDetails',
                      params: {
                        title: item.title,
                        insurance: item.insurance,
                        iternity: item.iternity,
                      },
                    });
                  } else {
                    router.navigate({
                      pathname: '/(tabs)/MyTrips/TripDetails',
                      params: {
                        title: item.title,
                        iternity: item.iternity,
                        insurance: !item.insurance,
                      },
                    });
                  }
                }}
                item={item}
              />
            )}
            keyExtractor={KeyExtractor}
          />
        ) : (
          <View style={{alignItems: 'center'}}>
            <Spacer height={150} />
            <Image
              source={appIcons.empty}
              style={{width: widthPixel(200), height: heightPixel(161)}}
            />
            <Spacer height={20} />
            <Text size={20}>{`No ${
              activeTab !== 'Past Trips' ? 'Upcoming' : 'Past'
            } Trip!`}</Text>
            <Spacer height={20} />
          </View>
        )}
      </View>

      {!trips && (
        <Button
          style={styles.button}
          title="Plan a Trip"
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/PlanATrip/PlanATripHome',
              params: {from: 'myTrips'},
            });
          }}
        />
      )}
    </Wrapper>
  );
};

export default Home;

const styles = StyleSheet.create({
  icon32: {
    width: widthPixel(35),
    height: widthPixel(35),
  },
  flexContainer: {
    flex: 1,
    paddingHorizontal: wp(3.5),
  },
  button: {},
});
