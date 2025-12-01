import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {
  Button,
  Header,
  Loader,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';

const ForgetPassword = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const [seconds, setSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Email is required'),
    }),
    onSubmit: async values => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        router.navigate({
          pathname: '/auth/VerifyOTP',
          params: {isFromForget: 'true'},
        });
        setSeconds(60);
        showSuccess('OTP has been sent to your email.');
      }, 1000);
    },
  });

  // Countdown logic
  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);

  return (
    <Wrapper>
      <Header canGoBack />
      <Spacer height={15} />
      <Text size={24} font="semiBold" color={colors.text}>
        {'Reset Your Password'}
      </Text>
      <View style={{flex: 1, marginVertical: heightPixel(15)}}>
        <Text
          size={16}
          color={colors.gray600}
          font={'thin'}
          style={styles.text}>
          Please enter the email associated with your this app account. We’ll
          send you an OTP code to reset your password.{' '}
        </Text>
        <TextInput
          leftIcon={appIcons?.emailTB}
          placeholder="Email"
          title="Email"
          value={formik.values.email}
          onChangeText={formik.handleChange('email')}
          onBlur={formik.handleBlur('email')}
          error={formik.errors.email}
          touched={formik.touched.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title={'Send OTP'}
            titleStyle={{textTransform: 'none'}}
            onPress={formik.handleSubmit}
            isLoading={isLoading}
          />
        </View>
      </View>

      <Loader visible={false} />
    </Wrapper>
  );
};

export default ForgetPassword;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    text: {
      textAlign: 'left',
      width: '97%',
    },
    bottomText: {
      textAlign: 'center',
      marginTop: heightPixel(10),
    },
  });
