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
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel, wp} from '@/services/responsive';

// Sample images for carousel
const carouselImages = [
  appImages.adapter,
  appImages.adapter,
  appImages.adapter,
  appImages.adapter,
];
const ProductDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const [favourite, setFavourite] = useState(false);
  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <View style={styles.container}>
        <Header canGoBack title="Product Details" />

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
            Power Plug Adapter
          </Text>
          <Text size={16} color={colors.primary} font="semiBold">
            {'$30'}
          </Text>
        </View>

        <Spacer height={20} />

        <Text size={14} font="thin" color={colors.gray600}>
          {
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin porttitor lectus augue, nec pharetra purus tincidunt ac. Aliquam rhoncus nibh mauris, vitae mattis lorem finibus sollicitudin. Aliquam dapibus sagittis nisi eu aliquet. Aliquam nisl ante, convallis eget efficitur eu, sollicitudin et felis. '
          }
        </Text>
      </View>
      <Button
        isLoading={false}
        style={styles.button}
        title="Add to Cart"
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/PurchaseSomethingNew/Checkout',
          });
        }}
      />
    </Wrapper>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: hp(23),
    borderRadius: wp(3),
    overflow: 'hidden',
  },

  container: {
    flex: 1,
  },
  button: {},
});
