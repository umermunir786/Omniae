import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';

const CancelBooking = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {cancel = 'false'} = useLocalSearchParams();
  const [isSelected, setIsSelected] = useState(0);
  const [reason, setReason] = useState('');
  const [showModal, setShowModal] = useState(false);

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
        <Header canGoBack title={'Feedback'} />

        <Spacer height={20} />
        <Text size={16} color={colors.gray600}>
          {
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna'
          }
        </Text>
        <Spacer height={20} />

        <TextInput
          title="Feedback"
          value={reason}
          onChangeText={setReason}
          placeholder="Description"
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          inputContainerStyle={{height: heightPixel(200), marginBottom: hp(3)}}
          inputStyle={{height: heightPixel(200)}}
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
        title={'Submit'}
        onPress={() => {
          router.back();
        }}
        disabled={false}
      />
    </>
  );
};

export default CancelBooking;
