import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
// ⬇️ your custom calendar component
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, widthPixel, wp} from '@/services/responsive';

const CardDetails = () => {
  const colors = useThemeColor();
  const {type} = useLocalSearchParams();
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const {bottom} = useSafeAreaInsets();
  const [destination, setDestination] = useState<boolean>(false);
  const [showGuest, setShowGuest] = useState<boolean>(false);
  const [destinationValue, setDestinationValue] = useState<string>('');
  const [check, setCheck] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleChangeDestination = (text: string) => {
    setDestinationValue(text);
  };

  const toggleSelection = (index: number) => {
    setSelectedIndexes(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index],
    );
  };

  // calendar states
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [tempStartDate, setTempStartDate] = useState(
    dayjs().format('YYYY-MM-DD'),
  );
  const [tempEndDate, setTempEndDate] = useState(dayjs().format('YYYY-MM-DD'));

  return (
    <Wrapper scrollable={false}>
      <Header canGoBack title="Add Card Detailss" />
      <Spacer height={20} />

      <TextInput
        title="Account HPaster Name"
        placeholder="Full Name"
        value=""
      />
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
          value={tempEndDate}
          editable={false}
          rightIconPress={() => {
            setShowStartDatePicker(true);
          }}
        />
      </View>

      <InfiniteScrollCalender
        singleSelection
        visible={showStartDatePicker}
        title="Select Expiry Date"
        onCancel={() => {
          setShowStartDatePicker(false);
          setTempEndDate('');
        }}
        onConfirm={date => {
          // console.log(date);

          setTempEndDate(date?.startDate); // commit

          setShowEndDatePicker(false);
        }}
      />

      <Spacer height={20} />

      <View style={[globalStyles.rowCenter]}>
        <Pressable
          onPress={() => {
            setCheck(!check);
          }}>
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

      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title={'Next'}
        onPress={() => {
          setShowModal(true);
          setTimeout(() => {
            setShowModal(false);
            setTimeout(() => {
              router.navigate({
                pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/ESIMDetails',
              });
            }, 200);
          }, 1000);
        }}
        disabled={false}
      />
      <SuccessModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        title={'Purchased Successfully'}
        message={
          'Morbi porttitor eros blandit, imperdiet lectus et, malesuada odio.'
        }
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
