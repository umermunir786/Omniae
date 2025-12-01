import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {useAuthStore} from '@/store';
import { heightPixel } from '@/services/responsive';

const BENEFITS_DATA = [
  {
    title: 'Flight Cancellations & Delays',
    description:
      'Get up to $500 reimbursement if your flight is delayed or canceled due to weather, airline issues, or emergencies.',
    icon: appIcons.planeRedWings,
  },
  {
    title: 'Lost or Delayed Luggage',
    description:
      'Receive compensation if your luggage is delayed, damaged, or lost during transit.',
    icon: appIcons.laugage,
  },
  {
    title: 'Medical Emergencies During Travel',
    description:
      'Access emergency assistance and reimbursement if you fall sick or injured during your flight journey.',
    icon: appIcons.crossCircle,
  },
];

const Hotel_INSAURANCE = [
  {
    title: 'No-Show Protection',
    description:
      'If you can’t check in due to flight issues or delays, we’ve got you covered.',
    icon: appIcons.redClock,
  },
  {
    title: 'Early Check-out or Shortened Stay',
    description:
      'Get reimbursed for unused nights if you leave early due to unexpected reasons.',
    icon: appIcons.clockHouse,
  },
  {
    title: 'Last-Minute Cancellations',
    description:
      'Can’t make it? Get up to 80% refunded if you cancel due to illness, emergencies, or flight delays.',
    icon: appIcons.crossCircle,
  },
  {
    title: 'Hotel Issues',
    description:
      'Room not as described? Power outage? Water damage? We’ll help relocate or compensate you.',
    icon: appIcons.hotel,
  },
];

const PACKAGE_INSAURANCE = [
  {
    title: 'Flight Cancellations & Delays',
    description:
      'Get up to $500 reimbursement if your flight is delayed or canceled due to weather, airline issues, or emergencies.',
    icon: appIcons.planeRedWings,
  },
  {
    title: 'Lost or Delayed Luggage',
    description:
      'Receive compensation if your luggage is delayed, damaged, or lost during transit.',
    icon: appIcons.laugage,
  },
  {
    title: 'Medical Emergencies During Travel',
    description:
      'Access emergency assistance and reimbursement if you fall sick or injured during your flight journey.',
    icon: appIcons.crossCircle,
  },
  {
    title: 'Hotel Booking Issues',
    description:
      'Coverage for last-minute hotel cancellations, no-shows, or if the stay is not as described.',
    icon: appIcons.hotel,
  },
  {
    title: 'Missed or Cancelled Activities',
    description:
      'Refunds for pre-booked activities that are missed or canceled due to weather or emergencies.',
    icon: appIcons.racket,
  },
];

const ACTIVITY_INSAURANCE = [
  {
    title: 'Weather-Related Cancellations',
    description:
      'Get up to $500 reimbursement if your flight is delayed or canceled due to weather, airline issues, or emergencies.',
    icon: appIcons.rainyCloud,
  },
  {
    title: 'Activity Provider Cancellations',
    description:
      'Refund for outdoor activities canceled due to heavy rain, storms, or unsafe conditions.',
    icon: appIcons.crossCircle,
  },
  {
    title: 'Health-Related No-Shows',
    description:
      'Can’t make it due to sudden illness or injury? You’re covered.',
    icon: appIcons.heartHealth,
  },
  {
    title: 'Late Arrivals or Missed Events',
    description:
      'Compensation if unavoidable delays (e.g., flight delays or medical emergencies) make you miss a scheduled activity.',
    icon: appIcons.late,
  },
];

const TravelInsurance = () => {
  const colors = useThemeColor();
  const {type} = useAuthStore();
  const {bottom} = useSafeAreaInsets();
  const {title, description} = useLocalSearchParams();
  console.log('=======>', title);
  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title="Travel Insurance" />
        <Spacer height={25} />
        <Text size={24} font="medium" color={colors.primary}>
          {title}
        </Text>
        <Spacer height={15} />
        <Text color={colors.text} size={16}>
          {description}
        </Text>
        <Spacer height={25} />
        <Text font="semiBold" size={24}>
          {`What’s Includeds?`}
        </Text>
        <Spacer height={25} />
        <FlatList
          data={
            type === 'hotel'
              ? Hotel_INSAURANCE
              : type === 'package'
                ? PACKAGE_INSAURANCE
                : type === 'activity'
                  ? ACTIVITY_INSAURANCE
                  : BENEFITS_DATA
          }
          keyExtractor={KeyExtractor}
          renderItem={({item}) => (
            <View
              style={{
                marginBottom: 20,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View style={{marginTop: 6, gap: 16}}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <Image
                    source={item?.icon}
                    style={{width: 24, height: 24, marginRight: 10}}
                  />
                  <Text font="medium" size={18}>
                    {item.title}
                  </Text>
                </View>
                <Text size={16} color={colors.gray600}>
                  {item.description}
                </Text>
              </View>
            </View>
          )}
        />
        <Spacer height={150} />
      </Wrapper>
      <View  style={{paddingBottom:bottom+heightPixel(20), backgroundColor: colors.background}}>
        <Button
          variant="secondary"
          title="Add Insurance for $20"
         
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/PaymentMethod',
              params: {},
            });
          }}
        />
        <Spacer height={20} />
        <Button
          title="Checkout"
          style={{}}
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/PaymentMethod',
              params: {},
            });
          }}
        />
      </View>
    </>
  );
};

export default TravelInsurance;

const styles = StyleSheet.create({});
