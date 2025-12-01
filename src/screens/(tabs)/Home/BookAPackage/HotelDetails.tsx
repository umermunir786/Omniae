import React, {useState} from 'react';
import {FlatList, Image, ImageBackground, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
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
import {hp, widthPixel, wp} from '@/services/responsive';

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
  appImages.hotelDetails,
  appImages.hotelDetails,
];
const HotelDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const [favourite, setFavourite] = useState(false);
  const globalStylesTheme = getThemedGlobalStyles(colors);
  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header
          canGoBack
          title="Hotel Details"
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
          {/* <Text size={16} color={colors.primary} font="semiBold">
            $547 <Text size={12}>/ night</Text>
          </Text> */}
        </View>
        <Spacer height={10} />
        <View style={globalStyles.rowCenter}>
          <Image source={appIcons.mapPin} style={styles.icon} />
          <Text size={16} color={colors.gray600}>
            3-BR earth shelter restaurants 1606 KM away
          </Text>
        </View>
        <Spacer height={20} />

        <View style={globalStylesTheme.spacer} />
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

        <View style={globalStylesTheme.spacer} />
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
                backgroundColor: colors.card,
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
        <View style={globalStylesTheme.spacer} />
        <Spacer height={20} />
        <Text size={18} font="semiBold">
          Location
        </Text>
        <Spacer height={10} />
        <ImageBackground
          source={appImages.locationMap}
          style={styles.imageLocation}></ImageBackground>
        <Spacer height={30} />
      </Wrapper>
    </>
  );
};

export default HotelDetails;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: hp(23),
    borderRadius: wp(3),
    overflow: 'hidden',
  },
  imageLocation: {
    width: '100%',
    height: 230,
    borderRadius: 20,
    overflow: 'hidden',
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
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
