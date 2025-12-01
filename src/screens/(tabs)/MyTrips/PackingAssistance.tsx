import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const PackingAssistance = () => {
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  const [check, setCheck] = useState(false);
  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={''} />
      <View style={{flex: 1}}>
        <Spacer height={20} />

        <Text size={16} font="medium">
          Smart Packing, Curated for You
        </Text>
        <Spacer height={20} />

        <Text size={20} font="semiBold" color={colors.theme}>
          Welcome to your personal packing assistant.
        </Text>

        <Spacer height={20} />
        <Text size={16} font="thin" color={colors.gray600}>
          {
            'We’ve created smart, editable packing lists tailored to the type of trip you’re taking, whether you’re traveling with kids, going solo, or off on a dreamy adventure'
          }
        </Text>
        <Spacer height={20} />
        <Image
          source={
            theme === 'dark' ? appIcons.whatToPackDark : appImages.whatToPack
          }
          style={{
            width: widthPixel(300),
            height: heightPixel(275),
            alignSelf: 'center',
          }}
          resizeMode="contain"
        />
        <Spacer height={20} />
        <Text size={16} font="thin" color={colors.gray600}>
          {'Start with a curated list,or build your own from scratch:'}
        </Text>

        <Spacer height={20} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            gap: 5,
            alignItems: 'center',
          }}>
          <Pressable
            onPress={() => {
              setCheck(!check);
            }}>
            <Ionicons
              name={check ? 'checkbox' : 'square-outline'}
              size={20}
              color={colors.primary}
            />
          </Pressable>
          <Text
            style={{lineHeight: 24}}
            size={16}
            font="thin"
            color={'#474747'}>
            {'Don’t show this again'}
          </Text>
        </View>
      </View>
      <Button
        title="Start"
        onPress={() => router.navigate({pathname: '/MyTrips/WhatToPack'})}
      />
    </Wrapper>
  );
};

export default PackingAssistance;

const styles = StyleSheet.create({});
