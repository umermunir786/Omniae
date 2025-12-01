import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useDigitalSimStore} from '@/store';

const SIMDetails = () => {
  const colors = useThemeColor();
  const {path,type} = useLocalSearchParams();
  const {originPath} = useDigitalSimStore();
  console.log('sim details path', path,type);
  const {bottom} = useSafeAreaInsets();
  // Array with 10 objects
  const countriesData = [
    {id: 1, name: 'United States', flag: appIcons.flag1},
    {id: 2, name: 'Turkey', flag: appIcons.flag2},
    {id: 3, name: 'Japan', flag: appIcons.flag3},
    {id: 4, name: 'India', flag: appIcons.flag4},
    {id: 5, name: 'United Kingdom', flag: appIcons.flag5},
    {id: 6, name: 'Germany', flag: appIcons.flag6},
    {id: 7, name: 'United Arab Emirates', flag: appIcons.flag7},
    {id: 8, name: 'Pakistan', flag: appIcons.pakistanFlag},
  ];

  const renderCountryItem = ({item}: {item: any}) => (
    <View style={styles.countryContainer}>
      <Image source={item.flag} style={styles.icon} />
      <Text size={14} color={colors.gray600}>
        {item.name}
      </Text>
    </View>
  );

  return (
    <>
      <Wrapper
        keyboardProps={{stickyHeaderIndices: [0]}}
        containerStyle={{}}
        scrollable={true}>
        <Header canGoBack title="SIM card Details" />
        <Spacer height={20} />

        <Text size={16} font={'semiBold'}>
          {'Countries'}
        </Text>
        <Spacer height={10} />

        <FlatList
          data={countriesData}
          renderItem={renderCountryItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />

        <Spacer height={10} />
        <Text size={16} font={'semiBold'}>
          {'Speed'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {'4G / LTE'}
        </Text>

        <Spacer height={20} />
        <Text size={16} font={'semiBold'}>
          {'Activation'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {'Immediate after purchase OR can be activated manually when needed'}
        </Text>

        <Spacer height={20} />
        <Text size={16} font={'semiBold'}>
          {'ID Required'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {'No'}
        </Text>

        <Spacer height={20} />
        <Text size={16} font={'semiBold'}>
          {'Phone Number'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {'Not applicable'}
        </Text>

        <Spacer height={20} />
        <Text size={16} font={'semiBold'}>
          {'Analog Calls'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {'Not available'}
        </Text>

        <Spacer height={20} />
        <Text size={16} font={'semiBold'}>
          {'Description'}
        </Text>
        <Spacer height={10} />
        <Text size={14} color={colors.gray600}>
          {
            'The United States, with its sprawling landscapes, bustling cities, and iconic landmarks, is one of the most popular travel destinations in the world. From the bright lights of New York City to the natural wonders of the Grand Canyon, and the tech-savvy streets of Silicon Valley, staying connected is crucial for navigating this vast country. As eSIM technology becomes increasingly widespread, staying connected in the United States has never been easier. eSIMs are revolutionizing the global telecom industry, and the U.S. is at the forefront of this innovation. With eSIM adoption on the rise, travelers can enjoy unmatched convenience and flexibility throughout their journey across the United States.'
          }
        </Text>
      </Wrapper>
      {type == 'purchased' ? null : <View
        style={{
          backgroundColor: colors.background,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: bottom,
          justifyContent: 'space-between',
          marginHorizontal: wp(3.5),
          marginVertical: wp(4),
        }}>
        <Button
          style={{}}
          isLoading={false}
          title="Proceed to Book"
          variant="secondary"
          width={wp(45)}
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/PaymentMethod',
              params: {},
            });
          }}
          disabled={false}
          titleStyle={{color: colors.white}}
          // fullWidth
        />
        <Button
          isLoading={false}
          title="Add to Cart"
          width={wp(45)}
          onPress={() => {
            originPath == 'PlanATripHome'
              ? null
              : router.navigate({
                  pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Cart',
                });
          }}
          titleStyle={{color: colors.white}}

          // fullWidth
        />
      </View>}
    </>
  );
};

export default SIMDetails;

const styles = StyleSheet.create({
  icon: {
    width: widthPixel(22),
    height: widthPixel(22),
  },
  countryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    flex: 1,
    marginVertical: wp(1.5),
  },
  row: {
    justifyContent: 'space-between',
  },
});
