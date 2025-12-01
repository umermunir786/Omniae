import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const AirLineTips = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Check Airline Policies for Moms & Kids',
      description:
        'Every airline is different! Look for:\n• Free stroller check-in\n• Pre-boarding for families\n• Infant baggage allowance\n• In-flight baby bassinets (usually for long-haul flights)',
    },
    {
      id: '2',
      title: 'Pre-select Seats Wisely',
      description:
        'Book aisle seats for easy diaper runs or a row near the front for quicker exit.\nTip: Some airlines allow free seat selection for moms — call their helpline!',
    },

    {
      id: '3',
      title: 'Use Family/Assistance Counters',
      description:
        'Many airports offer dedicated family check-in or fast-track security lanes — just ask!',
    },
    {
      id: '4',
      title: 'Pack Flight Essentials in a Tote',
      description:
        'Keep this under your seat, not overhead:\n• Baby wipes, diapers, pacifiers\n• Bottle + snacks + sippy cup\n• Small toy/book, blanket, and change of clothes',
    },
    {
      id: '5',
      title: 'Download Everything Early',
      description:
        'Most airport Wi-Fi is slow. Download:\n• Cartoons, white noise, lullabies\n• Airline app with boarding pass\n• Airport map and lounge info',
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
      <Header canGoBack title="Airline/airport tips" />
      <Spacer height={20} />

      {/* <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} /> */}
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

export default AirLineTips;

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
