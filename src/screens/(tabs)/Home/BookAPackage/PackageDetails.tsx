import React, {useState} from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {
  Button,
  FlightCard,
  Header,
  ImageCarousel,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const FLIGHTS = [
  {
    id: '1',
    airline: 'Qatar Airways',
    flightClass: 'Economy',
    price: '$40.00',
    departureLocation: 'Apex Square',
    departureTime: '06:00 AM',
    departureDate: '25 Dec 2023',
    arrivalLocation: 'Pristine St.',
    arrivalTime: '06:20 AM',
    arrivalDate: '25 Dec 2023',
    duration: '1h 20m',
    flightNumber: 'AA-89',
    isNonStop: true,
  },
];

const hostelData = [
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night/ person',
    icon: appImages.boating,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Rafting – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night/ person',
    icon: appImages.boating,
    onPress: () => console.log('Notifications Pressed'),
  },
];
const stayData = [
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet',
    price: '$247 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Profile Pressed'),
  },
];

const PackageDetails = () => {
  const colors = useThemeColor();
  const {id, title, price, duration} = useLocalSearchParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const globalStylesTheme = getThemedGlobalStyles(colors);
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);
const {bottom}=useSafeAreaInsets()
  // Room data
  const roomsData = [
    {title: 'Superior room - 1 double or 2 twin beds'},
    {title: 'Superior room - City View - 1 double bed'},
    {title: 'Superior room - City View - 2 double bed'},
    {title: 'Superior room - 1 double or 2 twin beds'},
  ];

  // Get first flight from FLIGHTS array
  const flightData = FLIGHTS[0];

  // Sample images for carousel
  const carouselImages = [
    appImages.hotelDetails,
    appImages.package,
    appImages.skydivng,
    appImages.hotelDetails,
  ];

  const handlePressTicket = () => {
    router.navigate({
      pathname: '/(tabs)/Home/BookAPackage/FlightDetails',
    });
  };

  const handleRoomSelection = index => {
    setSelectedRoomIndex(index);
  };

  const renderItem = ({item, index}: any) => (
    <CustomCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/BookAPackage/ActivityDetails',
          params: {data: item},
        });
      }}
      index={index}
    />
  );

  const stayRenderItem = ({item, index}: any) => (
    <CustomCard
      key={index}
      item={item}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/BookAPackage/HotelDetails',
          params: {data: item},
        });
      }}
      index={index}
    />
  );

  return (
      <>
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={title || ''} />
      <Spacer height={20} />
      <ImageCarousel
        images={carouselImages}
        style={styles.image}
        imageStyle={{borderRadius: 10}}
        autoSlide={true}
        autoSlideInterval={3000}
      />
      <Spacer height={20} />
      <View style={globalStyles.rowBetween}>
        <Text size={18} font="medium">
          {title}
        </Text>
        <Text size={12} color={colors.gray600}>
          price{' '}
          <Text size={16} color={colors.primary} font="semiBold">
            {price}
          </Text>
        </Text>
      </View>
      <Spacer height={10} />
      <View style={globalStyles.rowCenter}>
        <Image
          source={appIcons.pinLocation}
          style={[styles.icon, {tintColor: colors.primary}]}
        />
        <Text size={16} color={colors.gray600}>
          {'Ubud + Denpasar, Bali'}
        </Text>
      </View>
      <Spacer height={10} />
      <View style={globalStyles.rowBetween}>
        <View style={globalStyles.rowCenter}>
          <Image
            source={appIcons.calendar}
            style={[styles.icon, {tintColor: colors.primary}]}
          />
          <Text size={16} color={colors.gray600}>
            {'10 June - 15 June'}
          </Text>
        </View>

        <Text size={14} font="regular" color={colors.gray600}>
          {duration}
        </Text>
      </View>
      <Spacer height={20} />
      <View style={globalStylesTheme.spacer} />
      <Spacer height={20} />
      <Text size={18} font="semiBold">
        About
      </Text>
      <Text size={14} font="thin" color={colors.gray600}>
        A beautiful 2 BHK which offers you luxury at every corner of this Farm.
        The garden is huge and beautifully maintained. The swimming pool is like
        the cherry on the cake. This 2 bedroom can easily accommodate up to 6
        guests. To ensure you have a comfortable stay, housekeeping and the
        services of a caretaker are provided here.
      </Text>
      <Spacer height={20} />

      <View style={globalStylesTheme.spacer} />
      <Spacer height={20} />
      <Text size={18} font="semiBold">
        {'Flight Details'}
      </Text>
      <Spacer height={20} />
      <FlightCard
        onPress={handlePressTicket}
        airline={flightData.airline}
        airlineLogo={appIcons.qatar}
        flightClass={flightData.flightClass}
        price={flightData.price}
        departureLocation={flightData.departureLocation}
        departureTime={flightData.departureTime}
        departureDate={flightData.departureDate}
        arrivalLocation={flightData.arrivalLocation}
        arrivalTime={flightData.arrivalTime}
        arrivalDate={flightData.arrivalDate}
        duration={flightData.duration}
        flightNumber={flightData.flightNumber}
        isNonStop={flightData.isNonStop}
        isFavorite={isFavorite}
        onFavoritePress={() => setIsFavorite(!isFavorite)}
      />
      <Spacer height={20} />
      <Text size={18} font="semiBold">
        {'Activity Details'}
      </Text>

      <FlatList
        data={hostelData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
      />

      <Spacer height={20} />

      <Text size={18} font="semiBold">
        {'Stay Details'}
      </Text>

      <FlatList
        data={stayData}
        renderItem={stayRenderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
      />

      <Spacer height={20} />

      <Text size={18} font="semiBold">
        Rooms Available
      </Text>
      <Spacer height={10} />
      {roomsData.map((item, index) => (
        <TouchableOpacity
          activeOpacity={0.7}
          key={index}
          onPress={() => handleRoomSelection(index)}
          style={[
            globalStyles.rowBetween,
            {alignItems: 'center', padding: 2, marginBottom: 10},
          ]}>
          <Text size={16} font="thin">
            {item?.title}
          </Text>
          <View style={[styles.circle, {backgroundColor: colors.white}]}>
            {selectedRoomIndex === index && (
              <View
                style={[
                  styles.innerCircle,
                  {
                    backgroundColor: colors.primary,
                    borderRadius: widthPixel(12),
                  },
                ]}
              />
            )}
          </View>
        </TouchableOpacity>
      ))}
      <Spacer height={20} />

      
     
    </Wrapper>
    <View style={{paddingBottom:bottom+heightPixel(20),backgroundColor:colors.background}}>
     <Button
        title="Book Now"
        style={{}}
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAPackage/BookingInformation',
            params: {
              booked: false,
              selectedRoom: roomsData[selectedRoomIndex].title,
            },
          });
        }}
      />
      </View>
  </>
  );
};

export default PackageDetails;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: hp(23),
    borderRadius: 10,
    overflow: 'hidden',
  },
  icon: {
    width: widthPixel(20),
    height: widthPixel(20),
    marginRight: widthPixel(10),
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: widthPixel(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(12),
  },
});
