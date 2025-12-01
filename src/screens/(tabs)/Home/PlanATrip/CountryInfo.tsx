import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {colors} from '@/constants/colors';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const CountryInfo = () => {
  const colors = useThemeColor();
  const {country} = useLocalSearchParams();
  const {theme} = useThemeStore();
  const themedStyles = getThemedGlobalStyles(colors);
  return (
    <Wrapper
      keyboardProps={{
        stickyHeaderIndices: [0],
        showsVerticalScrollIndicator: false,
      }}
      containerStyle={{}}
      scrollable={true}>
      <Header canGoBack title="General Country Info" />
      <Spacer height={10} />
      <TextInput
        linear
        placeholder="Add Country"
        rightIcon={appIcons.ChevronDownIcon}
        editable={false}
        value={country || ''}
        // onChangeText={formik.handleChange("traveler1.selectedMember")}
      />
      <Spacer height={10} />
      <Text
        style={{textAlign: 'center'}}
        size={14}
        color={colors.theme}
        font="medium">
        {'Your current nationality is Sharjah UAE.'}
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />
      <Spacer height={20} />
      <View
        style={{
          borderWidth: wp(0.1),
          borderRadius: wp(3),
          padding: wp(2),
          paddingHorizontal: wp(3),
          gap: wp(2),
          backgroundColor: colors.background,
          borderColor: colors.border1,
        }}>
        <Text style={{}} size={16} font="semiBold">
          {'Airport Code:'}
        </Text>

        <Text style={{}} size={16}>
          {'BEY – Beirut–Rafic Hariri International Airport'}
        </Text>
      </View>
      <Spacer height={20} />
      <View
        style={{
          borderWidth: wp(0.1),
          borderRadius: wp(3),
          padding: wp(2),
          paddingHorizontal: wp(3),
          backgroundColor: theme == 'dark' ? '#434343' : '#FFECD9',
          borderColor: colors.border1,
        }}>
        <Text style={{}} size={16} font="semiBold" color={'#D66800'}>
          {'Lebanon – Reconsider Travel'}
        </Text>
        <Text style={{}} color={'#D66800'} size={16}>
          {'Risk of civil unrest and regional tensions near borders.'}
        </Text>
      </View>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />
      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Visa Requirements'}
      </Text>
      <Spacer height={10} />
      <Text style={{}} size={14} color={colors.gray600}>
        {
          "Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        }
      </Text>
      <Spacer height={20} />

      <Text style={{}} font="semiBold" size={16}>
        {'Time Zone:'}
      </Text>
      <Spacer height={10} />
      <View
        style={{
          backgroundColor: colors.card,
          paddingHorizontal: wp(3),
          paddingVertical: wp(4),
          borderRadius: wp(3),
          marginHorizontal: wp(0.6),
          elevation: 5,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{alignItems: 'center'}}>
            <Text style={{}} font="semiBold" size={14}>
              {'Pakistan'}
            </Text>
            <Spacer height={10} />
            <Image
              source={appIcons.clock}
              style={{width: wp(20), height: wp(20)}}
            />
            <Spacer height={20} />
            <Text style={{}} font="semiBold" size={16}>
              {'10:21 PM'}
              <Text style={{}} size={12}>
                {'(Pakistan, Lahore)'}
              </Text>
            </Text>
            <Text style={{}} size={14} color={colors.gray600}>
              {'PDT (UTC - 7)'}
            </Text>
          </View>
          <View style={{alignItems: 'center'}}>
            <Text style={{}} font="semiBold" size={14}>
              {'Qatar'}
            </Text>
            <Spacer height={10} />
            <Image
              source={appIcons.clock}
              style={{width: wp(20), height: wp(20)}}
            />
            <Spacer height={20} />
            <Text style={{}} font="semiBold" size={16}>
              {'10:21 PM'}
              <Text style={{}} size={12}>
                {'(DOha, Qatar)'}
              </Text>
            </Text>
            <Text style={{}} size={14} color={colors.gray600}>
              {'PDT (UTC - 7)'}
            </Text>
          </View>
        </View>
        <View style={{alignSelf: 'center'}}>
          <Spacer height={20} />
          <Text style={{}} size={16} color={colors.gray600}>
            {'Time Difference:'}
            <Text style={{}} font="semiBold" size={16} color={colors.theme}>
              {' 07h 15min 0sec'}
            </Text>
          </Text>
        </View>
      </View>

      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Currency Exchange:'}
      </Text>
      <Spacer height={10} />
      <View
        style={{
          backgroundColor: colors.card,
          paddingHorizontal: wp(3),
          paddingVertical: wp(4),
          borderRadius: wp(3),
          marginHorizontal: wp(0.6),
          elevation: 5,
        }}>
        <Spacer height={20} />
        <View style={{alignSelf: 'center'}}>
          <Text style={{}} font="medium" size={16}>
            {'1 QAR = 899 PKR'}
          </Text>
        </View>
        <Text style={{}} font="medium" size={16}>
          {'My Currency:'}
        </Text>
        <Spacer height={10} />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View
            style={{flexDirection: 'row', alignItems: 'center', gap: wp(2)}}>
            <Image
              source={appIcons.qatarFlag}
              style={{
                width: widthPixel(40),
                height: heightPixel(40),
                alignSelf: 'center',
              }}
            />
            <View>
              <Text size={14} font="semiBold">
                Qatar
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: wp(1),
                }}>
                <Text size={12} color={colors.gray600}>
                  {'Qatari Riyal'}
                </Text>
              </View>
            </View>
          </View>
          <TextInput
            style={{
              width: wp(30),
              backgroundColor: colors.field,
              textAlign: 'right',
              paddingHorizontal: wp(4),
              color: colors.text,
            }}
            placeholder="Add Country"
            editable={false}
            value={'1,000'}
            // onChangeText={formik.handleChange("traveler1.selectedMember")}
          />
        </View>
        <Spacer height={20} />
        <Image
          source={appIcons.toWay}
          style={{
            width: widthPixel(24),
            height: heightPixel(24),
            alignSelf: 'center',
            tintColor: colors.text,
          }}
        />
        <Spacer height={20} />
        <Text style={{}} font="medium" size={16}>
          {'Trip Currency:'}
        </Text>
        <Spacer height={10} />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View
            style={{flexDirection: 'row', alignItems: 'center', gap: wp(2)}}>
            <Image
              source={appIcons.pakistanFlag}
              style={{
                width: widthPixel(40),
                height: heightPixel(40),
              }}
            />
            <View>
              <Text size={14} font="semiBold">
                Pakistan
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: wp(1),
                }}>
                <Text size={12} color={colors.gray600}>
                  {'Pakistani Ruppees'}
                </Text>
              </View>
            </View>
          </View>
          <TextInput
            style={{
              width: wp(30),
              backgroundColor: colors.field,
              textAlign: 'right',
              paddingHorizontal: wp(4),
              color: colors.text,
            }}
            placeholder="Add Country"
            editable={false}
            value={'7,794.05'}
            // onChangeText={formik.handleChange("traveler1.selectedMember")}
          />
        </View>

        <Spacer height={10} />
      </View>

      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Main Language'}
      </Text>
      <Spacer height={10} />
      <Text style={{}} size={14} color={colors.gray600}>
        {'Arabic'}
      </Text>
      <Spacer height={10} />
      <View style={themedStyles.spacer} />
      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Side of the Road They Drive On'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          'We highly recommend that you use public transport when travelling in and around Doha. All motorists drive on the right-hand side of the road. Traffic signs are bilingual, in English and Arabic.'
        }
      </Text>
      <Spacer height={10} />
      <View style={themedStyles.spacer} />
      <View>
        <Spacer height={10} />
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={{}} font="semiBold" size={18}>
            {'How safe the Country is '}
          </Text>
          <Image
            source={appIcons.information}
            style={{height: heightPixel(24), width: heightPixel(24)}}
          />
        </View>
        <Spacer height={20} />
        <Image
          resizeMode="contain"
          source={appIcons.meter}
          style={{
            height: heightPixel(112),
            width: widthPixel(390),
            alignSelf: 'center',
          }}
        />
        <Spacer height={20} />
      </View>
      <View style={themedStyles.spacer} />
      <Spacer height={10} />
      <Text style={{}} font="semiBold" size={16}>
        {'Travel tips for women'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          "For women traveling alone, prioritizing safety and planning are key. This includes researching your destination, staying aware of your surroundings, and letting someone know your itinerary. Consider joining group tours or activities, using transportation like taxis at night, and packing light but wisely. Don't be afraid to connect with locals or other travelers for support and advice"
        }
      </Text>
      <Spacer height={10} />
      <Text
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/TravelTips/Home',
          });
        }}
        style={{textDecorationLine: 'underline'}}
        font="semiBold"
        size={14}
        color={colors.pink}>
        {'See More'}
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />
      <Spacer height={10} />
      <Text style={{}} font="semiBold" size={16}>
        {`Travel Tips for ${country}`}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          "For women traveling alone, prioritizing safety and planning are key. This includes researching your destination, staying aware of your surroundings, and letting someone know your itinerary. Consider joining group tours or activities, using transportation like taxis at night, and packing light but wisely. Don't be afraid to connect with locals or other travelers for support and advice"
        }
      </Text>
      <Spacer height={10} />
      <Text
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/TravelTips/Home',
          });
        }}
        style={{textDecorationLine: 'underline'}}
        font="semiBold"
        size={14}
        color={colors.pink}>
        {'See More'}
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />
      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Local Holidays'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          'Eid-ul-Fitr holiday, Eid al Adha (Feast of Sacrifice), Eid al-Adha holiday, National day.'
        }
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />

      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Tipping Practices'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          "Plan to tip around 10-15% in Qatari restaurants. However, the exact tip amount when eating out in Qatar depends on the place, occasion, and order size. It's customary to give your waiter or waitress a slightly higher tip than you would a bartender, as they are likely sharing their tip with the kitchen staff."
        }
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />

      <Spacer height={20} />

      <Text style={{}} font="semiBold" size={16}>
        {'Best Way to Get Around'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        }
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />

      <Spacer height={20} />

      <Text style={{}} font="semiBold" size={16}>
        {'Best Time to Visit'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          'Best time to travel to Qatar to see the cherry blossoms between (End of March/Beginning of April)'
        }
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />

      <Spacer height={20} />

      <Text style={{}} font="semiBold" size={16}>
        {'Power Plug'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 21}} size={14} color={colors.gray600}>
        {
          'In South Africa the power plug sockets are of type D, M and N. The standard voltage is 230 V and the frequency is 50 Hz.'
        }
      </Text>
      <Spacer height={10} />
      <Text
        style={{textDecorationLine: 'underline'}}
        font="semiBold"
        size={14}
        color={colors.pink}>
        {'See More'}
      </Text>
      <Spacer height={20} />
      <View style={themedStyles.spacer} />
      <Spacer height={10} />
      <Pressable
        onPress={() => {
          router.navigate({pathname: '/(tabs)/Home/PlanATrip/LocalCustoms'});
        }}
        style={{flexDirection: 'row', gap: wp(1), alignItems: 'center'}}>
        <Text
          style={{textDecorationLine: 'underline'}}
          font="semiBold"
          size={16}
          color={colors.pink}>
          {'Common Local Customs'}
        </Text>
        <Ionicons
          name="arrow-forward"
          size={fontPixel(24)}
          color={colors.pink}
        />
      </Pressable>

      <Text style={{lineHeight: 21}} font="thin" size={14}>
        {
          "If you're  planning to travel here, be aware that Turkish culture tends to be  conservative, especially regarding clothing."
        }
      </Text>

      <Spacer height={10} />
      <Pressable
        onPress={() => {
          router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDonts'});
        }}
        style={{flexDirection: 'row', gap: wp(1), alignItems: 'center'}}>
        <Text
          style={{textDecorationLine: 'underline'}}
          font="semiBold"
          size={16}
          color={colors.pink}>
          {'More Info'}
        </Text>
        <Ionicons
          name="arrow-forward"
          size={fontPixel(24)}
          color={colors.pink}
        />
      </Pressable>
      <Spacer height={10} />
      <View style={themedStyles.spacer} />
      <Spacer height={10} />
      <Text style={{}} font="semiBold" size={16}>
        {'Weather'}
      </Text>
      <Spacer height={10} />
      <ImageBackground
        source={appIcons.weather}
        style={{
          height: heightPixel(173),
          width: widthPixel(390),
          alignSelf: 'center',
          justifyContent: 'center',
          marginBottom: wp(10),
        }}>
        <View style={[globalStyles.rowBetween, {paddingHorizontal: wp(5)}]}>
          <Image
            source={appIcons.leftArrowCircle}
            style={{height: widthPixel(24), width: widthPixel(24)}}
          />
          <Image
            source={appIcons.rightArrowCircle}
            style={{height: widthPixel(24), width: widthPixel(24)}}
          />
        </View>
      </ImageBackground>
    </Wrapper>
  );
};

export default CountryInfo;

const styles = StyleSheet.create({});
