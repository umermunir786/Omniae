import React, {useState} from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {CustomTopTabs, Header, Spacer, Text, Wrapper} from '@/components';
import CountryCard from '@/components/complex/CountryCode';
import CountryPickerField from '@/components/complex/CountryPickerField';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';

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
  const [country, setCountry] = useState<string>('');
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
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'All the Musts'} />
      <Spacer height={20} />
      <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} />

      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />
      {country ? (
        <FlatList
          data={getCurrentData()}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{flexGrow: 1}}
        />
      ) : (
        <View style={{alignItems: 'center'}}>
          <Spacer height={150} />
          <Image
            source={appIcons.empty}
            style={{width: widthPixel(200), height: heightPixel(161)}}
          />
          <Spacer height={20} />
          <Text size={20}>{'Select a Country!'}</Text>
          <Text size={16}>{'Choose a country to see results.'}</Text>
          <Spacer height={20} />
        </View>
      )}
    </Wrapper>
  );
};

export default AllMusts;

const styles = StyleSheet.create({});
