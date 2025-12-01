import React, {useState} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {TYPE_TRAVELING_DATA} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const TravelingType = () => {
  const colors = useThemeColor();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [popoverVisible, setPopoverVisible] = useState<{
    [key: number]: boolean;
  }>({});
  const [showModal, setShowModal] = useState(false);
  const [travelWithKids, setTravelWithKids] = useState<boolean | null>(null);
  const [numberOfChildren, setNumberOfChildren] = useState('');
  const [agesOfChildren, setAgesOfChildren] = useState('');
  const {bottom} = useSafeAreaInsets();
  const renderItem = ({item, index}: {item: any; index: number}) => {
    const isSelected = selectedIndex === index;

    return (
      <Pressable
        onPress={() => setSelectedIndex(index)}
        style={[
          {
            backgroundColor: colors.card,
            borderRadius: 12,
            paddingHorizontal: widthPixel(16),
            height: heightPixel(48),
            marginBottom: heightPixel(18),
            justifyContent: 'center',
          },
          item?.title == 'Family Trip' &&
            selectedIndex == 2 && {
              backgroundColor: colors.card,
              borderRadius: 12,
              justifyContent: 'center',
              paddingHorizontal: widthPixel(16),
              height: 'auto',
              marginBottom: heightPixel(18),
              paddingTop: heightPixel(14),
              flexDirection: 'column',
            },
        ]}>
        <View
          style={[
            globalStyles.rowCenter,
            {gap: heightPixel(10), alignItems: 'center'},
          ]}>
          <View
            style={[
              styles.circle,
              {
                borderColor: colors.primary,
              },
            ]}>
            {isSelected && (
              <View
                style={[
                  styles.innerCircle,
                  {
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            )}
          </View>

          <Text
            style={{lineHeight: 20}}
            size={14}
            font="thin"
            color={colors.text}>
            {item.title}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <Wrapper scrollable={false}>
      <Header
        canGoBack
        title="Personalized Experience"
        titleStyle={{width: wp(60)}}
      />
      <Spacer height={10} />
      <Text size={16} color={colors.gray600}>
        What type of traveler are you?
      </Text>
      <Spacer height={20} />
      <FlatList
        scrollEnabled
        showsVerticalScrollIndicator={false}
        data={TYPE_TRAVELING_DATA}
        keyExtractor={KeyExtractor}
        renderItem={renderItem}
      />

      {/* <Spacer height={20} /> */}
      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title="Search"
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookATrip/BookATrip',
          });
        }}
        disabled={selectedIndex === null}
      />
    </Wrapper>
  );
};

export default TravelingType;

const styles = StyleSheet.create({
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: widthPixel(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(12),
  },
  infoCircle: {
    padding: widthPixel(4),
  },
  familyTripContainer: {
    marginTop: heightPixel(20),
    paddingTop: heightPixel(16),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  questionText: {
    marginBottom: heightPixel(12),
  },
  optionsContainer: {
    gap: widthPixel(12),
    marginBottom: heightPixel(16),
    justifyContent: 'flex-start',
  },
  optionButton: {
    paddingVertical: heightPixel(10),
    minWidth: widthPixel(60),
    alignItems: 'center',
  },
  inputContainer: {
    marginBottom: heightPixel(8),
  },
});
