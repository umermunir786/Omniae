import React, {useMemo} from 'react';
import {Text as RNText, StyleSheet, View, ViewStyle} from 'react-native';
import {Text} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';

interface QuoteCardProps {
  quote: string;
  author: string;
  backgroundColor?: string;
  textColor?: string;
  quoteSize?: number;
  authorSize?: number;
  quoteWidth?: number;
  authorMarginTop?: number;
  style?: ViewStyle;
  centered?: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = React.memo(
  ({
    quote,
    author,
    backgroundColor,
    textColor,
    quoteSize = 24,
    authorSize = 16,
    quoteWidth, // This prop is not used, consider removing or implementing it.
    authorMarginTop = 15,
    style,
    centered = true,
  }) => {
    const colors = useThemeColor();

    const containerStyle = useMemo(
      (): ViewStyle => ({
        flex: 1,
        backgroundColor: backgroundColor || colors.primary,
        justifyContent: centered ? 'center' : 'flex-start',
        alignItems: 'center',
        paddingHorizontal: wp(7),
        ...style,
      }),
      [backgroundColor, colors.primary, centered, style],
    );

    const finalTextColor = textColor || colors.white;

    return (
      <View style={containerStyle}>
        <Text
          size={quoteSize}
          color={finalTextColor}
          font="medium"
          style={styles.quoteText}>
          “{quote}”
        </Text>
        <RNText
          style={[
            styles.authorText,
            {
              color: finalTextColor,
              fontSize: authorSize,
              marginTop: heightPixel(authorMarginTop),
            },
          ]}>
          {author}
        </RNText>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  quoteText: {
    textAlign: 'left',
  },
  authorText: {
    textAlign: 'center',
  },
});
