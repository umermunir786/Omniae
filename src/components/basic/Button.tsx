import React from 'react';
import {TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {Flow} from 'react-native-animated-spinkit';
import {fonts} from '@/constants/fonts';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface ButtonProps {
  isLoading?: boolean;
  onPress: () => void;
  title: string;
  disabled?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  width?: number;
  leftIcon?: any;
  titleStyle?: TextStyle;
}

const Button = (props: ButtonProps) => {
  const {
    isLoading = false,
    disabled = false,
    variant = 'primary',
    size = 'medium',
    width = wp(89),
    style,
    onPress,
    title,
    leftIcon,
    titleStyle = {},
    ...rest
  } = props;
  const colors = useThemeColor();
  // Size configurations
  const sizeConfig = {
    small: {
      height: heightPixel(38),
      fontSize: 16,
    },
    medium: {
      height: heightPixel(60),
      fontSize: 16,
    },
    large: {
      height: heightPixel(60),
      fontSize: 20,
    },
  };

  // Variant configurations
  const getVariantStyles = () => {
    const isDisabled = isLoading || disabled;

    switch (variant) {
      case 'primary':
        return {
          backgroundColor: isDisabled ? colors?.gray400 : colors?.primary,
          borderColor: isDisabled ? colors?.gray400 : colors?.primary,
          borderWidth: 0,
          textColor: colors?.white,
        };
      case 'secondary':
        return {
          backgroundColor: isDisabled
            ? colors?.gray400
            : `${colors?.secondary}`,
          borderColor: isDisabled ? colors?.gray400 : colors?.gray300,
          borderWidth: 0,
          textColor: isDisabled ? colors?.gray300 : colors?.black,
        };

      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: isDisabled ? colors?.gray400 : colors?.primary,
          borderWidth: 1,
          textColor: isDisabled ? colors?.gray400 : colors?.primary,
        };
      default:
        return {
          backgroundColor: isDisabled ? colors?.gray400 : colors?.primary,
          borderColor: isDisabled ? colors?.gray400 : colors?.primary,
          borderWidth: 0,
          textColor: colors?.white,
        };
    }
  };

  const currentSize = sizeConfig[size];
  const variantStyles = getVariantStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isLoading || disabled || !onPress}
      style={[
        {
          width: width,
          borderRadius: 50,
          alignSelf: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: widthPixel(150),
          height: currentSize.height,
          backgroundColor: variantStyles.backgroundColor,
          borderColor: variantStyles.borderColor,
          borderWidth: variantStyles.borderWidth,
        },
        style,
      ]}>
      {isLoading ? (
        <Flow color={variantStyles.textColor} size={20} />
      ) : (
        <View
          style={[
            globalStyles.rowBetween,
            {width: '100%', paddingHorizontal: widthPixel(15)},
          ]}>
          <View style={{flex: 1}}>{leftIcon && leftIcon}</View>
          <Text
            font="semiBold"
            size={currentSize.fontSize}
            style={[
              {
                textAlign: 'center',
                color: variantStyles.textColor,
                textTransform: 'capitalize',
                paddingHorizontal: widthPixel(5),
                //  fontFamily:"Proxima-Bold"
              },
              titleStyle,
            ]}>
            {title}
          </Text>
          <View style={{flex: 1}} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Button;
