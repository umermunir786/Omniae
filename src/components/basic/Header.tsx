import React from 'react';
import {
  Image,
  ImageStyle,
  ImageURISource,
  Platform,
  Pressable,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel} from '@/services/responsive';
import Text from './Text';

interface HeaderProps {
  // Navigation props
  canGoBack?: boolean;
  onBackPress?: () => void;
  backIcon?: ImageURISource;
  hideBackButton?: boolean;

  // Title props
  title?: string;
  titleComponent?: React.ReactNode;
  titleAlign?: 'left' | 'center' | 'right';

  // Action props
  rightComponent?: React.ReactNode;
  leftComponent?: React.ReactNode;
  onRightPress?: () => void;
  rightIcon?: ImageURISource;
  rightText?: string;

  // Styling props
  containerStyle?: ViewStyle | ViewStyle[];
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  backIconStyle?: ImageStyle;
  rightIconStyle?: ImageStyle;
  rightTextStyle?: TextStyle;

  // Layout props
  height?: number;
  showShadow?: boolean;
  borderBottomWidth?: number;
  borderBottomColor?: string;

  // Spacing props
  paddingHorizontal?: number;
  paddingVertical?: number;
  marginTop?: number;
}

const Header = ({
  // Navigation props
  canGoBack = false,
  onBackPress,
  backIcon = appIcons?.BackIcon,
  hideBackButton = false,

  // Title props
  title = '',
  titleComponent,
  titleAlign = 'center',

  // Action props
  rightComponent,
  leftComponent,
  onRightPress,
  rightIcon,
  rightText,

  // Styling props
  containerStyle,
  titleStyle = {},
  subtitleStyle,
  backIconStyle,
  rightIconStyle,
  rightTextStyle = {},

  // Layout props
  // height = Platform.OS === "ios" ? heightPixel(50) : heightPixel(50),
  showShadow = false,
  borderBottomWidth,
}: HeaderProps) => {
  const navigation = useNavigation();
  const colors = useThemeColor();
  const styles = styless(colors);

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const handleRightPress = () => {
    if (onRightPress) {
      onRightPress();
    }
  };

  const getTitleAlignment = () => {
    switch (titleAlign) {
      case 'left':
        return 'flex-start';
      case 'right':
        return 'flex-end';
      default:
        return 'center';
    }
  };

  const shadowStyle = showShadow
    ? Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        android: {
          elevation: 8,
        },
      })
    : {};

  const borderStyle = borderBottomWidth
    ? {
        borderBottomWidth,
        borderBottomColor: colors.border || '#E0E0E0',
      }
    : {};

  return (
    <View
      collapsable={false}
      pointerEvents="box-none"
      style={[
        styles.headerContainer,
        {
          ...shadowStyle,
          ...borderStyle,
        },
        containerStyle,
      ]}>
      {/* Left Section */}
      <View pointerEvents="box-none" style={styles.leftSection}>
        {leftComponent ||
          (canGoBack && !hideBackButton && (
            <Pressable
              pointerEvents="box-none"
              style={[styles.backButton, styles.actionButton]}
              onPress={handleBack}
              hitSlop={30}>
              <Image
                source={backIcon}
                style={[styles.backIcon, backIconStyle]}
              />
            </Pressable>
          ))}
      </View>

      {/* Center Section */}
      <View
        style={[styles.centerSection, {justifyContent: getTitleAlignment()}]}>
        {titleComponent || (
          <View style={styles.titleContainer}>
            {title ? (
              <Text
                size={18}
                font="medium"
                style={[styles.title, titleStyle]}
                numberOfLines={1}>
                {title}
              </Text>
            ) : null}
          </View>
        )}
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        {rightComponent ||
          ((rightIcon || rightText) && (
            <Pressable
              style={[styles.rightButton, styles.actionButton]}
              onPress={handleRightPress}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              {rightIcon && (
                <Image
                  source={rightIcon}
                  style={[styles.rightIcon, rightIconStyle]}
                />
              )}
              {rightText && (
                <Text style={[styles.rightText, rightTextStyle]}>
                  {rightText}
                </Text>
              )}
            </Pressable>
          ))}
      </View>
    </View>
  );
};

const styless = (colors: ThemeColors) =>
  StyleSheet.create({
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: heightPixel(10),
      overflow: 'visible',
      backgroundColor: colors.background,
      zIndex: 111,
    },
    leftSection: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    centerSection: {
      flex: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightSection: {
      flex: 1,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    titleContainer: {
      alignItems: 'center',
    },
    actionButton: {
      borderRadius: heightPixel(4),
    },
    backButton: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: widthPixel(2.5),
    },
    backIcon: {
      height: heightPixel(28),
      width: heightPixel(28),
      resizeMode: 'contain',

      tintColor: colors.text,
    },
    rightButton: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    rightIcon: {
      height: heightPixel(20),
      width: heightPixel(20),
      resizeMode: 'contain',
    },
    rightText: {
      color: colors.primary,
      fontSize: fontPixel(16),
      marginLeft: widthPixel(4),
    },
    title: {
      textAlign: 'center',
    },
  });

export default Header;
