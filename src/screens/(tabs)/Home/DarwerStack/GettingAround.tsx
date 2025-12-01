import React, {useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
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
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

interface PackingItem {
  id: string;
  category: string;
  items: string[];
}

const customPackItems = [
  {id: '1', title: 'Bus Stations', icon: appIcons.bus},
  {id: '2', title: 'Train Station', icon: appIcons.train},
  {id: '3', title: 'Airports', icon: appIcons.airport},
  {id: '5', title: 'Luggage Storage', icon: appIcons.laugages},
  {id: '6', title: 'Water Ports', icon: appIcons.waterPort},
  {id: '4', title: 'Helipads', icon: appIcons.heliPad},
];

const GettingAround = () => {
  const colors = useThemeColor();
  //@ts-ignore
  const styles = createStyles(colors);
  const {theme} = useThemeStore();
  const [selectedPackType, setSelectedPackType] = useState<string>('1');

  const [value, setValue] = useState<string>('');
  const [flight, setFlight] = useState<string>('');
  return (
    <Wrapper
      scrollable={false}
      containerStyle={{paddingHorizontal: wp(0)}}
      keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        containerStyle={{paddingHorizontal: wp(3.5)}}
        canGoBack
        title="Getting Around"
      />
      <Spacer height={20} />
      <CountryPickerField
        placeholder="Where do you want to go?"
        rightIcon={appIcons.ChevronDownIcon}
        editable={false}
        value={value}
        onSelect={setValue}
        containerStyle={styles.input}
      />
      <Spacer height={20} />
      <TextInput
        placeholder="Search Flight"
        leftIcon={appIcons.magnify}
        value={flight}
        onChangeText={setFlight}
        containerStyle={styles.input}
      />
      <Spacer height={20} />

      <View style={{paddingHorizontal: wp(3.5)}}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={customPackItems}
          horizontal
          renderItem={({item}: {item: any}) => {
            const isSelected = selectedPackType === item.id;
            return (
              <Pressable
                onPress={() => setSelectedPackType(item.id)}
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
                  style={{height: heightPixel(20), width: heightPixel(20)}}
                />

                <Text
                  size={12}
                  color={isSelected ? colors.white : colors.primary}>
                  {' '}
                  {item.title}
                </Text>
              </Pressable>
            );
          }}
          keyExtractor={item => item.id}
        />
      </View>
      <Spacer height={20} />
      <ImageBackground
        resizeMode="cover"
        source={appImages.gettingAroundMap}
        style={[styles.imageLocation]}>
        <View
          style={{
            backgroundColor: colors.card,
          }}>
          <Spacer height={20} />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 10,
              alignItems: 'center',
              paddingHorizontal: wp(3.5),
            }}>
            <Image
              source={appIcons.leftChevronCircle}
              style={styles.itemCircle}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: wp(3),
                padding: wp(3.5),
                borderRadius: wp(4),

                // ✅ Proper cross-platform shadow
                elevation: 4, // Android
                shadowColor: '#000', // iOS
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                backgroundColor: colors.card, // iOS needs bgColor for shadow
              }}>
              <View>
                <Text size={14} font="medium" color={colors.text}>
                  {'Downtown Bus Station'}
                </Text>
                <View
                  style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                  <Image
                    source={appIcons.pinLocation}
                    style={{
                      height: heightPixel(18),
                      width: heightPixel(14),
                      tintColor: colors.primary,
                    }}
                  />
                  <Text size={12} font="thin" color={colors.text}>
                    {'6391 Elgin St. Celina, '}
                    <Text
                      size={12}
                      color={colors.theme}
                      font="medium"
                      style={{textDecorationLine: 'underline'}}>
                      Delaware
                    </Text>
                  </Text>
                </View>
                <View
                  style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                  <Text size={12} font="medium" color={colors.theme}>
                    {'Open'}
                  </Text>
                  <Image
                    source={appIcons.dot}
                    style={{width: widthPixel(3), height: widthPixel(3)}}
                  />
                  <Text size={12} font="thin" color={colors.text}>
                    {'Closes 1 am'}
                  </Text>
                </View>
              </View>
              <Image source={appImages.bus} style={styles.image} />
            </View>
            <Image
              source={appIcons.rightChevronCircle}
              style={[styles.itemCircle]}
            />
          </View>
          <Spacer height={30} />
          <Button title="Next" onPress={() => {}} style={styles.button} />
        </View>
      </ImageBackground>
    </Wrapper>
  );
};

export default GettingAround;

const createStyles = (colors: ThemeColors, theme: any) =>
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
      width: wp(100),
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',

      resizeMode: 'cover',
    },
    image: {
      width: widthPixel(85),
      height: heightPixel(66),
    },
    itemCircle: {
      width: heightPixel(20),
      height: heightPixel(20),
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme == 'dark' ? colors.primary : colors.white,
      marginRight: widthPixel(7),
      tintColor: colors.text,
    },
    container: {
      marginBlock: heightPixel(10),
    },
    input: {
      marginHorizontal: wp(3.5),
    },
    button: {
      width: wp(93),
    },
  });
