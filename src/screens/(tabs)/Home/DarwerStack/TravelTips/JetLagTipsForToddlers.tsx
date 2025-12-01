import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const JetLagTipsForToddlers = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Adjust Sleep Gradually Before Departure',
      description:
        'Shift your toddler’s bedtime by 15–30 minutes earlier or later (depending on destination) a few days before flying.',
    },
    {
      id: '2',
      title: 'Use Sunlight to Reset Their Body Clock',
      description:
        'Spend time outdoors during daylight hours at your destination — this helps regulate their internal clock naturally.',
    },

    {
      id: '3',
      title: 'Keep Naps Short on Arrival Day',
      description:
        "Let them nap, but not too long! Wake them after 30–45 minutes so bedtime isn't ruined.",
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
      <Header canGoBack title="Jet lag tips for toddlers" />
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

export default JetLagTipsForToddlers;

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
