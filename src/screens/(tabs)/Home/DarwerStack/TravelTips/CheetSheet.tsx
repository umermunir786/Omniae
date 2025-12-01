import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const CheetSheet = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Check-In Like a Pro',
      description:
        'Do online check-in 24 hours before flight\nDownload your boarding pass + airline app\nPrint copies of your passport, visa, and hotel booking (just in case)',
    },
    {
      id: '2',
      title: 'Bag Tag & Travel Documents',
      description:
        'Add name + phone on all bags\nKeep passport + boarding pass + emergency contact in a small zipper pouch',
    },

    {
      id: '3',
      title: 'Security Hacks',
      description:
        'Wear slip-on shoes and avoid metal jewelry\nKeep liquids under 100ml in a zip-lock — all in one pouch for easy removal\nTablets/laptops go in a separate tray',
    },
    {
      id: '4',
      title: "If You're a Mom",
      description:
        'Use the family security lane (many airports offer it) Liquid baby food/formula is usually allowed, but declare it\nBring extra snacks and comfort toys for fussy moments',
    },
    {
      id: '5',
      title: 'Post-Security Essentials',
      description:
        'Fill your water bottle after security\nGrab a snack in case in-flight meals aren’t toddler-friendly\nFind your gate early (but wait nearby only 15 mins before boarding)',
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
        title="Airport Cheat Sheet"
        titleStyle={{width: '90%'}}
      />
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

export default CheetSheet;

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
