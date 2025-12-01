import React from 'react';
import {Image, StyleSheet, useColorScheme, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const GetStarted = () => {
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  return (
    <Wrapper
      scrollable={false}
      containerStyle={{
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Spacer height={70} />
      <Image
        source={appIcons.logoGreen}
        style={{
          width: widthPixel(209),
          height: heightPixel(209),
          resizeMode: 'contain',
          alignSelf: 'center',
          tintColor: theme === 'dark' ? colors.white : colors.primary,
        }}
      />
      <Spacer height={20} />
      <Text font="bold" size={32} style={globalStyles.alignSelfCenter}>
        {'Let’s Get Started!'}
      </Text>
      <Spacer height={15} />
      <Text
        color={colors.gray600}
        size={18}
        style={globalStyles.alignSelfCenter}>
        {'Let’s dive into your account.'}
      </Text>
      <Spacer height={25} />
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
      <Spacer height={20} />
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
      <Spacer height={20} />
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
      <Spacer height={40} />
      <Button
        isLoading={false}
        title="Login with Email"
        onPress={() => router.navigate('/auth/Login')}
        // fullWidth
      />
      <Spacer height={20} />
      <Button
        variant="secondary"
        isLoading={false}
        title="Sign Up"
        onPress={() => router.navigate('/auth/Signup')}
        // fullWidth
      />
      <Spacer height={40} />
      <View style={[globalStyles.justifyContentCenter, {flexDirection: 'row'}]}>
        <Text
          onPress={() =>
            router.navigate({
              pathname: '/main/PrivacyPolicy',
            })
          }
          color={colors.gray600}
          style={globalStyles.alignSelfCenter}>
          {'Privacy Policy  .  '}
        </Text>
        <Text
          onPress={() => {
            router.navigate({
              pathname: '/main/TermsOfServices',
            });
          }}
          color={colors.gray600}
          style={globalStyles.alignSelfCenter}>
          {'Terms of Service'}
        </Text>
      </View>
    </Wrapper>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  socialImage: {
    height: widthPixel(28),
    width: widthPixel(28),
    resizeMode: 'contain',
  },
});
