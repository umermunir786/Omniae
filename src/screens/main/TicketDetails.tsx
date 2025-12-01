import React, {useEffect} from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons} from '@/constants/assets';
import {FLIGHT_DETAILS} from '@/constants/constants';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';

const TicketDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {setType} = useAuthStore();
  const {insurance, type, data} = useLocalSearchParams();
  const hasInsurance = insurance == 'true';

  const [bookingOption, setBookingOption] = React.useState(false);
  const renderItems = ({item}: any) => {
    return (
      <View style={{}}>
        <Text size={16} font="semiBold" color={colors.text}>
          {item.label}
        </Text>
        <Spacer height={5} />
        <Text color={colors.gray600}>{item.value}</Text>
        <Spacer height={20} />
      </View>
    );
  };
  useEffect(() => {}, [insurance]);

  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header
          canGoBack
          title="MEB - MSI"
          rightIcon={appIcons.download2}
          rightIconStyle={{height: heightPixel(24), width: heightPixel(24)}}
        />
        <View
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            padding: wp(4),
            backgroundColor: colors.card,
            marginHorizontal: wp(0.4),
            borderWidth: 1,
            borderColor: colors.border1,
          }}>
          <View style={styles.header}>
            <View style={styles.airlineInfo}>
              <Image source={appIcons.qatar} style={styles.airlineLogo} />

              <View>
                <Text size={16} font="semiBold" color={colors.text}>
                  {'Qatar Airways'}
                </Text>
                <Text size={16} color={colors.gray600}>
                  {'Economy'}
                </Text>
              </View>
            </View>

            <View style={styles.priceSection}>
              <Text size={16} font="semiBold" color={colors.primary}>
                {'$40.00'}
              </Text>
            </View>
          </View>
        </View>
        <Spacer height={15} />

        <FlatList
          data={FLIGHT_DETAILS}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
          contentContainerStyle={{marginTop: 10}}
          renderItem={renderItems}
        />
        <Spacer height={120} />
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
          Cancel Booking
        </Text>
        {hasInsurance && (
          <Button
            style={{
              backgroundColor: `${colors.theme}1A`,
              width: wp(93),
            }}
            title="See Insurance Benefits"
            titleStyle={{color: colors.theme}}
            onPress={() => {
              setType('flight');
              router.navigate({
                pathname: '/Home/CommonScreens/TravelInsaurance',
                params: {
                  title: 'Protect Your Flight',
                  description:
                    'Flight delays or cancellations? We’ve got you covered.',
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
    </>
  );
};

export default TicketDetails;

const styles = StyleSheet.create({
  airlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  airlineLogo: {
    width: widthPixel(56),
    height: heightPixel(45),
    borderRadius: widthPixel(16),
    marginRight: widthPixel(12),
    resizeMode: 'contain',
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  favoriteButton: {
    padding: widthPixel(4),
  },
  favoriteIcon: {
    width: widthPixel(24),
    height: widthPixel(24),
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
