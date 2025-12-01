import React, {useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  CustomTopTabs,
  CustomTopTabs2,
  Header,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import CountryCard from '@/components/complex/CountryCode';
import CustomCard from '@/components/complex/CustomCard';
import {appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';

const tabs = [
  {label: 'What no to do', value: 'What no to do'},
  {label: 'What not to bring', value: 'What not to bring'},
  {label: 'What not to say', value: 'What not to say'},
  {label: 'What not to wear', value: 'What not to wear'},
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

const AllDonts = () => {
  const colors = useThemeColor();
  const [activeTab, setActiveTab] = useState<string>('What no to do');

  const renderItem = ({item, index}: {item: object; index: number}) => (
    <View>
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
    <Wrapper
      containerStyle={{paddingBottom: 0}}
      scrollable={false}
      keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'All the Don’ts'} />

      <Spacer height={20} />

      <Text
        size={14}
        font="semiBold"
        style={{textDecorationLine: 'underline'}}
        color={colors.gold}>
        {'All the Don’ts'}
        <Text
          size={16}
          style={{textDecorationLine: 'none', textTransform: 'none'}}
          font="semiBold"
          color={colors.black1}>
          {'  in Dubai!'}
        </Text>
      </Text>
      <CustomTopTabs2
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />
      <Text size={16} font="semiBold" color={colors.text}>
        {activeTab}!
      </Text>
      <Spacer height={20} />
      <FlatList
        data={DontsData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: heightPixel(30)}}
      />
    </Wrapper>
  );
};

export default AllDonts;

const styles = StyleSheet.create({});
