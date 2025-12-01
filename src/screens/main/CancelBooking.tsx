import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const CancelBooking = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {cancel = 'false'} = useLocalSearchParams();
  const [isSelected, setIsSelected] = useState(0);
  const [reason, setReason] = useState('');
  const [showModal, setShowModal] = useState(false);
  const {theme} = useThemeStore();
  useEffect(() => {
    if (cancel === 'true') {
      setShowModal(true);
      setTimeout(() => {
        setShowModal(false);
        setTimeout(() => {
          router.replace('/(tabs)/MyTrips/Home');
        }, 100);
      }, 2000);
    }
  }, [cancel]);

  return (
    <>
      <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title={'Cancel Booking'} />

        <Spacer height={20} />
        <Text size={16} color={colors.gray600}>
          {
            'Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industrys standard dummy'
          }
        </Text>
        <Spacer height={40} />
        {[
          {name: 'lorem ipsum dolor set amet text of printing'},
          {name: 'lorem ipsum dolor set amet text of printing'},
          {name: 'lorem ipsum dolor set amet text of printing'},
          {name: 'lorem ipsum dolor set amet text of printing'},
          {name: 'lorem ipsum dolor set amet text of printing'},
        ].map((item, index) => (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setIsSelected(index)}
            key={index}
            style={{
              flexDirection: 'row',
              gap: wp(2),
              backgroundColor: colors.card,
              borderRadius: wp(3),
              padding: wp(3.5),
              marginBottom: wp(5),
            }}>
            <View
              style={{
                borderWidth: wp(0.2),
                borderColor: colors.primary,
                backgroundColor: theme == 'dark' ? colors.white : 'transparent',
                borderRadius: wp(10),
                height: widthPixel(22),
                width: widthPixel(22),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {isSelected === index && (
                <View
                  style={{
                    width: widthPixel(14),
                    height: widthPixel(14),
                    borderRadius: widthPixel(7),
                    backgroundColor: colors.primary,
                  }}
                />
              )}
            </View>
            <Text size={14} font="thin" color={colors.text}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}

        <TextInput
          title="Other"
          value={reason}
          onChangeText={setReason}
          placeholder="Other"
          multiline
          textAlignVertical="top"
          inputContainerStyle={{height: heightPixel(100), marginBottom: hp(3)}}
          inputStyle={{height: heightPixel(100)}}
        />
        <SuccessModal
          visible={showModal}
          onClose={() => {}}
          title={'Booking Cancelled Successfully!'}
          message={
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt magna aliqua. '
          }
        />
      </Wrapper>
      <Button
        style={{position: 'absolute', bottom: bottom + heightPixel(20)}}
        isLoading={false}
        title={'Cancel Booking'}
        onPress={() => {
          router.navigate({pathname: '/main/RefundPolicy'});
        }}
        disabled={false}
      />
    </>
  );
};

export default CancelBooking;
