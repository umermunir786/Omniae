import React from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {appImages} from '@/constants/assets';
import {KeyExtractor} from '@/services/helpingMethods';
import {wp} from '@/services/responsive';

const DESTINATIONS = [
  {
    image: appImages.destination1,
    title: 'Bali Bliss',
  },
  {
    image: appImages.destination2,
    title: 'Paris Escape',
  },
  {
    image: appImages.destination3,
    title: 'Dubai Dreams',
  },
];
const TRIP = [
  {
    image: appImages.trip1,
    title: 'Solo in Santorini',
  },
  {
    image: appImages.trip2,
    title: 'Family Fun in Tokyo',
  },
  {
    image: appImages.trip3,
    title: 'Zen Retreat – Ubud',
  },
];
const WEEKEND = [
  {
    image: appImages.weekendGateway1,
    title: 'Lake Como Break',
  },
  {
    image: appImages.weekendGateway2,
    title: 'Glamping in Arizona',
  },
  {
    image: appImages.weekendGateway3,
    title: 'Sri Lanka Coastal',
  },
];
const NotSureWhereToGo = () => {
  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={{}}
      scrollable={true}>
      <Header
        canGoBack
        title="Not Sure Where to Go Next?"
        titleStyle={{width: '100%'}}
      />
      <Spacer height={10} />
      <Text size={18} font={'semiBold'}>
        Recommended Destinations
      </Text>
      <Spacer height={20} />
      <FlatList
        data={DESTINATIONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={KeyExtractor}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={() => {
                router.navigate({
                  pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
                });
              }}
              style={{alignItems: 'flex-start'}}>
              <Image
                source={item.image}
                style={{
                  width: 170,
                  height: 160,
                  marginRight: wp(3),
                  borderRadius: wp(3),
                }}
              />
              <Spacer height={15} />
              <Text size={16}>{item.title}</Text>
            </Pressable>
          );
        }}
      />
      <Spacer height={10} />
      <Text size={18} font={'semiBold'}>
        Your Perfect Trip
      </Text>
      <Spacer height={20} />
      <FlatList
        data={TRIP}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={KeyExtractor}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={() => {
                router.navigate({
                  pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
                });
              }}
              style={{alignItems: 'flex-start'}}>
              <Image
                source={item.image}
                style={{
                  width: 170,
                  height: 160,
                  marginRight: wp(3),
                  borderRadius: wp(3),
                }}
              />
              <Spacer height={15} />
              <Text size={16}>{item.title}</Text>
            </Pressable>
          );
        }}
      />
      <Spacer height={10} />
      <Text size={18} font={'semiBold'}>
        Weekend Gateways
      </Text>
      <Spacer height={20} />
      <FlatList
        data={WEEKEND}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={KeyExtractor}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={() => {
                router.navigate({
                  pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
                });
              }}
              style={{alignItems: 'flex-start'}}>
              <Image
                source={item.image}
                style={{
                  width: 170,
                  height: 160,
                  marginRight: wp(3),
                  borderRadius: wp(3),
                }}
              />
              <Spacer height={15} />
              <Text size={16}>{item.title}</Text>
            </Pressable>
          );
        }}
      />
    </Wrapper>
  );
};

export default NotSureWhereToGo;

const styles = StyleSheet.create({});
