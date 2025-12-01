import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {CustomTopTabs, Header, Spacer, Wrapper} from '@/components';
import CountryCard from '@/components/complex/CountryCode';
import IternityCard from '@/components/complex/IternityCard';
import {appIcons, appImages} from '@/constants/assets';
import {wp} from '@/services/responsive';

const currentItineraries = [
  {
    title: 'Paris Adventure',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Dubai Trip',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Roman Holiday',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Barcelona Gateway',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity4,
    onPress: () => console.log('Settings Pressed'),
  },
];
const pastItineraries = [
  {
    title: 'Paris Adventure',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Dubai Trip',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Roman Holiday',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Barcelona Gateway',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.iternity4,
    onPress: () => console.log('Settings Pressed'),
  },
];

const tabs = [
  {label: 'Current Itineraries', value: 'Current Itineraries'},
  {label: 'Past Itineraries', value: 'Past Itineraries'},
];

const CurrentIternities = () => {
  const [activeTab, setActiveTab] = useState<string>('Current Itineraries');
  const renderItem = ({item, index}: {item: object; index: number}) => (
    <IternityCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/MyIternities/IternitiesDetails',
          params: {data: JSON.stringify(item)},
        });
      }}
      index={index}
    />
  );
  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'My Itineraries'} />

      <Spacer height={20} />

      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />
      <FlatList
        data={
          activeTab === 'Current Itineraries'
            ? currentItineraries
            : pastItineraries
        }
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{}}
      />
    </Wrapper>
  );
};

export default CurrentIternities;

const styles = StyleSheet.create({});
