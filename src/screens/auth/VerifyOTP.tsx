import React, {useEffect, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {
  Button,
  Header,
  Loader,
  OtpField,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {useAuthStore} from '@/store';

const VerifyOTP = () => {
  const colors = useThemeColor();
  // const styles = createStyles(colors);
  const {isFromForget} = useLocalSearchParams();
  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyLoading, setIsVerifyLoading] = useState(false);
  const user = useAuthStore(state => state.userData);
  const role = useAuthStore(state => state.userRole);
  const setUserData = useAuthStore(state => state.setUserData);
  const setToken = useAuthStore(state => state.setToken);
  const setRefreshToken = useAuthStore(state => state.setRefreshToken);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(seconds - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);

  const handleVerifyOTP = async () => {
    otp.length === 4 && setIsVerifyLoading(true);
    showSuccess('OTP Verified Successfully');
    !!isFromForget
      ? router.navigate('/auth/ResetPassword')
      : router.navigate('/auth/CreateProfile');
    return;
  };

  const handleResendOTP = async () => {
    setSeconds(60);
    showSuccess('OTP has been sent to your email.');
    return;
  };

  return (
    <Wrapper>
      <Header canGoBack />
      <Spacer height={15} />
      <Text size={24} font="semiBold" color={colors.text}>
        {'Enter OTP Code'}
      </Text>
      <Spacer height={15} />
      <Text size={16} color={colors.gray600} font={'thin'} style={styles.text}>
        Check your email inbox for the OTP code we sent you. Please enter it
        below to proceed.
      </Text>
      <View
        style={{
          flex: 1,
          marginBottom: heightPixel(30),
          marginTop: heightPixel(40),
        }}>
        <OtpField otp={otp} setOtp={setOtp} />
        <Spacer height={20} />
        <Text font="thin" size={16} style={{textAlign: 'center'}}>
          You can resend the code in{' '}
          <Text size={16} font={'semiBold'} color={colors.primary}>
            {seconds}
          </Text>{' '}
          seconds
        </Text>

        <Pressable
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: heightPixel(10),
          }}
          disabled={seconds > 0}
          onPress={handleResendOTP}>
          <Text
            size={16}
            style={{
              color: seconds != 0 ? colors?.gray400 : colors?.text,
            }}>
            Resend code
          </Text>
        </Pressable>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title="Verify"
            onPress={handleVerifyOTP}
            disabled={otp?.length < 4}
          />
        </View>
      </View>

      <Loader visible={false} />
    </Wrapper>
  );
};

export default VerifyOTP;

const styles = StyleSheet.create({
  text: {
    marginTop: heightPixel(10),
  },
});
