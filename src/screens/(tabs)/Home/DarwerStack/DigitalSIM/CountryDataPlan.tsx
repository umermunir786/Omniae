import React, {useEffect, useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Button,
  CustomTopTabs,
  Header,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';

const GLOBAL = [
  {
    id: 1,
    title: '1 GB',
    subTitle: 'Price $4.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 2,
    title: '10 GB',
    subTitle: 'Price $12.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 3,
    title: '20 GB',
    subTitle: 'Price $24.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 4,
    title: '40 GB',
    subTitle: 'Price $40.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
];
const UNLIMITED = [
  {
    id: 1,
    title: 'Unlimited',
    subTitle: 'Price $4.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 2,
    title: 'Unlimited',
    subTitle: 'Price $12.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 3,
    title: 'Unlimited',
    subTitle: 'Price $24.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
  {
    id: 4,
    title: 'Unlimited',
    subTitle: 'Price $40.99',
    validity: '90 Days',
    isFavorite: false,
    onPress: () => {},
  },
];

const tabs = [
  {label: 'Standard', value: 'Standard'},
  {label: 'Unlimited', value: 'Unlimited'},
];
const CountryDataPlan = () => {
  const colors = useThemeColor();
  const params = useLocalSearchParams();
  console.log('----', params?.path);
  const {country = '', flag = appIcons.flag1} = useLocalSearchParams();
  const {bottom} = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>('Standard');
  const [shops, setShops] = useState(
    (activeTab === 'Standard' ? GLOBAL : UNLIMITED).map(item => ({
      ...item,
      isFavorite: false,
    })),
  );

  useEffect(() => {
    const source = activeTab === 'Standard' ? GLOBAL : UNLIMITED;
    setShops(source.map(item => ({...item, isFavorite: false})));
  }, [activeTab]);

  // Handle tab change and clear search
  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };
  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={{flex: 1}}
      scrollable={true}>
      <Header
        canGoBack
        titleComponent={
          <View style={styles.titleContainer}>
            <Image source={flag} style={styles.titleIcon} />
            <Text
              size={18}
              font="medium"
              style={[styles.title]}
              numberOfLines={1}>
              {country}
            </Text>
          </View>
        }
        // rightIcon={appIcons.informationDark}
         rightIcon={appIcons.trolley}
               rightIconStyle={{
                 height: hp(3),
                 width: hp(3),
               }}
        onRightPress={() =>
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/SIMDetails',
            params: {path: params?.path},
          })
        }
      />
      <Spacer height={20} />
      <Text color={colors.gray600} font="thin" size={16}>
        {
          'Get an eSIM card for United States and enjoy reliable and affordable internet access on your trip.'
        }
      </Text>
      <Spacer height={20} />
      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      <Spacer height={20} />
      <Text font="semiBold" size={18}>
        {'Choose your data plan'}
      </Text>

      <FlatList
        data={shops}
        keyExtractor={KeyExtractor}
        contentContainerStyle={{}}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={() => {
                router.navigate(
                  '/(tabs)/Home/DarwerStack/DigitalSIM/SIMDetails',
                );
              }}
              style={[
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: heightPixel(85),
                  marginTop: heightPixel(15),
                  justifyContent: 'center',
                  gap: wp(1.5),
                },
              ]}>
              <View style={[globalStyles.rowBetween]}>
                <Text size={16} font="medium">
                  {item.title}
                </Text>

                {/* Invisible overlay to toggle favorite without altering the existing Image line */}
                <Pressable
                  onPress={() =>
                    setShops(prev =>
                      prev.map(s =>
                        s.id === item.id
                          ? {...s, isFavorite: !s.isFavorite}
                          : s,
                      ),
                    )
                  }
                  style={{
                    width: widthPixel(25),
                  }}>
                  <Image
                    source={
                      item.isFavorite ? appIcons.heartFill : appIcons.heartShine
                    }
                    style={{height: heightPixel(25), width: widthPixel(25)}}
                  />
                </Pressable>
              </View>
              <View style={[globalStyles.rowBetween]}>
                <Text size={14} color={colors.gray600}>
                  {'Validity:   '}
                  <Text size={14}>{item.validity}</Text>
                </Text>
                <Text size={16} font="medium" color={colors.primary}>
                  {item.subTitle}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </Wrapper>
  );
};

export default CountryDataPlan;

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: wp(2),
  },
  title: {
    textAlign: 'center',
  },
  titleIcon: {
    height: heightPixel(28),
    width: heightPixel(28),
    resizeMode: 'contain',
  },
});
