import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const TailoredTravelSupport = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');

  const data = [
    {
      id: '1',
      title: "For Besties on a Girls' Trip",
      description:
        "Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      id: '2',
      title: '',
      description:
        '• Lorem Ipsum is simply dummy text of the printing tye\n• Lorem Ipsum is simply dummy text of the printing tye\n• Lorem Ipsum is simply dummy text of the printing tye\n• Lorem Ipsum is simply dummy text of the printing tye\n• Lorem Ipsum is simply dummy text of the printing tye',
    },

    {
      id: '3',
      title: 'For Couples on a Getaway',
      description:
        "Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },

    {
      id: '4',
      title: '',
      description:
        "Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, Hey when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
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
      <Header canGoBack title="Tailored travel support" />
      <Spacer height={20} />

      {/* <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      /> */}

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

export default TailoredTravelSupport;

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
