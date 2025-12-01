import React from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {BOOK_TRIP_DATA} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';

const BookATrip = () => {
  const colors = useThemeColor();
  const {booked} = useLocalSearchParams();
  // console.log(booked);
  return (
     <>

    <Wrapper scrollable={false}>
      <Header canGoBack title="Book a Trip" />
      <Spacer height={10} />
      <Text size={18} font={'semiBold'}>
        Select Category
      </Text>
      <Text size={16} color={colors.gray600}>
        Please select the category you want to travel!{' '}
      </Text>
      <Spacer height={5} />
      <FlatList
        data={BOOK_TRIP_DATA}
        keyExtractor={KeyExtractor}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={item.onPress}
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
                  // elevation: 5,
                  // shadowOffset: {height: 3, width: 4},
                  // shadowOpacity: 1,
                  // shadowRadius: 3,
                },
              ]}>
              <View style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
                <Image
                  resizeMode="contain"
                  source={item.icon}
                  style={{
                    width: widthPixel(120),
                    height: heightPixel(110),
                    borderRadius: 6,
                  }}
                />
                <Text size={16} font="medium">
                  {item.title}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={fontPixel(24)}
                color={colors.text}
              />
            </Pressable>
          );
        }}
        ListFooterComponent={() => (
          <Pressable
            onPress={() => router.navigate({pathname:"/Home/DarwerStack/HealthnSafety"})}
            style={[
              globalStyles.rowCenter,
              {gap: 5, marginTop: heightPixel(20)},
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
         
        )}
      />
       <Spacer height={50}/>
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

export default BookATrip;

const styles = StyleSheet.create({});
