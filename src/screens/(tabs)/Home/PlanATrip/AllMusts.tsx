import React, {useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {CustomTopTabs, Header, Spacer, Text, Wrapper} from '@/components';
import CountryCard from '@/components/complex/CountryCode';
import CustomCard from '@/components/complex/CustomCard';
import {appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';

const tabs = [
  {label: 'Must See', value: 'Must See'},
  {label: 'Must Visit', value: 'Must Visit'},
  {label: 'Must Eat', value: 'Must Eat'},
  {label: 'Must Wear', value: 'Must Wear'},
];

const hotelData = [
  {
    title: 'Dubai Frame',

    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai4,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai5,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai6,
    onPress: () => console.log('Help Pressed'),
  },
];

const propertyData = [
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai4,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Dubai Frame',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai5,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai6,
    onPress: () => console.log('Help Pressed'),
  },
];

const hostelData = [
  {
    title: 'Kebabs',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Kebabs',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Samosa’s',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'French Fries',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating4,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Kebabs',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating1,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Kebabs',
    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.eating2,
    onPress: () => console.log('Help Pressed'),
  },
];
const AllMusts = () => {
  const colors = useThemeColor();
  const [activeTab, setActiveTab] = useState<string>('Must See');
  const getCurrentData = () => {
    if (activeTab === 'Must See') return hotelData;
    if (activeTab === 'Must Visit') return propertyData;
    return hostelData;
  };

  const renderItem = ({item, index}: {item: object; index: number}) => (
    <CountryCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {}}
      index={index}
    />
  );
  return (
    <Wrapper
      containerStyle={{paddingBottom: 0}}
      scrollable={false}
      keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'All the Musts'} />
      <Spacer height={20} />
      <Text
        size={14}
        font="semiBold"
        style={{textDecorationLine: 'underline'}}
        color={colors.gold}>
        {'All the musts'}
        <Text
          size={16}
          style={{textDecorationLine: 'none', textTransform: 'none'}}
          font="semiBold"
          color={colors.black1}>
          {' in Dubai!'}
        </Text>
      </Text>

      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />
      <FlatList
        data={getCurrentData()}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: heightPixel(30)}}
      />
    </Wrapper>
  );
};

export default AllMusts;

const styles = StyleSheet.create({});
