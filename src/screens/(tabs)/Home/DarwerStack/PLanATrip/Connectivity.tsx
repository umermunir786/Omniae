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
import {router} from 'expo-router';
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

const customPackItems = [
  {id: '1', title: 'Find Local Apps', icon: appIcons.apps},
  // {id: '2', title: 'Shops', icon: appIcons.shop},
  // {id: '3', title: 'Internet Spots', icon: appIcons.www},
];

const aljazeraItems = [
  {id: '1', title: 'Al Jazeera Net', icon: appIcons.aljazera},
  {id: '2', title: 'Al Jazeera Net', icon: appIcons.aljazera},
  {id: '3', title: 'Al Jazeera Net', icon: appIcons.aljazera},
];

const localAppsData = [
  {
    id: '1',
    title: 'WhatsApp Messenger',
    tools: 'Chating',
    rating: '4.2',
    size: '10MB',
    downloads: '100M+',
    icon: appIcons.whatsapp,
  },
  {
    id: '2',
    title: 'Netflix',
    tools: 'Chating',
    size: '100MB',
    downloads: '100M+',
    rating: '4.5',
    icon: appIcons.netflix,
  },
  {
    id: '3',
    title: 'Facebook',
    tools: 'Social App',
    size: '100MB',
    downloads: '100M+',
    rating: '4.5',
    icon: appIcons.fb,
  },
  {
    id: '4',
    title: 'Instagram',
    tools: 'Social App',
    size: '100MB',
    downloads: '100M+',
    rating: '4.5',
    icon: appIcons.insta,
  },
  {
    id: '5',
    title: 'Snapchat',
    tools: 'Social App',
    size: '100MB',
    downloads: '100M+',
    rating: '4.5',
    icon: appIcons.snap,
  },
];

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
  },
  {
    id: '2',
    title: 'Beyon’d Barber',
    subtitle: 'Barber Shop',
    type: appIcons.razor,
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Open 24 hours',
    rating: '4.5',
    icon: appIcons.barber,
    distance: '100M',
    isOpen: true,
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
  },
  {
    id: '4',
    title: 'Beyon’d Barber',
    subtitle: 'Barber Shop',
    type: appIcons.razor,
    address: 'Bolshoy prospect, Petrogradskaya Storona, 126',
    hours: 'Open 24 hours',
    rating: '4.5',
    icon: appIcons.barber,
    distance: '140M',
    isOpen: true,
  },
];

const Connectivity = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const themedStyles = getThemedGlobalStyles(colors);
  const [showModal, setShowModal] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [selectedPackType, setSelectedPackType] = useState<string>('1');

  // Separate state for Al Jazeera items
  const [selectedAljazeraItem, setSelectedAljazeraItem] = useState<string>('1');

  const [value, setValue] = useState('');
  const [favourite, setFavourite] = useState(false);
  const [editingItemIndex, setEditingItemIndex] = useState<{
    categoryIndex: number;
    itemIndex: number;
  } | null>(null);

  const renderAppItem = ({item, index}: {item: any}) => {
    return (
      <>
        <Pressable
          onPress={() => {}}
          style={[globalStyles.rowBetween, styles.container]}>
          <View style={[{gap: heightPixel(10), flexDirection: 'row'}]}>
            <Image
              source={item.icon}
              style={{
                width: wp(20),
                height: wp(20),
                borderRadius: wp(3),
                overflow: 'hidden',
              }}
              resizeMode="cover"
            />
            <View
              style={[
                {
                  flex: 1,
                  justifyContent: 'space-between',

                  paddingVertical: wp(1.6),
                },
              ]}>
              <Text
                style={{width: wp(80), lineHeight: 24}}
                size={16}
                font="medium">
                {item.title}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: wp(80),
                  flexWrap: 'wrap',
                }}>
                <Text size={12} font="thin">
                  Tools
                </Text>

                <Image
                  source={appIcons.dot}
                  style={{
                    height: heightPixel(4),
                    width: heightPixel(4),
                    resizeMode: 'contain',
                    marginHorizontal: wp(1),
                    tintColor: colors.text,
                  }}
                />

                <Text size={12} font="thin">
                  {item.tools}
                </Text>
              </View>

              {item?.tools && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center', // keeps everything centered vertically
                    gap: wp(1),
                  }}>
                  {/* Rating */}
                  <Text
                    size={10}
                    font="thin"
                    style={{lineHeight: heightPixel(12)}}>
                    {item.rating}
                  </Text>
                  <Image
                    source={appIcons.star}
                    style={{
                      height: heightPixel(12),
                      width: heightPixel(12),
                      resizeMode: 'contain',
                    }}
                  />

                  {/* Dot */}
                  <Image
                    source={appIcons.dot}
                    style={{
                      height: heightPixel(4),
                      width: heightPixel(4),
                      resizeMode: 'contain',
                      tintColor: colors.text,
                    }}
                  />

                  {/* Size */}
                  <Text
                    size={10}
                    font="thin"
                    style={{lineHeight: heightPixel(12)}}>
                    {item.size}
                  </Text>

                  {/* Dot */}
                  <Image
                    source={appIcons.dot}
                    style={{
                      height: heightPixel(4),
                      width: heightPixel(4),
                      resizeMode: 'contain',
                      tintColor: colors.text,
                    }}
                  />

                  {/* Downloads */}
                  <Image
                    source={appIcons.download}
                    style={{
                      height: heightPixel(12),
                      width: heightPixel(12),
                      resizeMode: 'contain',
                      tintColor: colors.text,
                    }}
                  />
                  <Text
                    size={10}
                    font="thin"
                    style={{lineHeight: heightPixel(12)}}>
                    {item.downloads}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </Pressable>
        {index != 4 && (
          <View
            style={[themedStyles.spacer, {backgroundColor: colors.gray100}]}
          />
        )}
      </>
    );
  };

  const renderShopItem = ({item}: {item: any}) => {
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

          <View style={{alignItems: 'center', gap: heightPixel(5)}}>
            <Image
              source={item.icon}
              style={{height: heightPixel(35), width: heightPixel(38)}}
            />
          </View>
        </View>
        <View style={[globalStyles.rowBetween, {alignItems: 'center'}]}>
          <View style={{}}>
            <Text
              size={11}
              font="thin"
              color={item.isOpen ? colors.green : colors.redDark}>
              {item.hours}
            </Text>
            <Text
              size={11}
              font="thin"
              color={colors.textSecondary}
              style={{lineHeight: heightPixel(16)}}>
              {item.address}
            </Text>
          </View>
          <View style={{gap: wp(1), alignItems: 'center'}}>
            <Image
              source={appIcons.pin}
              style={{
                height: heightPixel(16),
                width: heightPixel(10.5),
                tintColor: colors.text,
              }}
            />
            <Text size={12} font="medium" style={{lineHeight: heightPixel(16)}}>
              {item.distance}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  // Separate render function for Al Jazeera items
  const renderAljazeraItem = ({item}: {item: any}) => {
    const isSelected = selectedAljazeraItem === item.id;
    return (
      <Pressable
        onPress={() => setSelectedAljazeraItem(item.id)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          borderWidth: 1,
          padding: wp(3),
          height: hp(6),
          borderColor: colors.primary,
          borderRadius: 10,
          marginRight: widthPixel(10),
          backgroundColor: isSelected ? colors.primary : 'transparent',
        }}>
        <Image
          source={item.icon}
          style={{
            height: heightPixel(20),
            width: heightPixel(20),
            tintColor: isSelected ? colors.text : colors.primary,
          }}
        />
        <Text size={12} color={isSelected ? colors.text : colors.primary}>
          {' '}
          {item.title}
        </Text>
      </Pressable>
    );
  };

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title="Connectivity" />
      <Spacer height={20} />
      <CountryPickerField
        placeholder="Where do you want to go?"
        rightIcon={appIcons.ChevronDownIcon}
        editable={false}
        value={value}
        onSelect={setValue}
      />
      <Spacer height={20} />
      <View>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={customPackItems}
          horizontal
          renderItem={({item}) => {
            const isSelected = selectedPackType === item.id;
            return (
              <Pressable
                onPress={() => setSelectedPackType(item.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  // borderWidth: 1,
                  padding: wp(3),
                  height: hp(6),
                  // borderColor: colors.primary,
                  borderRadius: 10,
                  marginRight: widthPixel(10),
                  // backgroundColor: isSelected ? colors.primary : 'transparent',
                }}>
                <Image
                  source={item.icon}
                  style={{height: heightPixel(20), width: heightPixel(20)}}
                />

                <Text
                  size={12}
                  color={isSelected ? colors.text : colors.primary}>
                  {' '}
                  {item.title}
                </Text>
              </Pressable>
            );
          }}
          keyExtractor={item => item.id}
        />
      </View>
      {selectedPackType !== '3' && <Spacer height={15} />}
      <Text size={16} font="medium">
        {selectedPackType === '1'
          ? 'Local Apps:'
          : selectedPackType === '2'
            ? 'Popular Shops:'
            : null}
      </Text>

      {selectedPackType === '1' ? (
        <FlatList
          data={localAppsData}
          keyExtractor={item => item.id}
          renderItem={renderAppItem}
          showsVerticalScrollIndicator={false}
        />
      ) : selectedPackType === '2' ? (
        <FlatList
          data={SHOP_DATA}
          keyExtractor={item => item.id}
          renderItem={renderShopItem}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <>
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
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: wp(1),
                }}>
                <Image
                  source={appIcons.pinLocation}
                  style={{width: wp(4), height: wp(4)}}
                />
                <Text style={{lineHeight: 21}} size={12} color={colors.gray600}>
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
            source={appImages.connectivityMap}
            style={styles.imageLocation}
          />
          <Spacer height={20} />

          <View>
            <FlatList
              showsHorizontalScrollIndicator={false}
              data={aljazeraItems}
              horizontal
              renderItem={renderAljazeraItem}
              keyExtractor={item => item.id}
            />
          </View>
        </>
      )}
    </Wrapper>
  );
};

export default Connectivity;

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
