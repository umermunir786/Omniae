import React, {useState} from 'react';
import {
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {AntDesign} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {appIcons, appImages} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';

interface PackingItem {
  id: string;
  category: string;
  items: string[];
}

const customPackItems = [{id: '2', title: 'Shops', icon: appIcons.shop}];

const SHOP_DATA = [
  {
    id: '1',
    title: 'Bean and leaf',
    subtitle: 'Coffee Shop',
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Closed till 09:00 AM',
    type: appIcons.coffee,
    rating: '4.5',
    icon: appIcons.cup,
    distance: '140M',
    isOpen: false,
    isFavorite: false,
  },
  {
    id: '2',
    title: "Beyon'd Barber",
    subtitle: 'Barber Shop',
    type: appIcons.razor,
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Open 24 hours',
    rating: '4.5',
    icon: appIcons.barber,
    distance: '100M',
    isOpen: true,
    isFavorite: false,
  },
  {
    id: '3',
    title: 'Bean and leaf',
    subtitle: 'Coffee Shop',
    type: appIcons.coffee,
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Closed till 09:00 AM',
    rating: '4.5',
    icon: appIcons.cup,
    distance: '140M',
    isOpen: false,
    isFavorite: false,
  },
  {
    id: '4',
    title: "Beyon'd Barber",
    subtitle: 'Barber Shop',
    type: appIcons.razor,
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Open 24 hours',
    rating: '4.5',
    icon: appIcons.barber,
    distance: '140M',
    isOpen: true,
    isFavorite: false,
  },
];

const ShoppingDetails = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [value, setValue] = useState('');
  const {title} = useLocalSearchParams();

  // Local state to manage favorites per item
  const [shops, setShops] = useState(SHOP_DATA);

  const renderShopItem = ({item}: {item: any}) => {
    // Find the current shop from state to get the latest isFavorite value
    const currentShop = shops.find(s => s.id === item.id);

    return (
      <Pressable
        onPress={() => {}}
        style={[
          styles.container,
          {
            backgroundColor: colors.card,
            padding: wp(4),
            borderRadius: wp(3),
            gap: wp(3),
          },
        ]}>
        <View style={[globalStyles.rowBetween, {alignItems: 'flex-start'}]}>
          <View style={[{flex: 1, gap: wp(1)}]}>
            <Text size={16} font="medium">
              {item.title}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: wp(1.5),
              }}>
              <Image
                source={item.type}
                style={{height: heightPixel(16), width: heightPixel(16)}}
              />
              <Text size={12} font="thin" color={'#92979D'}>
                {item.subtitle}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() =>
              setShops(prev =>
                prev.map(s =>
                  s.id === item.id ? {...s, isFavorite: !s.isFavorite} : s,
                ),
              )
            }
            style={{alignItems: 'center', gap: heightPixel(5)}}>
            <Image
              source={
                !currentShop?.isFavorite
                  ? appIcons.heartShine
                  : appIcons.heartFill
              }
              style={{height: heightPixel(35), width: heightPixel(38)}}
            />
          </Pressable>
        </View>
        <View style={[globalStyles.rowBetween, {alignItems: 'center'}]}>
          <View style={{}}>
            <Text
              size={11}
              font="thin"
              color={item.isOpen ? colors.green : colors.redDark}>
              {item.hours}
            </Text>
            <Spacer height={10} />
            <View style={[globalStyles.rowBetween, {gap: wp(2)}]}>
              <View style={{gap: wp(1), alignItems: 'center'}}>
                <Image
                  source={appIcons.pin}
                  style={{
                    height: heightPixel(16.5),
                    width: heightPixel(12.2),
                    tintColor: colors.text,
                  }}
                />
                <Text
                  size={12}
                  font="medium"
                  style={{lineHeight: heightPixel(16)}}>
                  {item.distance}
                </Text>
              </View>
              <Text
                size={11}
                font="thin"
                color={colors.text}
                style={{lineHeight: heightPixel(16), alignSelf: 'flex-end'}}>
                {item.address}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack titleStyle={{width: wp(80)}} title={`${title}`} />
      <Spacer height={20} />
      <CountryPickerField
        placeholder="Where do you want to go?"
        rightIcon={appIcons.ChevronDownIcon}
        editable={false}
        value={value}
        onSelect={setValue}
      />
      <Spacer height={20} />

      <FlatList
        data={shops}
        keyExtractor={item => item.id}
        renderItem={renderShopItem}
        showsVerticalScrollIndicator={false}
      />
    </Wrapper>
  );
};

export default ShoppingDetails;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    listContainer: {
      paddingBottom: heightPixel(20),
    },

    itemContainer: {
      paddingVertical: heightPixel(12),
    },
    itemContent: {
      ...globalStyles.rowBetween,
      alignItems: 'center',
    },
    itemText: {
      flex: 1,
      marginRight: widthPixel(10),
    },
    imageLocation: {
      width: 'auto',
      height: heightPixel(465),
      resizeMode: 'cover',
      borderRadius: wp(5),
    },
    itemCircle: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.primary,
      marginRight: widthPixel(7),
    },
    container: {
      marginBlock: heightPixel(10),
    },
  });
