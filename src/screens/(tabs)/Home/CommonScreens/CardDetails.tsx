import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const CardDetails = () => {
  const colors = useThemeColor();
  const {type} = useLocalSearchParams();
  const {bottom} = useSafeAreaInsets();

  const [check, setCheck] = useState(false);

  // calendar state
  const [showCalendar, setShowCalendar] = useState(false);

  // committed expiry date
  const [expiryDate, setExpiryDate] = useState<string | null>(null);

  // draft selection (highlighted while calendar is open)
  const [draftDate, setDraftDate] = useState<string | null>(null);

  return (
    <Wrapper scrollable={false}>
      <Header canGoBack title="Add Card Details" />
      <Spacer height={20} />

      <TextInput title="Account Holder Name" placeholder="Full Name" value="" />
      <Spacer height={8} />

      <TextInput title="Card Number" placeholder="**** **** **** " value="" />

      <View style={globalStyles.rowBetween}>
        <TextInput
          title="CVV"
          inputContainerStyle={{width: wp(36)}}
          placeholder="913"
          value={''}
        />

        <TextInput
          title="Expiry Date"
          inputContainerStyle={{width: wp(52)}}
          placeholder="MM/YYYY"
          rightIcon={appIcons.calendar}
          value={expiryDate ? dayjs(expiryDate).format('MM/YYYY') : ''}
          rightIconStyle={{
            tintColor: expiryDate ? colors.pink : colors.field1,
          }}
          inputStyle={{
            color: expiryDate ? colors.pink : colors.field1,
          }}
          editable={false}
          rightIconPress={() => {
            setDraftDate(expiryDate); // preload existing selection
            setShowCalendar(true);
          }}
        />
      </View>

      <Spacer height={20} />

      <View style={[globalStyles.rowCenter]}>
        <Pressable onPress={() => setCheck(!check)}>
          <Ionicons
            name={check ? 'checkbox' : 'square-outline'}
            size={wp(4)}
            color={colors.primary}
          />
        </Pressable>
        <Text
          size={16}
          font={'semiBold'}
          color={colors.gray600}
          style={{marginTop: 3, marginLeft: 10}}>
          Save Card
        </Text>
      </View>

      {/* Calendar modal */}

      <InfiniteScrollCalender
        singleSelection
        visible={showCalendar}
        title="Select Expiry Date"
        markingType="custom"
        markedDates={
          draftDate
            ? {
                [draftDate]: {
                  customStyles: {
                    container: {
                      backgroundColor: colors.secondary,
                    },
                    text: {color: colors.black},
                  },
                },
              }
            : expiryDate
              ? {
                  [expiryDate]: {
                    customStyles: {
                      container: {
                        backgroundColor: colors.secondary,
                        borderRadius: 50,
                      },
                      text: {color: colors.black},
                    },
                  },
                }
              : {}
        }
        onDayPress={day => setDraftDate(day.dateString)} // preview highlight
        onCancel={() => {
          setShowCalendar(false);
          setDraftDate(null);
        }}
        onConfirm={date => {
          if (date) {
            setExpiryDate(date?.startDate); // commit
          }
          setShowCalendar(false);
          setDraftDate(null);
        }}
      />

      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title={'Next'}
        onPress={() => router.back()}
        disabled={false}
      />
    </Wrapper>
  );
};

export default CardDetails;

const styles = StyleSheet.create({
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: 3,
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
  flexible: {},
  regionMap: colors => ({
    width: wp(40),
    height: wp(36),
    borderWidth: 1.5,
    borderColor: colors?.grayLight || '#ccc',
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: colors?.background || '#fff',
  }),
  separator: {
    height: 1,
    marginVertical: heightPixel(15),
  },
});
