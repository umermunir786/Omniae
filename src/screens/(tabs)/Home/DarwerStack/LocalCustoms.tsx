import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';

const LocalCustoms = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');
  return (
    <Wrapper
      keyboardProps={{stickyHeaderIndices: [0]}}
      containerStyle={{}}
      scrollable={true}>
      <Header
        canGoBack
        title="Common Local Customs"
        titleStyle={{width: '90%'}}
      />

      <Spacer height={20} />

      <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Cleanliness is Sacred'}
      </Text>
      <Spacer height={10} />
      <Text style={{lineHeight: 22}} size={14} color={colors.gray600}>
        {
          'You must remove shoes before entering homes, ryokans (inns), and some restaurants or temples.\nYou might be given indoor slippers — and separate toilet slippers!\nSuggestion: “✨ Day 1: Don’t forget socks — you’ll be taking shoes off at the tea ceremony!”'
        }
      </Text>

      <Spacer height={20} />

      <Text style={{}} font="semiBold" size={16}>
        {'Bowing is a Sign of Respect'}
      </Text>
      <Spacer height={10} />
      <Text style={{}} size={14} color={colors.gray600}>
        {
          '• Bow instead of shaking hands.\n• Deeper bows show more respect (e.g., when greeting elders or at temples).'
        }
      </Text>
      <Spacer height={20} />
      <Text style={{}} font="semiBold" size={16}>
        {'Cash is Still King'}
      </Text>
      <Spacer height={10} />
      <Text style={{}} size={14} color={colors.gray600}>
        {
          '• While cards are accepted in cities, many places still\n• prefer cash — especially in rural towns or Paster restaurants.\n• Tip: “Bring a coin pouch for vending machines and shrine donations 🪙.”'
        }
      </Text>
    </Wrapper>
  );
};

export default LocalCustoms;

const styles = StyleSheet.create({});
