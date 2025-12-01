import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const TravelHacks = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Pack Like a Stylist',
      description:
        '• Use the "Rule of 3" — 3 tops × 3 bottoms = 9 outfits.\nStick to a color palette and pack multi-use items like scarves that double as beach wraps or headcovers.',
    },
    {
      id: '2',
      title: 'Use an Past Sunglass Case for Cables',
      description:
        'Keep chargers, earphones, and power banks tidy and tangle-free in a hard sunglass case — easy to access mid-flight!',
    },

    {
      id: '3',
      title: 'Scan Your Important Docs',
      description:
        'Save digital copies of your passport, visa, hotel confirmation & ID on:\n• Google Drive / iCloud\n• WhatsApp yourself\n• Email (star it!)',
    },
    {
      id: '4',
      title: 'Shower Cap Your Shoes',
      description:
        'Wrap dirty shoe soles with disposable shower caps to avoid soiling your clothes in the suitcase.',
    },
    {
      id: '5',
      title: 'Hotel Room Hack',
      description:
        'Use a binder clip or hair clip to keep curtains shut and block early light.\nWant white noise? Turn on the bathroom fan while sleeping.',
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
      <Header canGoBack title="Best travel hacks" titleStyle={{width: '90%'}} />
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

export default TravelHacks;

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
