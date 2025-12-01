import React, {useMemo, useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router, useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import CountryPickerField from '@/components/complex/CountryPickerField';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';
import {useAuthStore} from '@/store';
import {useThemeStore} from '@/store/slices/themeSlice';

const activityData = [
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => {},
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.boating,
    onPress: () => {},
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.mountain,
    onPress: () => {},
  },
  {
    title: 'Desert Safari – Dubai',
    subTitle: 'Experience the gPasten dunes with dune ba...',
    price: '$47 night',
    icon: appImages.desert,
    onPress: () => {},
  },
];

const activityData1 = [
  {name: 'Skydiving', image: appIcons.activity_1, onPress: () => {}},
  {name: 'Scuba Diving', image: appIcons.activity_2, onPress: () => {}},
  {name: 'Paragliding', image: appIcons.activity_3, onPress: () => {}},
  {name: 'Jet Skiing', image: appIcons.activity_4, onPress: () => {}},
];

const Activities = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {setType} = useAuthStore();
  const {type} = useLocalSearchParams();
  const {theme} = useThemeStore();

  // committed dates (show in inputs)
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  // draft dates (live preview in modal)
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [draftEnd, setDraftEnd] = useState<string | null>(null);

  // pickers visibility
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const [isDateSelected, setIsDateSelected] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>('');

  const getCurrentData = () => activityData;

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <CustomCard
      key={index}
      item={item}
      rightIcon={false}
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/AddActivities/ActivitiesDetails',
          params: {data: item},
        });
        setType(type);
      }}
      index={index}
    />
  );

  const renderActivityItem = ({item, index}: {item: any; index: number}) => (
    <Pressable
      onPress={() => {
        router.navigate({
          pathname: '/Home/AddActivities/SubActivities',
          params: {activity: item.name},
        });
      }}
      style={{flex: 1, marginRight: wp(4)}}>
      <View
        style={{
          height: hp(10),
          width: hp(10),
          borderRadius: hp(5),
          backgroundColor: colors.card,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Image source={item.image} style={{width: hp(4), height: hp(4)}} />
      </View>
      <Spacer height={5} />
      <Text style={{textAlign: 'center'}} size={12} color={colors.text}>
        {item.name}
      </Text>
    </Pressable>
  );

  // --- helpers for period-style marking ---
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

  // committed view (inputs)
  const committedMarked = useMemo(
    () => buildPeriodMarked(startDate, endDate),
    [startDate, endDate, colors],
  );

  // live preview while modals open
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
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title={'Add Activities'}
        rightIcon={appIcons.trolley}
        rightIconStyle={{
          height: hp(3),
          width: hp(3),
          tintColor: colors.gray600,
        }}
        onRightPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/AddActivities/Cart',
            params: {booked: false},
          });
        }}
      />
      <Spacer height={10} />
      <CountryPickerField
        value={selectedCountry || ''}
        onSelect={selectedCountry => setSelectedCountry(selectedCountry)}
      />

      <Spacer height={20} />

      {!isDateSelected && (
        <Text size={16} font="semiBold">
          Add Dates
        </Text>
      )}
      <Spacer height={10} />
      <View style={globalStyles.rowBetween}>
        <TextInput
          inputContainerStyle={{width: wp(44)}}
          placeholder="From"
          inputStyle={{color: startDate ? colors.pink : colors.field1}}
          rightIcon={appIcons.calendar}
          value={startDate || ''}
          editable={false}
          rightIconPress={() => {
            setShowStartDatePicker(true);
          }}
          rightIconStyle={{
            tintColor: startDate ? colors.pink : colors.field1,
          }}
        />
        <TextInput
          inputContainerStyle={{width: wp(44)}}
          placeholder="To"
          inputStyle={{color: endDate ? colors.pink : colors.field1}}
          rightIcon={appIcons.calendar}
          value={endDate || ''}
          editable={false}
          rightIconPress={() => {
            setShowEndDatePicker(true);
          }}
          rightIconStyle={{
            tintColor: endDate ? colors.pink : colors.field1,
          }}
          disabled={!startDate}
        />
      </View>

      {/* Start Date Picker (modal with confirm/cancel + live preview) */}

      <InfiniteScrollCalender
        visible={showStartDatePicker}
        // title="Select start date"
        minDate={dayjs().format('YYYY-MM-DD')}
        onClose={() => {
          setShowStartDatePicker(false);
          setDraftStart(null); // discard draft
        }}
        onCancel={() => {
          setShowStartDatePicker(false);
          setDraftStart(null); // discard draft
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

      {isDateSelected && (
        <View>
          <Spacer height={20} />
          <TextInput
            linear
            placeholder="Search Activity"
            leftIcon={appIcons.magnify}
            editable={false}
            value=""
          />
          <Spacer height={20} />
          <View style={globalStyles.rowBetween}>
            <Text size={18} font="semiBold" color={colors.text}>
              {'Available Activities'}
            </Text>
            <Text
              onPress={() =>
                router.navigate({
                  pathname: '/(tabs)/Home/AddActivities/AllActivities',
                })
              }
              size={14}
              font="semiBold"
              color={colors.primary}>
              {'See All'}
            </Text>
          </View>
          <Spacer height={20} />
          <FlatList
            horizontal
            data={activityData1}
            renderItem={renderActivityItem}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
          />
          <Spacer height={20} />
          <Text size={16} font="semiBold" color={colors.primary}>
            {'Popular Activities'}
          </Text>
          <FlatList
            data={getCurrentData()}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{flexGrow: 1}}
            nestedScrollEnabled
          />
        </View>
      )}
      {!isDateSelected && (
        <>
          <Spacer height={10} />
          <Text size={16} font="bold" color={colors.gold}>
            Enter dates to see results.
          </Text>
        </>
      )}
    </Wrapper>
  );
};

export default Activities;

const styles = StyleSheet.create({});
