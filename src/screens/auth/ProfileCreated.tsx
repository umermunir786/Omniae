import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Text} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';

const ProfileCreated = () => {
  const colors = useThemeColor();

  useEffect(() => {
    setTimeout(() => {
      router.replace('/auth/AiApproval');
    }, 3000);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text
        size={24}
        color={colors.white}
        font={'medium'}
        style={{width: widthPixel(340)}}>
        “The world is a book, and those who do not travel read only one page."
      </Text>
      <Text
        size={16}
        color={colors.text}
        style={{textAlign: 'center', marginTop: heightPixel(15)}}>
        Saint Augustine
      </Text>
    </View>
  );
};

export default ProfileCreated;

const styles = StyleSheet.create({});
