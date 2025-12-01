import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const TicketStatus = () => {
  const colors = useThemeColor();
  const {ticket = false} = useLocalSearchParams();
  const {theme} = useThemeStore();
  const globalThemeStyles = getThemedGlobalStyles(colors);

  const [showModal, setShowModal] = useState(false);
  const [bookedModal, setBookedModal] = useState(ticket);
  // console.log(ticket);
  const handleCheckOut = () => {
    // console.log('Check out pressed');
    setShowModal(true);
  };
  useEffect(() => {
    setBookedModal(ticket ? true : false);
  }, []);

  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title="Ticket Status" />

      <View style={[styles.container]}>
        {/* Flight Details Section */}
        <View
          style={[
            styles.detailsContainer,
            {
              backgroundColor:
                theme === 'dark' ? colors.background : colors.white,
            },
          ]}>
          {/* QR Code Section */}
          <Spacer height={10} />
          <View style={styles.qrSection}>
            <View style={[styles.qrContainer, {backgroundColor: colors.white}]}>
              <Image source={appImages.qrCode} style={styles.qrCodeImage} />
            </View>
            <Spacer height={10} />
            <Text size={12} color={colors.gray600}>
              Scan the QR Code at the gate before boarding pass
            </Text>
          </View>

          <View style={globalThemeStyles.spacer} />
          <Spacer height={10} />

          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.airlineInfo}>
              <Image source={appIcons.qatar} style={styles.airlineLogo} />
              <View>
                <Text size={16} font="semiBold" color={colors.text}>
                  Qatar Airways
                </Text>
                <Text size={16} color={colors.gray600}>
                  Economy
                </Text>
              </View>
            </View>
            <View style={styles.priceSection}>
              {/* <Pressable onPress={() => {}} style={styles.favoriteButton}>
                <Image
                  source={appIcons.heartShine}
                  style={[styles.favoriteIcon, { tintColor: colors.primary }]}
                />
              </Pressable> */}
              <Text size={16} font="semiBold" color={colors.primary}>
                $40.00
              </Text>
            </View>
          </View>

          <View style={globalThemeStyles.spacer} />
          <Spacer height={10} />
          {/* Flight Route Section */}
          <View style={styles.routeContainer}>
            {/* Departure */}
            <View style={styles.locationInfo}>
              <Text font="medium" color={colors.text}>
                Apex Square
              </Text>
              <Text
                size={16}
                font="semiBold"
                color={colors.primary}
                style={{marginVertical: heightPixel(5)}}>
                08:00 AM
              </Text>
              <Text size={14} font="medium" color={colors.gray600}>
                28 Dec 2023
              </Text>
            </View>

            {/* Flight Path */}
            <View style={styles.flightPath}>
              <View style={styles.routeLine}>
                <View
                  style={[styles.line, {backgroundColor: colors.primary}]}
                />
                <Image
                  source={appIcons.PlaneFill}
                  style={[styles.planeIcon, {tintColor: colors.primary}]}
                />
                <View
                  style={[styles.line, {backgroundColor: colors.primary}]}
                />
              </View>
              <Text
                size={12}
                color={colors.gray600}
                style={styles.durationText}>
                Duration 1 hr 20m
              </Text>
            </View>

            {/* Arrival */}
            <View style={[styles.locationInfo, styles.arrivalInfo]}>
              <Text size={14} font="medium" color={colors.text}>
                Proximo Station
              </Text>
              <Text
                size={16}
                font="semiBold"
                color={colors.primary}
                style={{marginVertical: heightPixel(5)}}>
                09:20 AM
              </Text>
              <Text size={14} font="medium" color={colors.gray600}>
                29 Dec 2023
              </Text>
            </View>
          </View>

          <View style={globalThemeStyles.spacer} />

          {/* Flight Details Section */}
          <View style={styles.flightDetails}>
            <Text color={colors.gray600}>
              <Text font="medium" color={colors.text}>
                Flight No:{' '}
              </Text>
              AN-09
            </Text>
            <Text size={14} color={colors.primary}>
              Non Stop
            </Text>
          </View>
          <View style={globalThemeStyles.spacer} />
          {/* Passenger Details */}
          <View style={styles.passengerSection}>
            <View style={[styles.detailRow, {marginBottom: heightPixel(2)}]}>
              <Text size={11} color={colors.text}>
                Reference
              </Text>
              <Text size={11} color={colors.text}>
                e-Ticket
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text size={12} font="semiBold" color={colors.text}>
                BF5457G
              </Text>
              <Text size={12} font="semiBold" color={colors.text}>
                05214532
              </Text>
            </View>

            <View style={[styles.detailRow, {marginBottom: heightPixel(2)}]}>
              <Text size={11} color={colors.text}>
                Terminal
              </Text>
              <Text size={11} color={colors.text}>
                Gate
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text size={12} font="semiBold" color={colors.text}>
                H1
              </Text>
              <Text size={12} font="semiBold" color={colors.text}>
                03
              </Text>
            </View>
          </View>
          <Button title="Checkout" onPress={handleCheckOut} width={wp(93)} />
        </View>
      </View>
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        title="Add Flight Insurance?"
        description={
          'Protect your flight against\nunexpected delays, cancellations, or lost luggage.\nIt only takes a minute and gives you peace of mind throughout your trip.'
        }
        primaryButton={{
          title: 'See Benefits',
          onPress: () => {
            setShowModal(false);
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/TravelInsurance',
            });
          },
        }}
        secondaryButton={{
          title: 'Continue Without Insurance',
          onPress: () => {
            setShowModal(false);
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/PaymentMethod',
            });
          },
        }}
        image={appIcons.flightCheck}
      />
      <DetailModal
        priority
        visible={bookedModal}
        onClose={() => {
          // setBookedModal(false);
        }}
        title="Flight Booked Successfully!"
        description={
          'Donec vestibulum, velit sit amet\ndapibus retrum, elit felis bibendum tellus, euismod elit felis '
        }
        primaryButton={{
          title: 'Go to My Trips',
          onPress: () => {
            router.dismissAll();
            router.navigate('/(tabs)/MyTrips/Home');
            // setTimeout(() => {
            //   setBookedModal(false);
            // }, 100);
          },
        }}
        secondaryButton={{
          title: 'Continue Booking',
          onPress: () => {
            router.dismissAll();
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/BookATripStatus',
              params: {
                booked: true,
                hotel: false,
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

export default TicketStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: heightPixel(20),
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: heightPixel(30),
  },
  qrContainer: {
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 1, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  detailsContainer: {
    borderRadius: 12,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    padding: widthPixel(16),
    paddingBottom: widthPixel(0),
  },
  airlineSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: heightPixel(12),
  },
  divider: {
    height: 1,
    marginVertical: heightPixel(12),
  },
  routeSection: {
    paddingVertical: heightPixel(12),
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: heightPixel(8),
  },
  flightDirection: {
    flex: 1,
    alignItems: 'center',
  },
  planeIcon: {
    width: widthPixel(20),
    height: widthPixel(20),
    resizeMode: 'contain',
  },
  dateTimeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: heightPixel(12),
  },
  timeColumn: {
    flex: 1,
    alignItems: 'center',
  },
  passengerSection: {
    paddingVertical: heightPixel(12),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: heightPixel(8),
  },
  buttonContainer: {
    paddingBottom: heightPixel(20),
  },
  qrCodeImage: {
    width: widthPixel(246),
    height: widthPixel(246),
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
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
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPixel(10),
  },
  locationInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  arrivalInfo: {
    alignItems: 'flex-start',
  },
  flightPath: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: widthPixel(16),
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: heightPixel(4),
  },
  dot: {
    width: widthPixel(6),
    height: widthPixel(6),
    borderRadius: widthPixel(3),
  },
  line: {
    borderWidth: 0.2,
    borderStyle: 'dashed',
    flex: 1,
  },
  durationText: {
    textAlign: 'center',
  },
  flightDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: heightPixel(8),
  },
});
