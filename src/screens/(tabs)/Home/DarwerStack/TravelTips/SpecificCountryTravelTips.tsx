import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const SpecificCountryTravelTips = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Outfit Planning Tip',
      description:
        'Pack 2–3 interchangeable outfits in neutral tones + 1 statement piece.\nUse the "3x rule": Each top should match 3 bottoms.',
    },
    {
      id: '2',
      title: 'Mom Must-Haves',
      description:
        'If traveling with kids:\n• Diapers, wipes, baby lotion\n• Light blanket + extra outfits\n• Formula/snacks in reusable zip bags\n• Portable white noise machine',
    },

    {
      id: '3',
      title: 'Health & Hygiene Kit',
      description:
        'Keep this in your carry-on:\n• Hand sanitizer, wet wipes\n• Painkillers, band-aids, motion sickness tabs\n• Period care products\n• Face mask, lip balm, sunscreen',
    },
    {
      id: '4',
      title: 'Pack Flight Essentials in a Tote',
      description:
        'Keep this under your seat, not overhead:\n• Baby wipes, diapers, pacifiers\n• Bottle + snacks + sippy cup\n• Small toy/book, blanket, and change of clothes',
    },
  ];

  const renderItem = ({item}: {item: (typeof data)[number]}) => {
    return (
      <>
        {item.title ? (
          <Text size={16} font="semiBold" style={styles.heading}>
            {item.title}
          </Text>
        ) : null}
        {item.description ? (
          <Text
            size={14}
            font="thin"
            style={
              item.description.startsWith('•')
                ? styles.bullet
                : styles.paragraph
            }>
            {item.description}
          </Text>
        ) : null}
      </>
    );
  };

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title="Specific Country Travel Tips"
        titleStyle={{width: '90%'}}
      />
      <Spacer height={20} />

      <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} />
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        style={styles.container}
        renderItem={renderItem}
        ListFooterComponent={<Spacer height={10} />}
      />
    </Wrapper>
  );
};

export default SpecificCountryTravelTips;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  heading: {
    marginBottom: 10,
  },
  paragraph: {
    marginBottom: 10,
    lineHeight: 22,
  },
  bullet: {
    marginBottom: 10,
    lineHeight: 22,
  },
});
