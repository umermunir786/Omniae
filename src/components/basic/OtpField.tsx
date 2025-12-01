import React from 'react';
import {StyleSheet, View} from 'react-native';
import {CodeField, Cursor} from 'react-native-confirmation-code-field';
//@ts-ignore
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';
import Text from './Text';

interface OtpFieldProps {
  otp: string;
  setOtp: (otp: string) => void;
}

const OtpField = (props: OtpFieldProps) => {
  const {otp, setOtp} = props;
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  const styles = createStyles(colors, theme);
  return (
    <CodeField
      rootStyle={styles.codeFieldRoot}
      keyboardType="number-pad"
      renderCell={({index, symbol, isFocused}) => (
        <View
          key={index}
          style={[
            styles.cellContainer,
            isFocused && styles.focusedCell,
            isFocused && {
              backgroundColor:
                theme === 'dark' ? colors.primary : `${colors.primary}1A`,
            },
          ]}>
          <Text size={24} font="semiBold" style={styles.cell}>
            {symbol || (isFocused ? <Cursor /> : '')}
          </Text>
        </View>
      )}
      cellCount={4}
      value={otp}
      onChangeText={setOtp}
    />
  );
};

export default OtpField;

const createStyles = (colors: ThemeColors, theme: ThemeColors) =>
  StyleSheet.create({
    codeFieldRoot: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '90%',
      alignSelf: 'center',
    },
    cellContainer: {
      width: widthPixel(82),
      height: heightPixel(64),
      backgroundColor: colors.field,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    focusedCell: {
      backgroundColor: `${colors.primary}10`,
      borderColor: theme === 'dark' ? colors.secondary : colors.primary,
      borderWidth: 1,
    },
    cell: {
      textAlign: 'center',
    },
  });
