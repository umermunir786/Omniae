import React, {useRef, useState} from 'react';
import {Image, Pressable, StatusBar, StyleSheet, View} from 'react-native';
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
import {loginForm, loginSchema} from '@/services/validators';
import {useAuthStore} from '@/store/slices/authSlice';
import {useThemeStore} from '@/store/slices/themeSlice';

const Login = () => {
  const formikRef = useRef<FormikProps<any>>(null);
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const {setToken, setRefreshToken, setUserData} = useAuthStore();
  const {theme} = useThemeStore();
  const handleSignup = async (values: any) => {
    showSuccess('Login successful.');
    setUserData({name: 'Yahya'});

    router.replace('/(tabs)/Home/DarwerStack/Home');
    return;
  };

  return (
    <Wrapper>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={colors.background}
      />
      <Header canGoBack />
      <Spacer height={15} />
      <Text size={24} font="semiBold" color={colors.text}>
        {'Welcome Back!'}
      </Text>
      <Spacer height={10} />
      <Text size={16} font="thin" color={colors.gray600}>
        {'Login and manage your OMNIAE account.'}
      </Text>
      <Formik
        innerRef={formikRef}
        initialValues={loginForm}
        validationSchema={loginSchema}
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
          </>
        )}
      </Formik>
      <View
        style={[
          globalStyles.rowBetween,
          {marginVertical: heightPixel(15), width: '100%'},
        ]}>
        <View style={[globalStyles.rowCenter]}>
          <Pressable onPress={() => setIsChecked(!isChecked)}>
            <Ionicons
              name={isChecked ? 'checkbox' : 'square-outline'}
              size={20}
              color={colors.primary}
            />
          </Pressable>
          <Text size={16} style={{marginTop: 3, marginLeft: 10}}>
            Remember me
          </Text>
        </View>
        <Pressable onPress={() => router.navigate('/auth/ForgetPassword')}>
          <Text
            size={16}
            font="medium"
            color={theme == 'dark' ? colors.secondary : colors.primary}
            style={{marginTop: 3, marginLeft: 10}}>
            Forgot Password?
          </Text>
        </Pressable>
      </View>
      <Text
        color={colors.gray600}
        font={'thin'}
        size={16}
        style={styles.alreadyAccountText}>
        Don’t have an account?{' '}
        <Text
          size={16}
          color={theme == 'dark' ? colors.secondary : colors.primary}
          style={styles.loginText}
          onPress={() => router.navigate('/auth/Signup')}>
          Sign Up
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
      <View style={{flex: 1, minHeight: heightPixel(15)}} />
      <Button
        isLoading={false}
        title="Login"
        onPress={() => formikRef.current?.handleSubmit()}
        // fullWidth
      />
    </Wrapper>
  );
};

const createStyles = (colors: ThemeColors, theme: string) =>
  StyleSheet.create({
    alreadyAccountText: {
      textAlign: 'center',
      marginTop: heightPixel(5),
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

export default Login;
