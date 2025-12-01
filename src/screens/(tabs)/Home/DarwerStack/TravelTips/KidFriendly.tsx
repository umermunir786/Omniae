import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const KidFriendly = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: 'Choose Tours with Hands-On Activities',
      description:
        'Kids love doing, not just seeing! Look for:\n• Cooking classes where they can shape dough or decorate treats\n• Animal farms, aquariums, or petting zoos\n• Pottery/painting workshops or nature scavenger hunts',
    },
    {
      id: '2',
      title: 'Opt for Half-Day Tours',
      description:
        'Full-day tours often exhaust kids. Choose:\n• Morning tours ending by 1 PM\n• Tours with flexible breaks or shaded stops\n• Attractions near your hotel for nap-friendly returns',
    },

    {
      id: '3',
      title: 'Include Fun Stops in the Itinerary',
      description:
        'Even if you’re visiting museums or cultural sites, mix in:\n• Ice cream parlors\n• Playgrounds or interactive exhibits\n• Short beach breaks or fountains to run around',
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
        title="Kid-friendly tour suggestions"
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

export default KidFriendly;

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
