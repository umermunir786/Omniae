import React, {useState} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {TYPE_TRIP_PLANNING_DATA} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const TripType = () => {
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
              paddingBottom: heightPixel(15),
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
        {item?.title == 'Family Trip' && selectedIndex == 2 && (
          <View style={styles.familyTripContainer}>
            <Text
              size={14}
              font="thin"
              color={colors.text}
              style={styles.questionText}>
              Are You Travelling With Kids?
            </Text>

            <View style={[globalStyles.rowCenter, styles.optionsContainer]}>
              <Pressable
                onPress={() => setTravelWithKids(true)}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.primary,
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  },
                ]}>
                <View
                  style={[
                    styles.circle,
                    {
                      borderColor: colors.primary,
                    },
                  ]}>
                  {travelWithKids === true && (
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
                <Text size={14} color={colors.text} font="thin">
                  Yes
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setTravelWithKids(false)}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.primary,
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  },
                ]}>
                <View
                  style={[
                    styles.circle,
                    {
                      borderColor: colors.primary,
                    },
                  ]}>
                  {travelWithKids === false && (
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
                <Text size={14} color={colors.text} font="thin">
                  No
                </Text>
              </Pressable>
            </View>

            {travelWithKids === true && (
              <>
                <TextInput
                  title="How Many Children?"
                  titleStyle={{fontFamily: 'Poppins-Thin', fontSize: 14}}
                  placeholder="1-5"
                  value={numberOfChildren}
                  onChangeText={setNumberOfChildren}
                  keyboardType="default"
                  maxLength={10}
                  style={styles.input}
                  containerStyle={styles.inputContainer}
                />

                <TextInput
                  title="Ages Of Children?"
                  titleStyle={{fontFamily: 'Poppins-Thin', fontSize: 14}}
                  placeholder="12,13"
                  keyboardType="default"
                  maxLength={20}
                  value={agesOfChildren}
                  style={styles.input}
                  onChangeText={setAgesOfChildren}
                  containerStyle={styles.inputContainer}
                />
              </>
            )}
          </View>
        )}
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
        What type of trip are you planning?
      </Text>
      <Spacer height={20} />
      <FlatList
        scrollEnabled
        showsVerticalScrollIndicator={false}
        data={TYPE_TRIP_PLANNING_DATA}
        keyExtractor={KeyExtractor}
        renderItem={renderItem}
      />

      {/* <Spacer height={20} /> */}
      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title="Next"
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookATrip/ExperienceLookingFor',
          });
        }}
        disabled={selectedIndex === null}
      />
    </Wrapper>
  );
};

export default TripType;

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
    paddingTop: heightPixel(16),
  },
  questionText: {
    marginBottom: heightPixel(12),
  },
  optionsContainer: {
    gap: widthPixel(12),

    justifyContent: 'flex-start',
  },
  optionButton: {
    paddingVertical: heightPixel(5),
    minWidth: widthPixel(60),
    alignItems: 'center',
  },
  inputContainer: {},
  input: {
    borderWidth: 1,
    borderRadius: 16,
    width: '100%',
    borderColor: '#9E9E9E',
    paddingHorizontal: widthPixel(16),
    marginLeft: widthPixel(-10),
    height: 45,
    color: 'black',
  },
});
