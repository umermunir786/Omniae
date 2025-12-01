import React from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';

const activityData1 = [
  {
    name: 'Skydiving',
    image: appIcons.activity_1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    name: 'Scuba Diving',
    image: appIcons.activity_2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    name: 'Paragliding',
    image: appIcons.activity_3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    name: 'Jet Skiing',
    image: appIcons.activity_4,
    onPress: () => console.log('Help Pressed'),
  },
  {
    name: 'Skydiving',
    image: appIcons.activity_1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    name: 'Scuba Diving',
    image: appIcons.activity_2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    name: 'Paragliding',
    image: appIcons.activity_3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    name: 'Jet Skiing',
    image: appIcons.activity_4,
    onPress: () => console.log('Help Pressed'),
  },
  {
    name: 'Skydiving',
    image: appIcons.activity_1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    name: 'Scuba Diving',
    image: appIcons.activity_2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    name: 'Paragliding',
    image: appIcons.activity_3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    name: 'Jet Skiing',
    image: appIcons.activity_4,
    onPress: () => console.log('Help Pressed'),
  },
];

const AllActivities = () => {
  const colors = useThemeColor();

  const renderActivityItem = ({item, index}) => (
    <Pressable
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/AddActivities/SubActivities',
          params: {activity: item.name},
        });
      }}
      style={{flex: 1, marginBottom: wp(5), alignItems: 'center'}}>
      <View
        style={{
          height: hp(10),
          width: hp(10),
          borderRadius: hp(5),
          backgroundColor: colors.card,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Image source={item.image} style={{width: hp(4), height: hp(4)}} />
      </View>
      <Spacer height={5} />
      <Text size={12} color={colors.text}>
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <Wrapper scrollable={false} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Activities'} />
      <Spacer height={20} />
      <FlatList
        data={activityData1}
        numColumns={4}
        renderItem={renderActivityItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{justifyContent: 'space-between'}}
      />
    </Wrapper>
  );
};

export default AllActivities;

const styles = StyleSheet.create({});
