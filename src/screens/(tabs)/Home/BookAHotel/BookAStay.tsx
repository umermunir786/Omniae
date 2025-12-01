import React, {useMemo, useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router, useLocalSearchParams} from 'expo-router';
import {
  CustomTopTabs,
  Header,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';

// Tabs
const tabs = [
  {label: 'Hotel', value: 'hotel'},
  {label: 'Property', value: 'property'},
  {label: 'Hostel', value: 'hostel'},
];

// Mock data
const hotelData = [
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Help Pressed'),
  },
];

const propertyData = [
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet',
    price: '$547 night',
    icon: appImages.property1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$547 night',
    icon: appImages.property2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.property3,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.property1,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.property2,
    onPress: () => console.log('Help Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.property3,
    onPress: () => console.log('Help Pressed'),
  },
];

const hostelData = [
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum...',
    price: '$247 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Profile Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum...',
    price: '$147 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Notifications Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$327 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Settings Pressed'),
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$197 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Help Pressed'),
  },
];

const BookAStay = () => {
  const colors = useThemeColor();
  const {setType} = useAuthStore();
  const {type} = useLocalSearchParams();

  const [activeTab, setActiveTab] = useState('hotel');
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  // committed dates (inputs)
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  // draft dates for live preview
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [draftEnd, setDraftEnd] = useState<string | null>(null);

  // picker visibility
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const [isDateSelected, setIsDateSelected] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const getCurrentData = () => {
    if (activeTab === 'hotel') return hotelData;
    if (activeTab === 'property') return propertyData;
    return hostelData;
  };

  const getCurrentTabLabel = () => {
    if (activeTab === 'hotel') return 'Hotels';
    if (activeTab === 'property') return 'Properties';
    return 'Hostels';
  };

  // --- Period marking helper ---
  const buildPeriodMarked = (
    rangeStart: string | null,
    rangeEnd: string | null,
  ) => {
    const marked: {[key: string]: any} = {};
    if (!rangeStart && !rangeEnd) return marked;

    if (rangeStart && !rangeEnd) {
      marked[rangeStart] = {
        startingDay: true,
        endingDay: true,
        color: colors.secondary,
        textColor: colors.black,
      };
      return marked;
    }

    if (rangeStart && rangeEnd) {
      const s = dayjs(rangeStart);
      const e = dayjs(rangeEnd);
      const [start, end] = s.isBefore(e) ? [s, e] : [e, s];

      marked[start.format('YYYY-MM-DD')] = {
        startingDay: true,
        color: colors.secondary,
        textColor: colors.black,
      };
      marked[end.format('YYYY-MM-DD')] = {
        endingDay: true,
        color: colors.secondary,
        textColor: colors.black,
      };

      let cur = start;
      while (cur.add(1, 'day').isBefore(end, 'day')) {
        cur = cur.add(1, 'day');
        marked[cur.format('YYYY-MM-DD')] = {
          color: colors.secondary,
          textColor: colors.black,
        };
      }
    }
    return marked;
  };

  // committed marking
  const committedMarked = useMemo(
    () => buildPeriodMarked(startDate, endDate),
    [startDate, endDate, colors],
  );

  // live preview while picker open
  const previewMarked = useMemo(() => {
    if (showStartPicker) return buildPeriodMarked(draftStart, null);
    if (showEndPicker) return buildPeriodMarked(startDate, draftEnd);
    return committedMarked;
  }, [
    showStartPicker,
    showEndPicker,
    draftStart,
    draftEnd,
    startDate,
    committedMarked,
  ]);

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <CustomCard
      key={index}
      item={item}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/BookAHotel/HotelDetails',
          params: {data: item, type: activeTab},
        });
        setType(type);
      }}
      index={index}
    />
  );

  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title={
          activeTab === 'hotel'
            ? 'Book a Stay'
            : activeTab === 'property'
              ? 'Select Property'
              : 'Select Hostel'
        }
      />
      <Spacer height={10} />

      {/* Date pickers */}
      {!isDateSelected && (
        <>
          <Text size={16} font="semiBold">
            Add Dates
          </Text>
          <Spacer height={10} />
          <View style={globalStyles.rowBetween}>
            <TextInput
              inputContainerStyle={{width: wp(38)}}
              placeholder="From"
              inputStyle={{color: startDate ? colors.pink : colors.field1}}
              rightIconStyle={{
                tintColor: startDate ? colors.pink : colors.field1,
              }}
              rightIcon={appIcons.calendar}
              value={startDate ? dayjs(startDate).format('DD MMM YYYY') : ''}
              editable={false}
              rightIconPress={() => setShowCalendar(true)}
            />
            <TextInput
              inputContainerStyle={{width: wp(38)}}
              placeholder="To"
              inputStyle={{color: endDate ? colors.pink : colors.field1}}
              rightIconStyle={{
                tintColor: endDate ? colors.pink : colors.field1,
              }}
              rightIcon={appIcons.calendar}
              value={endDate ? dayjs(endDate).format('DD MMM YYYY') : ''}
              editable={false}
              rightIconPress={() => setShowCalendar(true)}
              disabled={!startDate}
            />
            <Pressable
              style={{
                width: wp(13),
                height: wp(12.8),
                borderRadius: heightPixel(16),
                marginTop: wp(1),
                backgroundColor: startDate ? colors.gold : colors.field1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              disabled={!startDate}
              onPress={() => {
                if (startDate) {
                  setIsDateSelected(true);
                }
              }}>
              <Image
                style={{width: wp(7), height: wp(7), tintColor: colors.white}}
                source={appIcons.magnify}
              />
            </Pressable>
          </View>
        </>
      )}

      {isDateSelected && (
        <TextInput
          linear
          placeholder="Find your perfect stay"
          rightIcon={appIcons.filter}
          leftIcon={appIcons.magnify}
          editable={false}
          value=""
          rightIconPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAHotel/Filter',
            });
            setType(type);
          }}
        />
      )}

      {/* Infinite Scroll Calendar */}
      <InfiniteScrollCalender
        visible={showCalendar}
        onClose={() => setShowCalendar(false)}
        onCancel={() => setShowCalendar(false)}
        onConfirm={({startDate: start, endDate: end}) => {
          setStartDate(start);
          setEndDate(end);
          setShowCalendar(false);
          // if (start && end) setIsDateSelected(true);
        }}
        minDate={today}
      />

      <Spacer height={20} />

      {/* Tabs */}
      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <Spacer height={20} />

      {isDateSelected ? (
        <>
          <Text size={16} font="semiBold" color={colors.primary}>
            {getCurrentData().length} {getCurrentTabLabel()}
          </Text>
          <FlatList
            data={getCurrentData()}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{flexGrow: 1}}
          />
        </>
      ) : (
        <Text
          style={{alignSelf: 'center', marginTop: hp(30)}}
          size={16}
          font="bold"
          color={colors.gold}>
          {`${startDate ? 'No results displayed yet (since the user\nhas not clicked “Search”)' : 'Enter dates to see results.'}`}
        </Text>
      )}
    </Wrapper>
  );
};

export default BookAStay;

const styles = StyleSheet.create({});
