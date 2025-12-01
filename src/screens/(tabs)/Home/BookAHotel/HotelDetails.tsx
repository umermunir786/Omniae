import React, {useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Button,
  Header,
  ImageCarousel,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const data = [
  {id: '1', size: 'Fully Furnished'},
  {id: '2', size: '12000 sq.ft'},
  {id: '3', size: '10 Rooms'},
  {id: '4', size: 'Hotel Gym'},
  {id: '5', size: 'Car Parking'},
  {id: '6', size: 'Dining Area'},
];

// Sample images for carousel
const carouselImages = [
  appImages.hotelDetails,
  appImages.skydivng,
  appImages.package,
  appImages.hotelDetails,
];

const HotelDetails = () => {
  const colors = useThemeColor();
  const globalThemeStyles = getThemedGlobalStyles(colors);
  const {theme} = useThemeStore();
  const {bottom} = useSafeAreaInsets();
  const {type} = useLocalSearchParams();
  const [favourite, setFavourite] = useState(false);
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);

  const roomsData = [
    {title: 'Superior room - 1 double or 2 twin beds'},
    {title: 'Superior room - City View - 1 double bed'},
    {title: 'Superior room - City View - 2 double bed'},
    {title: 'Superior room - 1 double or 2 twin beds'},
  ];

  const handleRoomSelection = index => {
    setSelectedRoomIndex(index);
  };

  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header
          canGoBack
          title={
            type === 'property'
              ? 'Property Details'
              : type === 'hotel'
                ? 'Hotel Details'
                : 'Hostel Details'
          }
          rightIcon={favourite ? appIcons.heartShine : appIcons.heartFill}
          rightIconStyle={{height: hp(3), width: hp(3)}}
          onRightPress={() => {
            setFavourite(!favourite);
          }}
        />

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
            Murbad, India
          </Text>
          <Text size={16} color={colors.primary} font="semiBold">
            $547 <Text size={12}>/ night</Text>
          </Text>
        </View>
        <Spacer height={10} />
        <View style={globalStyles.rowCenter}>
          <Image source={appIcons.mapPin} style={styles.icon} />
          <Text size={16} color={colors.gray600}>
            3-BR earth shelter restaurants 1606 KM away
          </Text>
        </View>
        <Spacer height={20} />

        <View style={globalThemeStyles.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          About
        </Text>
        <Text size={14} font="thin" color={colors.gray600}>
          A beautiful 2 BHK which offers you luxury at every corner of this
          Farm. The garden is huge and beautifully maintained. The swimming pool
          is like the cherry on the cake. This 2 bedroom can easily accommodate
          up to 6 guests. To ensure you have a comfortable stay, housekeeping
          and the services of a caretaker are provided here.
        </Text>
        <Spacer height={20} />

        <View style={globalThemeStyles.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          Rooms Available
        </Text>
        <Spacer height={10} />
        {roomsData.map((item, index) => (
          <TouchableOpacity
            activeOpacity={0.75}
            key={index}
            onPress={() => handleRoomSelection(index)}
            style={[
              globalStyles.rowBetween,
              {alignItems: 'center', padding: 2, marginBottom: 10},
            ]}>
            <Text size={16} font="thin">
              {item?.title}
            </Text>
            <View style={styles.circle}>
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

        <View style={globalThemeStyles.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          Available
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" color={colors.gray600}>
          April 16, 2024 - April 24, 2024
        </Text>
        <Spacer height={20} />

        <View style={globalThemeStyles.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          Overview
        </Text>
        <Spacer height={20} />
        <FlatList
          data={data}
          numColumns={3}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View
              style={{
                flex: 1,
                backgroundColor:
                  theme === 'light' ? colors.white : colors.border1,
                margin: 8,
                marginLeft: 0,
                marginRight: 16,
                paddingVertical: 10,

                paddingHorizontal: 2,

                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text font="thin">{item.size}</Text>
            </View>
          )}
        />
        <Spacer height={10} />
        <View style={globalThemeStyles.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          Location
        </Text>
        <Spacer height={10} />
        <ImageBackground
          source={appImages.locationMap}
          style={styles.imageLocation}></ImageBackground>
        <Spacer height={90} />
      </Wrapper>
      <Button
        title={
          type === 'property'
            ? 'Book Property'
            : type === 'hotel'
              ? 'Book Hotel'
              : 'Book Hostel'
        }
        style={{position: 'absolute', bottom: bottom}}
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAHotel/BookingInformation',
            params: {
              booked: false,
              selectedRoom: roomsData[selectedRoomIndex].title,
            },
          });
        }}
      />
    </>
  );
};

export default HotelDetails;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: hp(22),
    borderRadius: 10,
    overflow: 'hidden',
    resizeMode: 'contain',
  },
  imageLocation: {
    width: '100%',
    height: hp(25),
    borderRadius: 20,
    overflow: 'hidden',
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: widthPixel(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(12),
  },
  icon: {
    width: widthPixel(20),
    height: widthPixel(20),
    marginRight: widthPixel(10),
  },
});
