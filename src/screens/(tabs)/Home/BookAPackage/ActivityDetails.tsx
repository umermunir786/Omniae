import React from 'react';
import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import {Header, ImageCarousel, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel, wp} from '@/services/responsive';

// Sample images for carousel
const carouselImages = [
  appImages.skydivng,
  appImages.hotelDetails,
  appImages.skydivng,
  appImages.package,
];
const ActivityDetails = () => {
  const colors = useThemeColor();
  const globalStylesTheme = getThemedGlobalStyles(colors);
  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Skydiving'} />
      <Spacer height={20} />
      <ImageCarousel
        images={carouselImages}
        style={styles.image}
        imageStyle={{borderRadius: 10}}
        autoSlide={true}
        autoSlideInterval={3000}
      />
      <Spacer height={20} />

      <View style={[{alignContent: 'center', flexDirection: 'row'}]}>
        <Text size={18} font="medium">
          {'Tandem Skydive'}
        </Text>
        <Text size={12} color={colors.gray600}>
          From{' '}
          <Text size={16} color={colors.primary} font="semiBold">
            {'$30'}
          </Text>
        </Text>
      </View>
      <Spacer height={10} />
      <View style={[{alignItems: 'center', flexDirection: 'row'}]}>
        <Image
          source={appIcons.pinLocation}
          style={[styles.icon, {tintColor: colors.primary}]}
        />
        <Text size={16} color={colors.gray600}>
          {'Palm Drop, Dubai'}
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
        Location
      </Text>
      <Spacer height={10} />
      <Image
        resizeMode="cover"
        source={appImages.locationMap}
        style={styles.imageLocation}
      />
      <Spacer height={20} />
    </Wrapper>
  );
};

export default ActivityDetails;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: hp(23),

    borderRadius: wp(3),
    overflow: 'hidden',
    resizeMode: 'contain',
  },
  icon: {
    width: widthPixel(20),
    height: widthPixel(20),
    marginRight: widthPixel(10),
  },
  imageLocation: {
    width: '100%',
    height: hp(25),
    borderRadius: wp(3),
    resizeMode: 'cover',
  },
});
