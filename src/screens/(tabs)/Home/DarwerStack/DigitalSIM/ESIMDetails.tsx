import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';

const ESIMDetails = () => {
  const colors = useThemeColor();
  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={{}}
      scrollable={true}>
      <Header
        canGoBack
        onBackPress={() =>
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/Home',
          })
        }
        title={'Esim Details'}
        rightIcon={appIcons.download}
        rightIconStyle={{
          height: heightPixel(24),
          width: heightPixel(24),
          tintColor: colors.gray600,
        }}
        onRightPress={() => {}}
      />
      <Spacer height={20} />
      <View style={{flex: 1}}>
        <Text color={colors.gray600} font="thin" size={16}>
          {
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam bibendum fringilla justo a tincidunt. '
          }
        </Text>
        <Spacer height={20} />
        <Text font="medium" size={16}>
          {'Scan the QR Code to activate sim Card'}
        </Text>
        <Spacer height={30} />
        <Image
          source={appImages.qrCode}
          style={{
            height: heightPixel(290),
            width: heightPixel(290),
            alignSelf: 'center',
          }}
        />
      </View>
      <Button
        isLoading={false}
        title="View Details"
        onPress={() => {
          router.push({
            pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/SIMDetails',
            params: {
              type: 'purchased',
            },
          });
        }}
        disabled={false}
        // fullWidth
      />
    </Wrapper>
  );
};

export default ESIMDetails;

const styles = StyleSheet.create({});
