import React from 'react';
import {TextProps, Text as TextRN, TextStyle} from 'react-native';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel} from '@/services/responsive';

interface AppTextProps extends TextProps {
  font?: 'thin' | 'regular' | 'medium' | 'semiBold' | 'bold';
  size?: number;
  color?: string;
  style?: TextStyle | TextStyle[];
}

const Text: React.FC<AppTextProps> = ({
  font = 'regular',
  size = 14,
  color,
  style,
  children,
  ...rest
}) => {
  let fontFamily = fonts[font];
  const colors = useThemeColor();
  const textStyle: TextStyle = {
    fontFamily,
    fontSize: fontPixel(size),
    color: color ?? colors.text,
  };

  return (
    <TextRN style={[textStyle, style]} {...rest}>
      {children}
    </TextRN>
  );
};

export default Text;
