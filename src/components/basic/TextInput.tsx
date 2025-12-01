import React, {useMemo, useState} from 'react';
import {
  Image,
  ImageStyle,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  TextInputProps,
  TextInput as TextInputRN,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface InputFieldProps extends TextInputProps {
  inputStyle?: TextStyle;
  title?: string;
  leftIcon?: any;
  rightIcon?: any;
  rightIconPress?: any;
  rightIconStyle?: ImageStyle;
  containerStyle?: any;
  inputContainerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  multiline?: boolean;
  linear?: boolean; // NEW PROP
  // Formik props
  error?: string;
  touched?: boolean;
  errorStyle?: any;
  errorContainerStyle?: any;
}

const TextInput = (props: InputFieldProps) => {
  const {
    inputStyle,
    title,
    leftIcon,
    rightIcon,
    rightIconPress,
    rightIconStyle,
    containerStyle,
    inputContainerStyle,
    titleStyle = {},
    multiline,
    editable = true,
    linear = false, // default true
    // Formik props
    error,
    touched,
    errorStyle,
    errorContainerStyle,
    ...rest
  } = props;

  const showError = touched && error;
  const colors = useThemeColor();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [inputtWidth, setInputtWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    setInputtWidth(e.nativeEvent.layout.width);
  };

  const InputContent = (
    <View
      style={[
        styles.inputContainer,
        inputContainerStyle,
        showError && styles.inputContainerError,
        {marginTop: linear ? heightPixel(0) : heightPixel(5)},
      ]}
      onLayout={onLayout}>
      {leftIcon && <Image source={leftIcon} style={styles.leftIcon} />}
      <TextInputRN
        style={[styles.input, inputStyle]}
        placeholderTextColor={colors.gray400}
        numberOfLines={multiline ? 6 : 1}
        multiline={multiline}
        editable={editable}
        {...rest}
      />
      {rightIcon && (
        <Pressable
          hitSlop={{left: editable ? 15 : inputtWidth * 0.9}}
          onPress={rightIconPress}>
          <Image
            source={rightIcon}
            style={[styles.rightIcon, rightIconStyle]}
          />
        </Pressable>
      )}
    </View>
  );

  return (
    <View style={[containerStyle]}>
      {title && (
        <Text size={16} font={'semiBold'} style={[styles.title, titleStyle]}>
          {title}
        </Text>
      )}

      {linear ? (
        <LinearGradient
          colors={['#E0C7C6', '#C9A86B', '#153E36']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={{
            borderRadius: heightPixel(18),
            padding: 2,
            marginTop: heightPixel(5),
          }}>
          {InputContent}
        </LinearGradient>
      ) : (
        InputContent
      )}

      {showError && (
        <View style={[styles.errorContainer, errorContainerStyle]}>
          <Text size={14} color={colors?.danger} style={errorStyle}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default React.memo(TextInput);

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    title: {
      marginTop: heightPixel(20),
    },
    inputContainer: {
      height: wp(13),
      width: '100%',
      paddingHorizontal: widthPixel(12),
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.field,
      borderRadius: heightPixel(16),
      alignSelf: 'center',
    },
    inputContainerError: {
      borderWidth: 1,
      borderColor: colors?.danger,
    },
    input: {
      flex: 1,
      marginTop: 3,
      color: colors?.text,
      fontSize: fontPixel(16),
      fontFamily: fonts.regular,
      textAlignVertical: 'center',
      paddingStart: widthPixel(5),
    },
    leftIcon: {
      width: wp(6),
      height: wp(6),
      resizeMode: 'contain',
      marginRight: 4,
    },
    rightIcon: {
      width: widthPixel(24),
      height: heightPixel(24),
      resizeMode: 'contain',
    },
    errorContainer: {
      marginTop: heightPixel(5),
      paddingHorizontal: widthPixel(2),
    },
  });
