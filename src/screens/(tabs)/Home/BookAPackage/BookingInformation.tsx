import React, {useEffect, useState} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import PackageCard from '@/components/complex/PackageCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';

// Sample data array with 5 packages
const packagesData = [
  {
    id: 1,
    title: 'Bali Bliss Getaway',
    duration: '3 Days/ 3 Nights',
    price: '$799',
    imageSource: appImages.package,
    features: [
      {icon: appIcons.planeOutline, label: 'Flight'},
      {icon: appIcons.villa, label: 'Beach Villa'},
    ],
  },
];

const BookingInformation = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  const {booked} = useLocalSearchParams();
  const {setType} = useAuthStore();
  console.log(booked);
  const [showModal, setShowModal] = useState(false);
  const [bookedModal, setBookedModal] = useState(booked);
  const globalStylesTheme = getThemedGlobalStyles(colors);
  useEffect(() => {
    setTimeout(() => {
      setBookedModal(booked == 'true' ? true : false);
    }, 100);
  }, []);
  const renderPackageCard = ({item}: any) => (
    <>
      <Spacer height={20} />
      <PackageCard
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAPackage/PackageDetails',
            params: {
              id: item.id,
              title: item.title,
              price: item.price,
              duration: item.duration,
            },
          });
        }}
        title={item.title}
        duration={item.duration}
        price={item.price}
        imageSource={item.imageSource}
        features={item.features}
      />
    </>
  );
  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title={'Booking Information'} />

        <FlatList
          data={packagesData}
          keyExtractor={item => item.id.toString()}
          renderItem={renderPackageCard}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <Spacer height={15} />}
        />
        <Spacer height={20} />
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
                        globalStylesTheme.spacer,
                        {marginVertical: heightPixel(20)},
                      ]}
                    />
                  )}
                </>
              );
            })}
          </View>
        </View>
        <Spacer height={90} />
      </Wrapper>
      <Button
        title="Checkout"
        style={{position: 'absolute', bottom: bottom + 20}}
        onPress={() => {
          setShowModal(true);
        }}
      />
      <DetailModal
        visible={showModal}
        onClose={() => {
          // setShowModal(false);
        }}
        title="Protect Your Trips?"
        description={
          'Enjoy peace of mind from take-off\nto check-out. Whether it’s your flight,\nhotel, or planned activities — we’ve\ngot you covered.'
        }
       priority 
        primaryButton={{
       
          title: 'See Benefits',
          onPress: () => {
            setShowModal(false);
            setType('package');
            router.navigate({
              pathname: '/(tabs)/Home/CommonScreens/TravelInsaurance',
              params: {
                title: 'Protect Your Trip',
                description:
                  'Flight delays or cancellations? We’ve got you covered.',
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
            setType('package');
          },
         
        }}
        image={appIcons.protection}
      />

      <DetailModal
        priority
        visible={bookedModal}
        onClose={() => {
          // setBookedModal(false);
        }}
        title={'Package Booked\nSuccessfully!'}
        description={
          'Donec vestibulum, velit sit amet\ndapibus retrum, elit felis bibendum\ntellus, euismod elit felis'
        }
        primaryButton={{
          title: 'Go to My Trips',
          onPress: () => {
            router.dismissAll();
            router.navigate('/(tabs)/MyTrips/Home');
          },
        }}
        secondaryButton={{
          title: 'Back to Home',
          onPress: () => {
            router.dismissAll();
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/Home',
              params: {
                hotel: true,
                booked: true,
                package: true,
              },
            });
            setTimeout(() => {
              setBookedModal(false);
            }, 100);
          },
        }}
        image={appIcons.packageSuccess}
        imageStyle={{width: 150, height: 120}}
      />
    </>
  );
};

export default BookingInformation;

const styles = StyleSheet.create({});
