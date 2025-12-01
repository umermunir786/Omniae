import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Spacer, Text} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';

const PackageCard = ({
  // Package details
  title = 'Bali Bliss Gateaway',
  duration = '3 Days/ 3 Nights',
  price = '$799',
  imageSource = appImages.package,

  // Features
  features = [
    {icon: appIcons.planeOutline, label: 'Flight'},
    {icon: appIcons.villa, label: 'Beach Villa'},
  ],

  // Styling props
  containerStyle,
  imageStyle,
  showPrice = true,
  pricePrefix = 'Price: ',

  // Event handlers
  onPress,
}: any) => {
  const colors = useThemeColor();

  const handlePress = () => {
    if (onPress) {
      onPress({title, duration, price});
    }
  };

  const containerStyles = [
    {
      padding: wp(3),
      borderRadius: 15,
      backgroundColor: colors.card,
    },
    containerStyle,
  ];

  const defaultImageStyle = {
    height: hp(18),
    width: wp(83),
    borderRadius: 12,
    alignSelf: 'center',
  };

  return (
    <Pressable
      style={containerStyles}
      onPress={onPress ? handlePress : undefined}>
      <Image
        source={imageSource}
        resizeMode="cover"
        style={[defaultImageStyle, imageStyle]}
      />

      <Spacer height={hp(1.5)} />

      <Text size={16} font="medium" color={colors.text}>
        {title}
      </Text>

      <Spacer height={hp(0.5)} />

      <Text size={14} color={colors.gray600}>
        {duration}
      </Text>

      {showPrice && (
        <>
          <Spacer height={hp(0.5)} />
          <Text size={14} font="medium" color={colors.primary}>
            {pricePrefix}
            <Text size={14} font="thin" color={colors.text}>
              {price}
            </Text>
          </Text>
        </>
      )}

      <Spacer height={hp(0.5)} />

      {features && features.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: wp(5),
          }}>
          {features.map((feature, index) => (
            <View
              key={index}
              style={[
                globalStyles.rowBetween,
                {
                  alignItems: 'center',
                  gap: wp(1),
                },
              ]}>
              <Image
                source={feature.icon}
                style={{
                  height: hp(2.5),
                  width: hp(2.5),
                  tintColor: colors.text,
                }}
              />
              <Text size={14} font="thin">
                {feature.label}
              </Text>
            </View>
          ))}
        </View>
      )}
    </Pressable>
  );
};

export default PackageCard;

const styles = StyleSheet.create({});
