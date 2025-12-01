import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import CustomCard from '@/components/complex/CustomCard';
import MyTripCard from '@/components/complex/MyTripCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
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
  const {setType} = useAuthStore();
  const {bottom} = useSafeAreaInsets();
  const themedGlobalStyles = getThemedGlobalStyles(colors);
  const {data, type} = useLocalSearchParams<{data: string; type: string}>();
  const parsedData = data ? JSON.parse(data) : null;
  const [bookingOption, setBookingOption] = useState(false);

  return (
    <>
      <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header
          canGoBack
          title={'Booking Informations'}
          rightIcon={appIcons.download2}
          rightIconStyle={{height: heightPixel(24), width: widthPixel(24)}}
        />
        <Spacer height={20} />
        <MyTripCard onPress={() => {}} item={parsedData} />

        <Spacer height={40} />
        <Text size={18} font="semiBold">
          Date
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" color={colors.gray600}>
          {parsedData?.date}
        </Text>
        <Spacer height={10} />
        {parsedData?.type == 'activity' ? (
          <Text size={16} font="semiBold" color={colors.primary}>
            Price:
            <Text size={16}> {parsedData?.price}</Text>
          </Text>
        ) : (
          <Text size={16}>
            Per{parsedData?.night}:{' '}
            <Text size={16} font="semiBold" color={colors.primary}>
              {parsedData?.price}
            </Text>
          </Text>
        )}
        <Spacer height={40} />

        <View
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            padding: wp(4),
            backgroundColor: colors.card,
            marginHorizontal: wp(0.4),
            borderWidth: 1,
            borderColor: colors.grayLight,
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
                        item.title === 'Total' ? colors.primary : colors.black
                      }
                      style={{marginTop: heightPixel(5)}}>
                      {item.price}
                    </Text>
                  </Pressable>
                  {index !== 4 && (
                    <View
                      style={[
                        themedGlobalStyles.spacer,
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
        {parsedData?.insaurance == false && (
          <Text
            color={colors.red}
            size={16}
            font="semiBold"
            style={{marginTop: heightPixel(5), textAlign: 'center'}}>
            {type === 'activity'
              ? '⚠️ This Activity is not yet insured'
              : '⚠️ This Stay is not yet insured'}
          </Text>
        )}
        <Spacer height={200} />

        <DetailModal
          visible={bookingOption}
          onClose={() => {
            setBookingOption(false);
          }}
          title="Need help with booking?"
          description={
            'Donec vestibulum, velit sit amet dapibus retrum, elit felis bibendum tellus, euismod elit felis '
          }
          primaryButton={{
            title: 'Ask AI',
            onPress: () => {
              router.navigate({
                pathname: '/main/ChatBot',
              });
              setTimeout(() => {
                setBookingOption(false);
              }, 100);
            },
          }}
          secondaryButton={{
            title: 'Go to FAQ’s',
            onPress: () => {
              router.navigate({
                pathname: '/main/FAQ',
              });
              setTimeout(() => {
                setBookingOption(false);
              }, 100);
            },
          }}
        />
      </Wrapper>
      <View
        style={{
          position: 'absolute',
          bottom: bottom,
          right: 0,
          left: 0,
          alignItems: 'center',
          backgroundColor: colors.background,
          gap: wp(3),
          paddingVertical: wp(2),
        }}>
        <Text
          onPress={() => {
            router.navigate({pathname: '/main/CancelBooking'});
          }}
          color={colors.gray}
          size={16}
          font="semiBold"
          style={{lineHeight: 24}}>
          Cancel Bookings
        </Text>
        {parsedData?.insaurance == false && (
          <Button
            style={{
              backgroundColor: `${colors.theme}1A`,
              width: wp(93),
            }}
            title="See Insurance Benefits"
            titleStyle={{color: colors.theme}}
            onPress={() => {
              type === 'activity' ? setType('activity') : setType('hotel');
              type === 'activity'
                ? router.navigate({
                    pathname: '/(tabs)/Home/CommonScreens/TravelInsaurance',
                    params: {
                      title: 'Protect Your Experience',
                      description:
                        'Flight delays or cancellations? We’ve got you covered.',
                    },
                  })
                : router.navigate({
                    pathname: '/Home/CommonScreens/TravelInsaurance',
                    params: {
                      title: 'Protect Your Stay',
                      description:
                        'Protect your hotel booking against unexpected plan changes, delays, or emergencies.Stay flexible. Stay stress-free.',
                    },
                  });
            }}
          />
        )}
        <Button
          title="Booking Options"
          style={{width: wp(93)}}
          onPress={() => {
            setBookingOption(true);
          }}
        />
      </View>
    </>
  );
};

export default BookingInformation;
