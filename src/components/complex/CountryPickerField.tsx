import React, {useState} from 'react';
import {TouchableOpacity, ViewStyle} from 'react-native';
import CountryPicker, {Country} from 'react-native-country-picker-modal';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import TextInput from '../basic/TextInput';

interface CountryPickerFieldProps {
  title?: string;
  placeholder?: string;
  linear?: boolean;
  value?: string;
  onSelect?: (countryName: string) => void;
  leftIcon?: any;
  containerStyle?: ViewStyle;
  [key: string]: any; // for ...props
}

const CountryPickerField: React.FC<CountryPickerFieldProps> = ({
  title,
  placeholder = 'Add Country',
  value,
  onSelect,
  leftIcon,
  containerStyle,
  linear = true,
  ...props
}) => {
  const [isCountryPickerVisible, setIsCountryPickerVisible] =
    useState<boolean>(false);
  const colors = useThemeColor();
  const handleCountrySelect = (country: Country) => {
    if (onSelect) {
      onSelect(country.name || '');
    }
    setIsCountryPickerVisible(false);
  };

  return (
    <>
      <TextInput
        linear={linear}
        title={title}
        placeholder={placeholder}
        rightIcon={appIcons.ChevronDownIcon}
        rightIconPress={() => setIsCountryPickerVisible(true)}
        leftIcon={leftIcon}
        editable={false}
        value={value || ''}
        containerStyle={containerStyle}
        {...props}
      />

      {isCountryPickerVisible && (
        <CountryPicker
          theme={{
            backgroundColor: colors.background,
            onBackgroundTextColor: colors.text,
          }}
          visible={isCountryPickerVisible}
          onClose={() => setIsCountryPickerVisible(false)}
          onSelect={handleCountrySelect}
          withFilter
          withFlag
          withCountryNameButton
          withAlphaFilter
          withCallingCode={false}
          preferredCountries={['US', 'GB', 'CA']}
        />
      )}
    </>
  );
};

export default CountryPickerField;
