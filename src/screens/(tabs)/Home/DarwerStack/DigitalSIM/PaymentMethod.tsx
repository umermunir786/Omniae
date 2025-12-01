import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {PAYMENT_METHODS} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, hp, widthPixel} from '@/services/responsive';
import {useAuthStore, useDigitalSimStore} from '@/store';

const PaymentMethod = () => {
  const colors = useThemeColor();
  const {type} = useAuthStore();
  const {originPath} = useDigitalSimStore();
  console.log('orignal pament methods', originPath);
  const [showModal, setShowModal] = useState(false);

  return (
    <Wrapper scrollable={true}>
      <Header canGoBack title="Payment Method" />
      <Spacer height={25} />
      <Text size={18} font="semiBold" color={colors.text}>
        Select a payment method
      </Text>
      <FlatList
        data={PAYMENT_METHODS}
        keyExtractor={KeyExtractor}
        renderItem={({item, index}) => {
          return (
            <Pressable
              onPress={item.onPress}
              // onPress={() => {
              //   router.navigate({
              //     pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/CardDetails',
              //   });
              // }}
              style={[
                globalStyles.rowBetween,
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: hp(8),
                  marginTop: heightPixel(15),
                },
              ]}>
              <View
                style={[
                  globalStyles.rowCenter,
                  {gap: heightPixel(20), alignItems: 'center'},
                ]}>
                <Image
                  source={item.icon}
                  resizeMode="contain"
                  style={{
                    width: widthPixel(35),
                    height: index == 0 ? heightPixel(22) : heightPixel(14),
                  }}
                />
                <Text size={16} font="medium">
                  {item.title}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={24}
                color={colors.gray600}
              />
            </Pressable>
          );
        }}
        ListFooterComponent={() => (
          <>
            <Spacer height={25} />
            <Text size={18} font="semiBold" color={colors.text}>
              Added Card
            </Text>
            <Pressable
              onPress={() => {}}
              style={[
                globalStyles.rowBetween,
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  paddingHorizontal: widthPixel(16),
                  height: hp(12),
                  marginTop: heightPixel(15),
                },
              ]}>
              <View
                style={[
                  globalStyles.rowCenter,
                  {gap: heightPixel(20), alignItems: 'center'},
                ]}>
                <Image
                  resizeMode="contain"
                  source={appIcons.masterCard}
                  style={{
                    width: widthPixel(35),
                    height: heightPixel(22),
                  }}
                />
                <View>
                  <Text size={16} font="medium">
                    {'Mastercard'}
                  </Text>
                  <Text size={16} color={colors.gray600}>
                    {'**** 0445'}
                  </Text>
                </View>
              </View>
              <Image
                source={appIcons.bin}
                resizeMode="contain"
                style={{
                  width: widthPixel(24),
                  height: heightPixel(24),
                }}
              />
            </Pressable>
          </>
        )}
      />
      {/* {String(originPath || '').trim() !== 'PlanATripHome' && ( */}
        <>
          <Button
            variant="secondary"
            title="Add New Card"
            onPress={() => {
              router.navigate({
                pathname: '/(tabs)/Home/CommonScreens/CardDetails',
                params: {
                  type: type,
                },
              });
            }}
          />
          <Spacer height={heightPixel(20)} />
          <Button
            variant="primary"
            title="Book Now"
            onPress={() => setShowModal(true)}
          />
        </>
      {/* )} */}
      <SuccessModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
          setTimeout(() => {
            router.dismissAll();
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/ESIMDetails',
            });
          }, 200);
        }}
        title={'Purchased Successfully'}
        message={
          'Morbi porttitor eros blandit, imperdiet lectus et, malesuada odio.'
        }
      />
    </Wrapper>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({});
