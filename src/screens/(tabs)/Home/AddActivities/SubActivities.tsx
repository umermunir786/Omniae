import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Header, Spacer, Wrapper} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {wp} from '@/services/responsive';

const activityData = [
  {
    title: 'Skydive Dubai – Plam Drop',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.boating,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.mountain,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => console.log('Help Pressed'),
  },
];
const SubActivities = () => {
  const colors = useThemeColor();
  const {activity} = useLocalSearchParams();
  const renderItem = ({item, index}) => (
    <CustomCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/AddActivities/ActivitiesDetails',
          params: {data: item},
        });
      }}
      index={index}
    />
  );
  return (
    <Wrapper scrollable={false} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title={activity}
        rightIcon={appIcons.filter}
        onRightPress={() => {
          router.push('/(tabs)/Home/AddActivities/Filter');
        }}
        rightIconStyle={{height: wp(5), width: wp(5)}}
      />
      <Spacer height={10} />
      <FlatList
        data={activityData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
      />
    </Wrapper>
  );
};

export default SubActivities;

const styles = StyleSheet.create({});
