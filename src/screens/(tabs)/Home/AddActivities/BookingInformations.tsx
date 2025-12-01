import React, {useEffect, useMemo, useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';

const item: any = {
  title: 'Desert Safari – Dubai',
  subTitle: 'Experience the gPasten dunes with dune ba...',
  price: '$47 night/ person',
  icon: appImages.boating,
  onPress: () => console.log('Help Pressed'),
};

const BookingInformations = () => {
  const colors = useThemeColor();

  const {bottom} = useSafeAreaInsets();
  const globalStylesTheme = getThemedGlobalStyles(colors);
  const {booked} = useLocalSearchParams();
  const {setType} = useAuthStore();

  const [showModal, setShowModal] = useState(false);
  const [bookedModal, setBookedModal] = useState(booked);

  // committed dates
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  // draft dates for live preview
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [draftEnd, setDraftEnd] = useState<string | null>(null);

  // pickers visibility
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const [isDateSelected, setIsDateSelected] = useState(false);
  const [count, setCount] = useState<number>(1);

  useEffect(() => {
    setTimeout(() => {
      setBookedModal(booked == 'true' ? true : false);
    }, 300);
  }, []);

  // build period marking (reusable)
  const buildPeriodMarked = (s: string | null, e: string | null) => {
    const marked: {[key: string]: any} = {};
    if (s && !e) {
      marked[s] = {
        startingDay: true,
        endingDay: true,
        color: colors.secondary,
      };
    }
    if (s && e) {
      const start = dayjs(s);
      const end = dayjs(e);
      const [from, to] = start.isBefore(end) ? [start, end] : [end, start];

      marked[from.format('YYYY-MM-DD')] = {
        startingDay: true,
        color: colors.secondary,
      };
      marked[to.format('YYYY-MM-DD')] = {
        endingDay: true,
        color: colors.secondary,
      };

      let cur = from;
      while (cur.add(1, 'day').isBefore(to, 'day')) {
        cur = cur.add(1, 'day');
        marked[cur.format('YYYY-MM-DD')] = {color: colors.secondary};
      }
    }
    return marked;
  };

  const committedMarked = useMemo(
    () => buildPeriodMarked(startDate, endDate),
    [startDate, endDate, colors],
  );

  const previewMarked = useMemo(() => {
    if (showStartDatePicker) return buildPeriodMarked(draftStart, null);
    if (showEndDatePicker) return buildPeriodMarked(startDate, draftEnd);
    return committedMarked;
  }, [
    showStartDatePicker,
    showEndDatePicker,
    draftStart,
    draftEnd,
    startDate,
    committedMarked,
  ]);

  return (
    <>
      <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title="Booking Information" />
        <Spacer height={20} />
        <CustomCard item={item} rightIcon={false} onPress={() => {}} />
        <Spacer height={20} />

        {/* Date inputs */}
        <View style={globalStyles.rowBetween}>
          <TextInput
            inputContainerStyle={{width: wp(44)}}
            placeholder="From"
            rightIcon={appIcons.calendar}
            value={startDate || ''}
            editable={false}
            inputStyle={{color: startDate ? colors.pink : colors.field1}}
            rightIconPress={() => {
              setDraftStart(startDate);
              setShowStartDatePicker(true);
            }}
            rightIconStyle={{
              tintColor: startDate ? colors.pink : colors.field1,
            }}
          />
          <TextInput
            inputContainerStyle={{width: wp(44)}}
            placeholder="To"
            rightIcon={appIcons.calendar}
            value={endDate || ''}
            editable={false}
            inputStyle={{color: endDate ? colors.pink : colors.field1}}
            rightIconPress={() => {
              setShowEndDatePicker(true);
            }}
            rightIconStyle={{
              tintColor: endDate ? colors.pink : colors.field1,
            }}
          />
        </View>

        <InfiniteScrollCalender
          visible={showStartDatePicker}
          // title="Select start date"
          minDate={dayjs().format('YYYY-MM-DD')}
          onCancel={() => {
            setShowStartDatePicker(false);
            setDraftStart(null);
          }}
          onConfirm={({startDate: start, endDate: end}) => {
            setStartDate(start);

            setEndDate(end);

            setShowStartDatePicker(false);
            setDraftStart(null);
            if (start && end) setIsDateSelected(true);
          }}
        />

        <Spacer height={10} />
        <Text size={16} font="thin">
          From:
          <Text size={16} font="semiBold" color={colors.primary}>
            {' '}
            $30
          </Text>
        </Text>

        <Spacer height={20} />
        {/* Guest Count */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: wp(1.5),
            borderWidth: 1,
            borderColor: '#7A808C52',
            paddingVertical: wp(1.5),
            borderRadius: wp(7),
            alignSelf: 'flex-end',
            paddingHorizontal: wp(3),
            backgroundColor: colors.background,
          }}>
          <Pressable
            disabled={count === 0}
            onPress={() => setCount(prev => Math.max(0, prev - 1))}
            style={{opacity: count === 0 ? 0.4 : 1}}>
            <Image
              resizeMode="cover"
              source={appIcons.minus}
              style={styles.imageMinus}
            />
          </Pressable>
          <Text
            size={16}
            style={{
              paddingHorizontal: wp(2),
              textAlign: 'center',
              width: '12%',
            }}
            font="semiBold">
            {count}
          </Text>
          <Pressable onPress={() => setCount(prev => prev + 1)}>
            <Image
              resizeMode="cover"
              source={appIcons.plus}
              style={styles.imagePlus}
            />
          </Pressable>
        </View>

        <Spacer height={30} />
        {/* Price Details */}
        <View
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            padding: wp(4),
            backgroundColor: colors.card,
            marginHorizontal: wp(0.4),
            borderWidth: 1,
            borderColor: colors.border1,
          }}>
          <Text font="semiBold" size={16}>
            Price Details
          </Text>
          <View style={{marginTop: heightPixel(20)}}>
            {[
              {title: 'Base Fare', price: '$150'},
              {title: 'Discount', price: '$50'},
              {title: 'Taxes', price: '$60'},
              {title: 'Service Fee', price: '$100'},
              {title: 'Total', price: '$360'},
            ].map((item, index) => (
              <View key={index}>
                <Pressable
                  onPress={() => {}}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}>
                  <Text
                    color={colors.gray600}
                    size={16}
                    style={{marginTop: heightPixel(5)}}>
                    {item.title}
                  </Text>
                  <Text
                    font={item.title === 'Total' ? 'semiBold' : 'medium'}
                    size={16}
                    color={
                      item.title === 'Total' ? colors.primary : colors.text
                    }
                    style={{marginTop: heightPixel(5)}}>
                    {item.price}
                  </Text>
                </Pressable>
                {index !== 4 && (
                  <View
                    style={[
                      globalStylesTheme.spacer,
                      {marginVertical: heightPixel(20)},
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
        </View>

        <Spacer height={120} />

        {/* Modals remain unchanged */}
        <DetailModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          title="Protect Your Experiences"
          description={
            'Protect your booked experiences from cancellations, bad weather, or last-minute emergencies.\nAdd a safety net so your fun stays stress-free.'
          }
          primaryButton={{
            title: 'See Benefits',
            onPress: () => {
              setTimeout(() => setShowModal(false), 200);
              setType('activity');
              router.navigate({
                pathname: '/(tabs)/Home/CommonScreens/TravelInsaurance',
                params: {
                  title: 'Protect Your Experience',
                  description:
                    'Flight delays or cancellations? We’ve got you covered.',
                },
              });
            },
          }}
          secondaryButton={{
            title: 'Continue Without Insurance',
            onPress: () => {
              router.navigate({
                pathname: '/(tabs)/Home/CommonScreens/PaymentMethod',
              });
              setType('activity');
              setTimeout(() => setShowModal(false), 200);
            },
          }}
          image={appIcons.protectionExperience}
        />

        <DetailModal
          priority
          visible={bookedModal}
          onClose={() => {}}
          title={'Activity Booked\nSuccessfully!'}
          description={
            'Donec vestibulum, velit sit amet dapibus retrum, elit felis bibendum tellus, euismod elit felis'
          }
          primaryButton={{
            title: 'Go to My Trips',
            onPress: () => {
              router.dismissAll();
              router.navigate('/(tabs)/MyTrips/Home');
            },
          }}
          secondaryButton={{
            title: 'Continue Booking',
            onPress: () => {
              router.dismissAll();
              router.navigate({
                pathname: '/(tabs)/Home/BookAFlight/BookATripStatus',
                params: {hotel: false, booked: false, activity: true},
              });
              setTimeout(() => setBookedModal(false), 100);
            },
          }}
          image={appIcons.activitySuccess}
          imageStyle={{width: 170, height: 150}}
        />
      </Wrapper>

      <Button
        title="Checkout"
        style={{position: 'absolute', bottom: heightPixel(20)+bottom}}
        onPress={() => setShowModal(true)}
      />
    </>
  );
};

export default BookingInformations;

const styles = StyleSheet.create({
  imagePlus: {width: widthPixel(18), height: heightPixel(18)},
  imageMinus: {
    width: widthPixel(18),
    height: heightPixel(18),
    marginHorizontal: wp(0.5),
  },
});
