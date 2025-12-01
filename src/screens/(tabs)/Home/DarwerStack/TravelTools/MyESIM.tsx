import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Header, Spacer, Wrapper} from '@/components';
import ESIMCard from '@/components/complex/ESIMCard';
import {appIcons, appImages} from '@/constants/assets';
import {KeyExtractor} from '@/services/helpingMethods';

const hotelData = [
  {
    title: 'United States',
    subTitle: 'Lorem ipsum dolor sit amet, consectet',
    price: '$547 night',
    icon: appIcons.flag1,
    onPress: () => console.log('Profile Pressed'),
    expiryDate: '11/08/2002',
    activationDate: '11/08/2001',
    status: 'Active',
    size: '1GB',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'World Explorer Light',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$547 night',

    onPress: () => console.log('Notifications Pressed'),
    expiryDate: '11/08/2002',
    activationDate: '11/08/2001',
    status: 'Active',
    size: '1GB',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'World Explorer Light',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',

    onPress: () => console.log('Settings Pressed'),
    expiryDate: '11/08/2002',
    activationDate: '11/08/2001',
    status: 'Non Active',
    size: '10GB',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'World Explorer Light',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',

    onPress: () => console.log('Help Pressed'),
    expiryDate: '11/08/2005',
    activationDate: '11/08/2001',
    status: 'Expired',
    size: '1GB',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
];
const MyESIM = () => {
  const {fromDrawer = 'false'} = useLocalSearchParams();
  const renderSIMItem = ({item, index}: {item: any; index: number}) => (
    <ESIMCard
      key={index}
      item={item}
      onPress={() => {
        {
          router.navigate({
            pathname:
              fromDrawer == 'true'
                ? '/(tabs)/Home/DarwerStack/TravelTools/SIMCardDetails'
                : '/(tabs)/Home/DarwerStack/TravelTools/ESIMDetails',
          });
        }
      }}
      index={index}
    />
  );
  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'My E-Sim'} />
      <Spacer height={20} />
      <FlatList
        data={hotelData}
        keyExtractor={KeyExtractor}
        renderItem={renderSIMItem}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <Spacer height={15} />}
      />
    </Wrapper>
  );
};

export default MyESIM;

const styles = StyleSheet.create({});
