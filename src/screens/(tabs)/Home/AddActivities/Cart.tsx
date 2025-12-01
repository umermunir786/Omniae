import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';
import {useAuthStore} from '@/store';

const activityData = [
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => {
      // console.log('Profile Pressed')
    },
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.boating,
    onPress: () => {
      // console.log('Notifications Pressed')
    },
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.mountain,
    onPress: () => {
      // console.log('Settings Pressed')
    },
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => {
      // console.log('Help Pressed')
    },
  },
];
const Cart = () => {
  const {setType} = useAuthStore();
  const colors = useThemeColor();
  const renderItem = ({item, index}: {item: any; index: number}) => (
    <CustomCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/AddActivities/ActivitiesDetails',
          params: {data: item},
        });
        setType('activity');
      }}
      index={index}
    />
  );
  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title="Booking Information" />

        <View style={{alignItems: 'center'}}>
          <Spacer height={20} />
          <Image
            source={appIcons.emptyCart}
            style={{width: widthPixel(150), height: heightPixel(127)}}
          />
          <Spacer height={20} />
          <Text size={20}>{'Your Cart is empty!'}</Text>
          <Text size={16}>{'Add your favorite activities in it'}</Text>
          <Spacer height={20} />
        </View>
        <Text size={16} font="semiBold" color={colors.primary}>
          {'Explore Activities'}
        </Text>
        <FlatList
          scrollEnabled
          data={activityData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{flexGrow: 1}}
        />
        <Spacer height={30} />
      </Wrapper>
      <Button
        style={{position: 'absolute', bottom: 0}}
        title="See All Activities"
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/AddActivities/Activities',
          });
        }}
      />
    </>
  );
};

export default Cart;

const styles = StyleSheet.create({});
