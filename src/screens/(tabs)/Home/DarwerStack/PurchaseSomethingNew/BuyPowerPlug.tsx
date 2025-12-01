import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';

const electronics = [
  {
    id: '1',
    title: 'Power Plug Adapter',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$30',
    icon: appImages.electronics,
    onPress: () => {},
  },
  {
    id: '2',
    title: 'Universal Power Adapter',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$45',
    icon: appImages.electronics,
    onPress: () => {},
  },
  {
    id: '3',
    title: 'Travel Power Plug',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$25',
    icon: appImages.electronics,
    onPress: () => {},
  },
  {
    id: '4',
    title: 'Multi-Port Adapter',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$55',
    icon: appImages.electronics,
    onPress: () => {},
  },
  {
    id: '5',
    title: 'Compact Power Plug',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$20',
    icon: appImages.electronics,
    onPress: () => {},
  },
];

const BuyPowerPlug = () => {
  const renderItem = ({item}: {item: any}) => {
    return (
      <CustomCard
        item={item}
        rightIcon={false}
        onPress={() => {
          router.navigate({
            pathname:
              '/(tabs)/Home/DarwerStack/PurchaseSomethingNew/ProductDetails',
            params: {id: item.id},
          });
        }}
      />
    );
  };

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Buy Power Plug Adapter'} />
      <Spacer height={20} />
      <Text size={18} style={{lineHeight: 28}} font="medium">
        {'Available Power Plugs'}
      </Text>
      <Spacer height={10} />

      <FlatList
        data={electronics}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </Wrapper>
  );
};

export default BuyPowerPlug;

const styles = StyleSheet.create({});
