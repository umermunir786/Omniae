import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import {
  Button,
  Header,
  Loader,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {resetPasswordform, resetPasswordSchema} from '@/services/validators';

const ResetPassword = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] =
    useState<boolean>(false);
  const [seconds, setSeconds] = useState<number>(60);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  const formik = useFormik({
    initialValues: resetPasswordform,
    validationSchema: resetPasswordSchema,
    onSubmit: async values => {
      setIsLoading(true);
      setShowSuccess(true);
      setTimeout(() => {
        setIsLoading(false);
        router.navigate({
          pathname: '/auth/Login',
        });
        setSeconds(60);
        setShowSuccess(false);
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
        {'Secure Your Account'}
      </Text>
      <View style={{flex: 1, marginVertical: heightPixel(15)}}>
        <Text
          size={16}
          color={colors.gray600}
          font={'thin'}
          style={styles.text}>
          Almost there! Create a new password for your Torches Account to keep
          it secure. Remember to choose a strong and unique password.
        </Text>
        <TextInput
          leftIcon={appIcons?.passTB}
          placeholder="Password"
          title="Password"
          value={formik.values.newPassword}
          onChangeText={formik.handleChange('newPassword')}
          onBlur={formik.handleBlur('newPassword')}
          error={formik.errors.newPassword}
          touched={formik.touched.newPassword}
          keyboardType="email-address"
          autoCapitalize="none"
          rightIcon={
            passwordVisible ? appIcons?.passwordVisible : appIcons?.passwordHide
          }
          rightIconPress={() => setPasswordVisible(!passwordVisible)}
        />
        <TextInput
          leftIcon={appIcons?.passTB}
          placeholder="Confirm Password"
          title="Confirm Password"
          value={formik.values.confirmPassword}
          onChangeText={formik.handleChange('confirmPassword')}
          onBlur={formik.handleBlur('confirmPassword')}
          error={formik.errors.confirmPassword}
          touched={formik.touched.confirmPassword}
          keyboardType="email-address"
          autoCapitalize="none"
          rightIcon={
            confirmPasswordVisible
              ? appIcons?.passwordVisible
              : appIcons?.passwordHide
          }
          rightIconPress={() =>
            setConfirmPasswordVisible(!confirmPasswordVisible)
          }
        />
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title={'Save New Password'}
            onPress={formik.handleSubmit}
            isLoading={isLoading}
          />
        </View>
      </View>

      <Loader visible={false} />
      <SuccessModal
        visible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </Wrapper>
  );
};

export default ResetPassword;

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
