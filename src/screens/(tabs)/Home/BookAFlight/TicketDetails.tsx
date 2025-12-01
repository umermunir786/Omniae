import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {FLIGHT_DETAILS} from '@/constants/constants';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const TicketDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {theme} = useThemeStore();
  const renderItems = ({item}: any) => {
    return (
      <View style={{}}>
        <Text size={16} font="semiBold" color={colors.text}>
          {item.label}
        </Text>
        <Spacer height={5} />
        <Text color={colors.gray600}>{item.value}</Text>
        <Spacer height={20} />
      </View>
    );
  };
  return (
    <Wrapper scrollable={true}>
      <Header canGoBack title="MEB - MSI" />
      <View
        style={{
          borderRadius: 12,
          overflow: 'hidden',
          padding: wp(4),
          backgroundColor: colors.card,
          marginHorizontal: wp(0.4),
          borderWidth: 1,
          borderColor: colors.border1,
        }}>
        <View style={styles.header}>
          <View style={styles.airlineInfo}>
            <Image source={appIcons.qatar} style={styles.airlineLogo} />

            <View>
              <Text size={16} font="semiBold" color={colors.text}>
                {'Qatar Airways'}
              </Text>
              <Text size={16} color={colors.gray600}>
                {'Economy'}
              </Text>
            </View>
          </View>

          <View style={styles.priceSection}>
            <Text size={16} font="semiBold" color={colors.primary}>
              {'$40.00'}
            </Text>
          </View>
        </View>
      </View>
      <Spacer height={15} />

      <FlatList
        data={FLIGHT_DETAILS}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
        contentContainerStyle={{marginTop: 10}}
        renderItem={renderItems}
      />
      <Button
        style={{}}
        isLoading={false}
        title={'Proceed to Book'}
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAFlight/BookingInformation',
          });
        }}
        disabled={false}
      />
    </Wrapper>
  );
};

export default TicketDetails;

const styles = StyleSheet.create({
  airlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  airlineLogo: {
    width: widthPixel(56),
    height: heightPixel(45),
    borderRadius: widthPixel(16),
    marginRight: widthPixel(12),
    resizeMode: 'contain',
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  favoriteButton: {
    padding: widthPixel(4),
  },
  favoriteIcon: {
    width: widthPixel(24),
    height: widthPixel(24),
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
