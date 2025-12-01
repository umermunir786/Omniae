import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {BOOK_TRIP_DO, BOOK_TRIP_STATUS} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const BookATripStatus = () => {
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  const {
    booked = false,
    hotel = false,
    activity = false,
  } = useLocalSearchParams();

  // Convert string parameters to boolean
  const isBooked = booked === true || booked === 'true';
  const isHotel = hotel === true || hotel === 'true';
  const isActivity = activity === true || activity === 'true';

  console.log('status', isBooked, isHotel, isActivity);
  const {bottom} = useSafeAreaInsets();
  const [check, setCheck] = useState<boolean>(true);

  const isItemCompleted = index => {
    switch (index) {
      case 0:
        return isBooked;
      case 1:
        return isHotel;
      case 2:
        return isActivity;
      default:
        return false;
    }
  };

  return (
    <>
      <Wrapper
        keyboardProps={{stickyHeaderIndices: [0]}}
        containerStyle={{}}
        scrollable={true}>
        <Header
          canGoBack
          onBackPress={() =>
            // First dismiss current modal/screen, then navigate
            {
              router.dismissAll();
              router.navigate('/Home/DarwerStack/Home');
            }
          }
          title="Book a Trip"
        />
        <Spacer height={10} />
        <Text size={18} font={'semiBold'}>
          Select Category
        </Text>
        <Text size={16} color={colors.gray600}>
          Please select the category you want to travel!{' '}
        </Text>
        <Spacer height={5} />
        <FlatList
          data={BOOK_TRIP_STATUS}
          keyExtractor={KeyExtractor}
          renderItem={({item, index}) => {
            const isCompleted = isItemCompleted(index);

            return (
              <Pressable
                onPress={!isCompleted ? item.onPress : () => {}}
                style={[
                  globalStyles.rowBetween,
                  {
                    backgroundColor: colors.cardBackground,
                    borderRadius: 16,
                    padding: widthPixel(16),

                    marginTop: heightPixel(15),
                    borderColor: `${colors.pink}`,
                    borderWidth: wp(0.2),
                    shadowColor: colors.pink,
                    borderBottomWidth: heightPixel(4.5),
                    borderRightWidth: heightPixel(6.2),
                  },
                ]}>
                <View style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
                  <Image
                    source={item.icon}
                    resizeMode="contain"
                    style={{width: widthPixel(120), height: heightPixel(110)}}
                  />
                  <Text size={16} font="medium">
                    {item.title}
                  </Text>
                </View>
                {isCompleted ? (
                  <Image
                    source={appIcons.tickCircle}
                    style={{
                      width: widthPixel(24),
                      height: widthPixel(24),
                      tintColor: colors.primary,
                    }}
                  />
                ) : (
                  <Ionicons
                    name="chevron-forward"
                    size={fontPixel(20)}
                    color={colors.text}
                  />
                )}
              </Pressable>
            );
          }}
        />
        <Spacer height={20} />
        <Text size={18} font={'semiBold'}>
          All the Musts & Don'ts
        </Text>

        <FlatList
          data={BOOK_TRIP_DO}
          keyExtractor={KeyExtractor}
          contentContainerStyle={{}}
          renderItem={({item, index}) => {
            return (
              <LinearGradient
                colors={['#E0C7C6', '#C9A86B', '#153E36']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={{
                  borderRadius: 18, // slightly larger than inner card
                  padding: 2, // border thickness
                  marginTop: heightPixel(15), // spacing only here
                }}>
                <Pressable
                  onPress={item.onPress}
                  style={[
                    globalStyles.rowBetween,
                    {
                      backgroundColor: colors.card,
                      borderRadius: 16,
                      paddingHorizontal: widthPixel(16),
                      height: heightPixel(72),
                    },
                  ]}>
                  <View
                    style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
                    <Image
                      resizeMode="contain"
                      source={item.icon}
                      style={{
                        width: widthPixel(40),
                        height: heightPixel(40),
                        tintColor:
                          item.title == "All the Do's" && theme == 'light'
                            ? colors.primary
                            : 'none',
                      }}
                    />
                    <Text size={16} font="medium">
                      {item.title}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={fontPixel(20)}
                    color={colors.text}
                  />
                </Pressable>
              </LinearGradient>
            );
          }}
          ListFooterComponent={() => (
            <>
              <Pressable
                onPress={() => router.navigate({pathname:"/Home/DarwerStack/HealthnSafety"})}
                style={[
                  globalStyles.rowCenter,
                  {gap: 5, marginTop: heightPixel(15)},
                ]}>
                <Text
                  size={16}
                  style={{textDecorationLine: 'underline'}}
                  color={colors.pink}
                  font="semiBold">
                  {'Health & Safety'}
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={fontPixel(20)}
                  color={colors.pink}
                />
              </Pressable>
              <Spacer height={20} />
              <Text size={18} font={'semiBold'}>
                Nearby Places:
              </Text>
              <Spacer height={10} />
              <Image
                style={{height: hp(25), width: wp(93), borderRadius: 10}}
                source={appImages.newYorkMap}
              />
              <Spacer height={20} />
              <View style={globalStyles.rowBetween}>
                <Text size={18} font={'semiBold'}>
                  SOS
                </Text>
                <Pressable
                  onPress={() => {
                    setCheck(!check);
                  }}>
                  <Ionicons
                    name={check ? 'checkbox' : 'square-outline'}
                    size={wp(4)}
                    color={colors.primary}
                  />
                </Pressable>
              </View>
              <Spacer height={20} />
              <Text size={16} font="thin" color={colors.gray600}>
                Alert a family member/friend of their last known location if
                they don't log into the app within a certain number of hours?
              </Text>
              <Spacer height={80} />
            </>
          )}
        />
      </Wrapper>

      <Button
        title="Add Trip Name"
        style={{position: 'absolute', bottom: 20, paddingTop: 0}}
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAFlight/SaveYourTrip',
          });
        }}
      />
    </>
  );
};

export default BookATripStatus;

const styles = StyleSheet.create({});
