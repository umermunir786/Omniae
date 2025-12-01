import React, {useState} from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {
  CustomTopTabs,
  CustomTopTabs2,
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
import {heightPixel, widthPixel} from '@/services/responsive';

const tabs = [
  {label: 'What to do', value: 'What to do'},
  {label: 'What to bring', value: 'What not to bring'},
  {label: 'What to say', value: 'What not to say'},
  {label: 'What to wear', value: 'What to wear'},
];

const DontsData = [
  {
    title: 'Dubai Frame',

    subTitle:
      'Phasellus id finibus ipsum, vitae facilisis magna. Aliquam nibh velit, vulputate.',
    location: '6391 Elgin St. Dubai',
    icon: appImages.dubai1,
    onPress: () => console.log('Profile Pressed'),
  },
];

const AllDos = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('What to do');

  const renderItem = ({item, index}: {item: object; index: number}) => (
    <View key={index}>
      <Text size={14} color={colors.text}>
        {
          'Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.'
        }
      </Text>
      <Spacer height={20} />
      <Text size={14} color={colors.text}>
        {
          'Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.'
        }
      </Text>
      <Spacer height={20} />
      <Text size={14} color={colors.text}>
        {
          '• lorem ipsum dolor dummy text of the  comsectetur\n• lorem ipsum dolor dummy text of the printing\n• lorem ipsum dolor dummy text of the printing conse'
        }
      </Text>
      <Spacer height={20} />
      <Text size={14} color={colors.text}>
        {
          'Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.'
        }
      </Text>
      <Spacer height={20} />
      <Text size={14} color={colors.text}>
        {
          'Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.'
        }
      </Text>
    </View>
  );
  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'All the Do’s'} />

      <Spacer height={20} />
      <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} />

      <CustomTopTabs2
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />

      {country ? (
        <>
          <Text size={16} font="semiBold" color={colors.text}>
            {activeTab}!
          </Text>
          <Spacer height={20} />
          <FlatList
            data={DontsData}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{flexGrow: 1}}
          />
        </>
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

export default AllDos;

const styles = StyleSheet.create({});
