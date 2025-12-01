import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {EXPERIENCE_LOOKING_FOR_DATA} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const ExperienceLookingFor = () => {
  const colors = useThemeColor();
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const {bottom} = useSafeAreaInsets();

  const toggleSelection = (index: number) => {
    setSelectedIndexes(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index],
    );
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    const isSelected = selectedIndexes.includes(index);

    return (
      <Pressable
        onPress={() => toggleSelection(index)}
        style={[
          {
            backgroundColor: colors.card,
            borderRadius: 12,
            paddingHorizontal: widthPixel(16),
            height: heightPixel(48),
            marginBottom: heightPixel(18),
            alignItems: 'center',
            flexDirection: 'row',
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
                backgroundColor: isSelected ? colors.primary : 'transparent',
              },
            ]}>
            {isSelected && (
              <Image
                source={appIcons.tick}
                style={[styles.innerCircle, {tintColor: colors.white}]}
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
        What type of experience are you looking for?
      </Text>
      <Spacer height={20} />
      <FlatList
        scrollEnabled
        showsVerticalScrollIndicator={false}
        data={EXPERIENCE_LOOKING_FOR_DATA}
        keyExtractor={KeyExtractor}
        contentContainerStyle={{
          paddingBottom: heightPixel(50),
        }}
        renderItem={renderItem}
      />

      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title="Next"
        onPress={() => {
          router.navigate({pathname: '/(tabs)/Home/BookATrip/TravelingType'});
        }}
        disabled={selectedIndexes.length === 0}
      />
    </Wrapper>
  );
};

export default ExperienceLookingFor;

const styles = StyleSheet.create({
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: wp(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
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
