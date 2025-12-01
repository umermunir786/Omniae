import React, {useRef} from 'react';
import {Image, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';
import Text from './Text';

interface Props {
  value: string;
  onChange: (text: string) => void;
  title?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  titleStyle?: TextStyle;
  error?: string;
  touched?: boolean;
}

const PhoneNumberInput: React.FC<Props> = ({
  value,
  onChange,
  title = 'Phone Number',
  containerStyle,
  inputStyle,
  titleStyle,
  error,
  touched,
}) => {
  const phoneInput = useRef<PhoneInput>(null);
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  const styles = getStyles(colors);

  const showError = touched && error;

  return (
    <View style={[containerStyle]}>
      {title && (
        <Text size={16} font="semiBold" style={[styles.title, titleStyle]}>
          {title}
        </Text>
      )}

      <PhoneInput
        ref={phoneInput}
        defaultValue={value}
        defaultCode="PK"
        layout="first"
        onChangeFormattedText={onChange}
        withDarkTheme={theme === 'dark'}
        withShadow={false}
        containerStyle={[
          styles.phoneContainer,
          showError && styles.phoneContainerError,
        ]}
        renderDropdownImage={
          <Image
            source={appIcons.ChevronDownThinIcon}
            style={{
              tintColor: colors.text,
              height: widthPixel(22),
              width: widthPixel(22),
            }}
          />
        }
        countryPickerButtonStyle={styles.countryPickerButton}
        textContainerStyle={styles.textContainer}
        textInputStyle={[styles.textInput, inputStyle]}
        codeTextStyle={styles.codeText}
        placeholder="Country of Residence"
        textInputProps={{
          placeholderTextColor: colors.gray400,
        }}
      />

      {showError && (
        <View style={styles.errorContainer}>
          <Text size={14} style={styles.errorText}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default React.memo(PhoneNumberInput);

const getStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    title: {
      marginTop: heightPixel(20),
      marginBottom: heightPixel(5),
    },
    phoneContainer: {
      width: '100%',
      height: wp(13),
      borderRadius: heightPixel(16),
      backgroundColor: 'transparent',
    },
    phoneContainerError: {
      borderColor: colors?.danger || 'red',
    },
    textContainer: {
      flex: 1,
      backgroundColor: colors.field,
      borderRadius: heightPixel(16),
      paddingVertical: 0,
    },
    textInput: {
      fontSize: fontPixel(16),
      color: colors.text,
      fontFamily: fonts.regular,
    },
    countryPickerButton: {
      backgroundColor: colors.field,
      borderRadius: heightPixel(16),
      marginRight: 10,
    },
    codeText: {
      fontSize: fontPixel(14),
      color: colors.text,
      fontFamily: fonts.medium,
    },
    errorContainer: {
      marginTop: heightPixel(5),
      paddingHorizontal: widthPixel(2),
    },
    errorText: {
      color: colors?.danger || '#FF0000',
    },
  });
