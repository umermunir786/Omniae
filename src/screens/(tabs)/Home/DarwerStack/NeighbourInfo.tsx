import React, {useState} from 'react';
import {FlatList, Image, Linking, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {
  Button,
  CustomTopTabs,
  Header,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import CountryCard from '@/components/complex/CountryCode';
import CountryPickerField from '@/components/complex/CountryPickerField';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, hp, wp} from '@/services/responsive';

const tabs = [
  {label: 'Where to Stay', value: 'Where to Stay'},
  {label: 'Where NOT to Stay', value: 'Where NOT to Stay'},
];

const hotelData = [
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Settings Pressed'),
  },
];

const hostelData = [
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Deira area near the GPast Souk',
    subTitle: 'The design was selected as the winner of the 2009.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.stay,
    onPress: () => console.log('Settings Pressed'),
  },
];
const NeighbourInfo = () => {
  const colors = useThemeColor();
  const [activeTab, setActiveTab] = useState<string>('Where to Stay');
  const [country, setCountry] = useState<string>('');
  const getCurrentData = () => {
    if (activeTab === 'Where to Stay') return hotelData;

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
      <Header
        canGoBack
        title={'Neighborhood Info'}
        rightIcon={appIcons.mapPin}
        rightIconStyle={{height: wp(5), width: wp(5)}}
      />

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
      <View>
        <FlatList
          data={getCurrentData()}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{}}
        />
      </View>

      <Spacer height={20} />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <View>
          <Text size={14} font="semiBold">
            Location Map
          </Text>
          <View
            style={{flexDirection: 'row', alignItems: 'center', gap: wp(1)}}>
            <Image
              source={appIcons.pinLocation}
              style={{width: wp(4), height: wp(4)}}
            />
            <Text size={12} color={colors.gray500}>
              {'New York, United States'}
            </Text>
          </View>
        </View>
        <Button
          style={{
            width: wp(42),
            backgroundColor: colors.pink,
            borderRadius: wp(3),
          }}
          isLoading={false}
          titleStyle={{
            fontSize: fontPixel(12),
            fontFamily: 'Poppins-Regular',
            color: colors.black,
          }}
          title={'View on Google Map'}
          onPress={() => {
            {
              Linking.openURL('https://www.google.com/maps');
            }
          }}
          disabled={false}
        />
      </View>
      <Spacer height={20} />
      <Image
        resizeMode="cover"
        source={appImages.locationMap}
        style={styles.imageLocation}
      />
    </Wrapper>
  );
};

export default NeighbourInfo;

const styles = StyleSheet.create({
  imageLocation: {
    width: '100%',
    height: hp(25),
    borderRadius: wp(3),
  },
});
