import React, {useRef, useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Formik, FormikProps} from 'formik';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {showSuccess} from '@/services/snackbar';
import {signupForm, signupSchema} from '@/services/validators';
import {useAuthStore} from '@/store/slices/authSlice';
import {useThemeStore} from '@/store/slices/themeSlice';

const Signup = () => {
  const formikRef = useRef<FormikProps<any>>(null);
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const setRole = useAuthStore(state => state.setUserRole);
  const setToken = useAuthStore(state => state.setToken);
  const setRefreshToken = useAuthStore(state => state.setRefreshToken);
  const setUserData = useAuthStore(state => state.setUserData);
  const {theme} = useThemeStore();
  const handleSignup = async (values: any) => {
    showSuccess('OTP has been sent to your email.');
    router.navigate('/auth/VerifyOTP');
    return;
  };

  return (
    <Wrapper>
      <Header canGoBack />
      <Spacer height={15} />
      <Text size={24} font="semiBold" color={colors.text}>
        {'Create Your Account'}
      </Text>
      <Spacer height={10} />
      <Text size={16} font="thin" color={colors.gray600}>
        {'Elevate your OMNIAE account with this App. '}
      </Text>
      <Formik
        innerRef={formikRef}
        initialValues={signupForm}
        validationSchema={signupSchema}
        validateOnBlur={true}
        onSubmit={handleSignup}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          isValid,
        }: any) => (
          <>
            <TextInput
              leftIcon={appIcons?.emailTB}
              placeholder="Email"
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              touched={touched.email}
              keyboardType="email-address"
              autoCapitalize="none"
              title="Email"
            />
            <TextInput
              title="Password"
              leftIcon={appIcons?.passTB}
              placeholder="Password"
              value={values.password}
              onChangeText={handleChange('password')}
              secureTextEntry={passwordVisible ? false : true}
              rightIcon={
                passwordVisible
                  ? appIcons?.passwordVisible
                  : appIcons?.passwordHide
              }
              rightIconPress={() => setPasswordVisible(!passwordVisible)}
              onBlur={handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              autoCapitalize="none"
            />
            <TextInput
              title="Confirm Password"
              leftIcon={appIcons?.passTB}
              placeholder="Password"
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              secureTextEntry={passwordVisible ? false : true}
              rightIcon={
                passwordVisible
                  ? appIcons?.passwordVisible
                  : appIcons?.passwordHide
              }
              rightIconPress={() => setPasswordVisible(!passwordVisible)}
              onBlur={handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              autoCapitalize="none"
            />
          </>
        )}
      </Formik>
      <View style={[globalStyles.rowCenter, {marginVertical: heightPixel(15)}]}>
        <Pressable onPress={() => setIsChecked(!isChecked)}>
          <Ionicons
            name={isChecked ? 'checkbox' : 'square-outline'}
            size={20}
            color={colors.primary}
          />
        </Pressable>
        <Pressable>
          <Text
            font="thin"
            color={colors.gray600}
            style={{marginTop: 3, marginLeft: 10}}>
            I have read and accept the{' '}
            <Text
              onPress={() => {
                router.navigate({
                  pathname: '/main/TermsOfServices',
                });
              }}
              color={'#1076F1'}
              style={{textDecorationLine: 'underline'}}>
              Terms and Conditions
            </Text>
          </Text>
        </Pressable>
      </View>
      <Text
        color={colors.gray800}
        font={'thin'}
        size={16}
        style={styles.alreadyAccountText}>
        Already have a account ?{' '}
        <Text
          size={16}
          color={theme === 'dark' ? colors.secondary : colors.primary}
          style={styles.loginText}
          onPress={() => router.navigate('/auth/Login')}>
          Log In
        </Text>
      </Text>
      <View style={styles.seperator}>
        <View style={styles.seperatorLine} />
        <Text size={16} color={colors.gray600} style={styles.orContText}>
          or Continue with
        </Text>
        <View style={styles.seperatorLine} />
      </View>
      <Button
        leftIcon={
          <Image source={appIcons?.google} style={[styles?.socialImage]} />
        }
        variant="outline"
        title="Continue with Google"
        onPress={() => {}}
        style={{borderColor: colors.border, width: wp(89)}}
        titleStyle={{color: colors.text}}
      />
      <Spacer height={15} />
      <Button
        leftIcon={
          <Image
            source={appIcons?.apple}
            style={[styles?.socialImage, {tintColor: colors.text}]}
          />
        }
        variant="outline"
        title="Continue with Apple"
        onPress={() => {}}
        style={{borderColor: colors.border, width: wp(89)}}
        titleStyle={{color: colors.text}}
      />
      <Spacer height={15} />
      <Button
        leftIcon={
          <Image source={appIcons?.instagram} style={[styles?.socialImage]} />
        }
        variant="outline"
        title="Continue with Instagram"
        onPress={() => {}}
        style={{borderColor: colors.border, width: wp(89)}}
        titleStyle={{color: colors.text}}
      />
      <Spacer height={15} />
      <Button
        disabled={!isChecked}
        isLoading={false}
        title="Sign up"
        variant="primary"
        onPress={() => formikRef.current?.handleSubmit()}
      />
      <Spacer height={15} />
    </Wrapper>
  );
};

const createStyles = (colors: ThemeColors, theme: string) =>
  StyleSheet.create({
    alreadyAccountText: {
      textAlign: 'center',
      marginTop: heightPixel(5),
      color: colors.gray600,
    },
    continueText: {
      textAlign: 'center',
    },
    seperator: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: heightPixel(35),
    },
    orContText: {
      marginHorizontal: widthPixel(10),
    },
    seperatorLine: {
      backgroundColor: colors?.border,
      height: heightPixel(1),
      flex: 1,
    },
    socialCont: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: heightPixel(20),
      width: wp(50),
      alignSelf: 'center',
    },
    socialButton: {
      backgroundColor: colors?.gray200,
      height: wp(11),
      width: wp(19),
      borderRadius: wp(5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    socialImage: {
      height: widthPixel(28),
      width: widthPixel(28),
      resizeMode: 'contain',
    },
    loginText: {
      textDecorationLine: 'underline',
      textDecorationColor: theme == 'dark' ? colors.secondary : colors?.primary,
    },
  });

export default Signup;
