import React, {useEffect, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';

const item: any = {
  title: 'Muradabad, India',
  subTitle: '3-BR earth shelter restaurant 1, 606 kilometers away.',

  icon: appImages.hotel2,
  onPress: () => {
    // console.log('Help Pressed')
  },
};
const BookingInformation = () => {
  const colors = useThemeColor();
  const {booked} = useLocalSearchParams();
  const {setType} = useAuthStore();
  const globalThemeStyles = getThemedGlobalStyles(colors);

  // console.log(booked);
  const [showModal, setShowModal] = useState(false);
  const [bookedModal, setBookedModal] = useState(booked);

  useEffect(() => {
    setTimeout(() => {
      setBookedModal(booked == 'true' ? true : false);
    }, 300);
  }, []);
  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title="Booking Information" />
      <Spacer height={10} />
      <CustomCard
        titleStyle={{justifyContent: 'center', gap: 10}}
        item={item}
        rightIcon={false}
        onPress={() => {
          // router.navigate({
          //   pathname: "/(tabs)/Home/BookAHotel/HotelDetails",
          //   params: { data: item },
          // });
        }}
      />

      <Spacer height={40} />
      <Text size={18} font="semiBold">
        Date
      </Text>
      <Spacer height={10} />
      <Text size={14} font="thin" color={colors.gray600}>
        06 Mar, Mon - 07 Mar, Tue
      </Text>
      <Spacer height={10} />
      <Text size={16}>
        Per days:
        <Text size={16} color={colors.primary} font="semiBold">
          {' '}
          $2000
        </Text>
      </Text>
      <Spacer height={40} />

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
          Price Details
        </Text>
        <View
          style={{
            marginTop: heightPixel(20),
          }}>
          {[
            {title: 'Base Fare', price: '$150'},
            {title: 'Discount', price: '$50'},
            {title: 'Taxes', price: '$60'},
            {title: 'Service Fee', price: '$100'},
            {title: 'Total', price: '$360'},
          ].map((item, index) => {
            return (
              <>
                <Pressable
                  onPress={() => {}}
                  key={index}
                  style={{
                    // marginHorizontal: 10,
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
                      globalThemeStyles.spacer,
                      {marginVertical: heightPixel(20)},
                    ]}
                  />
                )}
              </>
            );
          })}
        </View>
      </View>
      <Spacer height={20} />
      <Button
        title="Checkout"
        style={{}}
        onPress={() => {
          setShowModal(true);
        }}
      />
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        title="Insure Your Stay?"
        description={
          'Worried about last-minute changes or cancellations?\nProtect your hotel booking against unexpected plan changes, delays, or emergencies.\nStay flexible. Stay stress-free.'
        }
        primaryButton={{
          title: 'See Benefits',
          onPress: () => {
            setShowModal(false);
            setType('hotel');
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/TravelInsaurance',
              params: {
                title: 'Protect Your Stay',
                description:
                  'Protect your hotel booking against unexpected plan changes, delays, or emergencies.Stay flexible. Stay stress-free.',
              },
            });
          },
        }}
        secondaryButton={{
          title: 'Continue Without Insurance',
          onPress: () => {
            setShowModal(false);
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/PaymentMethod',
            });
            setType('hotel');
          },
        }}
        image={appIcons.secureShield}
      />

      <DetailModal
        priority
        visible={bookedModal}
        onClose={() => {
          // setBookedModal(false);
        }}
        title="Hotel Booked Successfully!"
        description={
          'Donec vestibulum, velit sit amet dapibus retrum, elit felis bibendum tellus, euismod elit felis'
        }
        primaryButton={{
          title: 'Go to My Trips',
          onPress: () => {
            router.dismissAll();
            router.navigate('/(tabs)/MyTrips/Home');
          },
        }}
        secondaryButton={{
          title: 'Continue Booking',
          onPress: () => {
            router.dismissAll();
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/BookATrip',
              params: {
                hotel: true,
                booked: false,
                activity: false,
              },
            });
            setTimeout(() => {
              setBookedModal(false);
            }, 100);
          },
        }}
        image={appIcons.flightBooked}
        imageStyle={{width: 150, height: 150}}
      />
    </Wrapper>
  );
};

export default BookingInformation;

const styles = StyleSheet.create({});
