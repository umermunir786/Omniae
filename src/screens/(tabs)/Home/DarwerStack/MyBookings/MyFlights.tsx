import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router, useNavigation} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {DrawerActions} from '@react-navigation/native';
import {CustomTopTabs, Header, Spacer, TextInput, Wrapper} from '@/components';
import MyTripCard from '@/components/complex/MyTripCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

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
    rightIconImage: appIcons.tick,
    type: 'ticket',
  },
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
    rightIconImage: appIcons.tick,
    type: 'ticket',
    insaurance: false,
  },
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
    rightIconImage: appIcons.tick,
    type: 'ticket',
    insaurance: true,
  },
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
    rightIconImage: appIcons.tick,
    type: 'ticket',
    insaurance: true,
  },
];
const tabs = [
  {label: 'Upcoming Flights', value: 'Upcoming Flights'},
  {label: 'Past Flights', value: 'Past Flights'},
];
const MyFlights = () => {
  const colors = useThemeColor();
  const navigation = useNavigation();
  const {top} = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>('Upcoming Flights');
  const [search, setSearch] = useState<string>('');
  return (
    <Wrapper containerStyle={{paddingHorizontal: 0}}>
      <Header
        title="My Flights"
        showShadow
        containerStyle={{
          paddingHorizontal: wp(3.5),
          backgroundColor: colors.background,
          height: heightPixel(120 - top),
        }}
        canGoBack
        rightIcon={appIcons.NotificationIcon}
        onRightPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/CommonScreens/Notification',
          });
        }}
        rightIconStyle={styles.icon32}
        leftComponent={
          <Pressable
            hitSlop={10}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
            <Image
              source={appIcons.DrawerIcon}
              style={[styles.icon32, {tintColor: colors.text}]}
            />
          </Pressable>
        }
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
        <FlatList
          data={MY_TRIPS}
          scrollEnabled={false}
          renderItem={({item, index}: {item: any; index: number}) => (
            <MyTripCard
              onPress={() => {
                router.push({
                  pathname: '/main/TicketDetails',
                  params: {
                    insurance: item?.insurance ? true : false,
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
      </View>
    </Wrapper>
  );
};

export default MyFlights;

const styles = StyleSheet.create({
  icon32: {
    width: widthPixel(35),
    height: widthPixel(35),
  },
  flexContainer: {
    flex: 1,
    paddingHorizontal: wp(3.5),
  },
});
