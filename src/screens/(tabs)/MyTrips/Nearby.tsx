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

const Nearby = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);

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
        title="Nearby"
      />
      <Spacer height={20} />

      <ImageBackground
        resizeMode="cover"
        source={appImages.newYorkMap}
        style={[styles.imageLocation]}>
        <View
          style={{
            backgroundColor: colors.card,
            position: 'absolute',

            bottom: 0,
          }}>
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
              renderItem={({item}) => {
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
                      backgroundColor: isSelected
                        ? colors.primary
                        : 'transparent',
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
        </View>
      </ImageBackground>
    </Wrapper>
  );
};

export default Nearby;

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
      borderColor: colors.primary,
      marginRight: widthPixel(7),
    },
    container: {
      marginBlock: heightPixel(10),
    },
    input: {
      marginHorizontal: wp(3.5),
      elevation: 3,
      shadowColor: colors.black,
      shadowOpacity: 0.2,
      shadowOffset: {width: 0, height: 2},
      shadowRadius: 2,
    },
    button: {
      width: wp(93),
    },
  });
