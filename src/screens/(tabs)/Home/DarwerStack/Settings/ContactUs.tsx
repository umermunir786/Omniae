import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, wp} from '@/services/responsive';

const ContactUs = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  const contactItems = [
    {
      id: 1,
      icon: appIcons.chatUS,
      title: 'Chat to us',
      desc: 'Our friendly team is here to help.',
      info: 'help@stacy.com',
    },
    {
      id: 2,
      icon: appIcons.phone,
      title: 'Phone',
      desc: 'Lorem ipsum dolor sit amet.',
      info: '+1(555)  000-0000',
    },
  ];
  const socialItems = [
    {
      id: 1,
      icon: appIcons.facebook,
    },
    {
      id: 2,
      icon: appIcons.tweet,
    },
    {
      id: 3,
      icon: appIcons.linkdin,
    },
    {
      id: 4,
      icon: appIcons.global,
    },
  ];

  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Contact Us'} />
      <Spacer height={20} />
      <Text style={{lineHeight: 24}} size={16} color={colors.gray600}>
        {
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna'
        }
      </Text>
      <Spacer height={30} />
      <View style={{flex: 1}}>
        {contactItems.map(item => (
          <View
            key={item.id}
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: wp(3),
              marginBottom: wp(5),
            }}>
            <View
              style={{
                width: heightPixel(48),
                height: heightPixel(48),
                borderWidth: wp(0.2),
                borderRadius: wp(4),
                borderColor: colors.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image
                source={item.icon}
                resizeMode="contain"
                style={{
                  width: heightPixel(24),
                  height: heightPixel(24),
                  tintColor: colors.primary,
                }}
              />
            </View>
            <View>
              <Text
                style={{lineHeight: 24}}
                font="semiBold"
                size={16}
                color={colors.text}>
                {item.title}
              </Text>
              <Text
                style={{lineHeight: 22, marginTop: wp(0.5)}}
                size={14}
                font="thin"
                color={colors.gray600}>
                {item.desc}
              </Text>
              <Text style={{lineHeight: 22}} size={14} font="medium">
                {item.info}
              </Text>
            </View>
          </View>
        ))}
      </View>
      <View
        style={{
          flexDirection: 'row',
          gap: wp(4),
          justifyContent: 'center',
          marginBottom: heightPixel(20),
        }}>
        {socialItems.map((item, index) => (
          <View
            key={index}
            style={{
              width: heightPixel(65),
              height: heightPixel(65),
              borderWidth: wp(0.2),
              borderRadius: wp(4),
              borderColor: colors.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Image
              source={item.icon}
              resizeMode="contain"
              style={{
                width: heightPixel(30),
                height: heightPixel(30),
                tintColor: colors.primary,
              }}
            />
          </View>
        ))}
      </View>
    </Wrapper>
  );
};

export default ContactUs;
