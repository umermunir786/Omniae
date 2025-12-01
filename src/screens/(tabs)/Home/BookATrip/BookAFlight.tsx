import React, {useMemo, useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import dayjs from 'dayjs';
import {LinearGradient} from 'expo-linear-gradient';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
// calendar
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const BookAFlight = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  const [selectedOption, setSelectedOption] = useState<string>('Flexible');
  const [destination, setDestination] = useState<boolean>(true);
  const [showGuest, setShowGuest] = useState<boolean>(false);
  const [destinationValue, setDestinationValue] = useState<string>('');

  const [guestCounts, setGuestCounts] = useState({
    adults: 1,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const today = dayjs().format('YYYY-MM-DD');

  // committed dates
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  // draft dates for live preview
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [draftEnd, setDraftEnd] = useState<string | null>(null);

  // picker visibility
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  // --- helpers for period marking ---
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

  // live preview marking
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

  const increaseGuestCount = (type: keyof typeof guestCounts) =>
    setGuestCounts(prev => ({...prev, [type]: prev[type] + 1}));

  const decreaseGuestCount = (type: keyof typeof guestCounts) =>
    setGuestCounts(prev => ({
      ...prev,
      [type]: Math.max(type === 'adults' ? 1 : 0, prev[type] - 1),
    }));

  return (
    <>
      <Wrapper scrollable={true}>
        <Header
          canGoBack
          title="Book a Trip"
          keyboardProps={{stickyHeaderIndices: [0]}}
        />
        <Spacer height={20} />

        {/* Destination */}
        <TextInput
          linear
          placeholder="Enter your destination"
          rightIcon={
            destination ? appIcons.ChevronUpIcon : appIcons.ChevronDownIcon
          }
          editable={false}
          value="Where do you want to go?"
          rightIconPress={() => {
            setDestination(!destination);
            setShowGuest(false);
          }}
        />
        <Spacer height={20} />

        {/* Region Options */}
        {destination && (
          <View
            style={{
              borderRadius: 10,
              padding: wp(4),
              backgroundColor: colors.background,
            }}>
            <TextInput
              linear
              placeholder="Search Destination"
              leftIcon={appIcons.magnify}
              value={destinationValue}
              onChangeText={setDestinationValue}
            />
            <Spacer height={20} />
            <View style={globalStyles.rowBetween}>
              {[
                {
                  label: 'I am Flexible',
                  key: 'Flexible',
                  image: appImages.flexibleMap,
                },
                {
                  label: 'Europe',
                  key: 'Europe',
                  image: appIcons.europeRegionMap,
                },
              ].map((item, index) => {
                const isSelected = selectedOption === item.key;
                return (
                  <View key={index} style={styles.flexible}>
                    {isSelected ? (
                      <LinearGradient
                        colors={['#E0C7C6', '#C9A86B', '#153E36']}
                        style={{
                          borderRadius: heightPixel(18),
                          padding: 2,
                          marginTop: heightPixel(5),
                        }}>
                        <TouchableOpacity
                          onPress={() => setSelectedOption(item.key)}>
                          <Image
                            source={item.image}
                            style={styles.regionMap(colors, true)}
                          />
                        </TouchableOpacity>
                      </LinearGradient>
                    ) : (
                      <TouchableOpacity
                        onPress={() => setSelectedOption(item.key)}>
                        <Image
                          source={item.image}
                          style={styles.regionMap(colors, false)}
                        />
                      </TouchableOpacity>
                    )}
                    <Text
                      size={16}
                      style={{textAlign: 'center', marginTop: heightPixel(10)}}>
                      {item.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Date Inputs */}
        <View style={globalStyles.rowBetween}>
          <TextInput
            title="From"
            inputContainerStyle={{width: wp(44)}}
            inputStyle={{color: startDate ? colors.pink : colors.field1}}
            placeholder="From"
            rightIcon={appIcons.calendar}
            rightIconStyle={{
              tintColor: startDate ? colors.pink : colors.field1,
            }}
            value={startDate || ''}
            editable={false}
            rightIconPress={() => setShowStartPicker(true)}
          />
          <TextInput
            title="To"
            inputContainerStyle={{width: wp(44)}}
            inputStyle={{color: endDate ? colors.pink : colors.field1}}
            placeholder="To"
            rightIcon={appIcons.calendar}
            rightIconStyle={{tintColor: endDate ? colors.pink : colors.field1}}
            value={endDate || ''}
            editable={false}
            rightIconPress={() => setShowStartPicker(true)}
          />
        </View>

        {/* Single calendar modal for both dates */}
        <InfiniteScrollCalender
          visible={showStartPicker}
          minDate={today}
          onCancel={() => setShowStartPicker(false)}
          onConfirm={({startDate, endDate}) => {
            if (startDate && endDate) {
              setStartDate(startDate);
              setEndDate(endDate);
            }
            setShowStartPicker(false);
          }}
          onClose={() => setShowStartPicker(false)}
        />

        <Spacer height={10} />

        {/* Guests */}
        <TextInput
          linear
          title="Add Guests"
          placeholder="Dropdown to select"
          editable={false}
          rightIcon={appIcons.ChevronDownThinIcon}
          rightIconPress={() => {
            setShowGuest(!showGuest);
            setDestination(false);
          }}
        />

        {/* Guest counts */}
        {showGuest && (
          <View
            style={{
              marginTop: heightPixel(12),
              backgroundColor: colors.card,
              borderRadius: 10,
              padding: wp(4),
            }}>
            {[
              {
                label: 'Adults',
                sub: 'Ages 13 or above',
                key: 'adults' as const,
              },
              {label: 'Children', sub: 'Ages 2 - 12', key: 'children' as const},
              {label: 'Infants', sub: 'Under 2', key: 'infants' as const},
              {label: 'Pets', sub: '', key: 'pets' as const},
            ].map((item, index) => {
              const count = guestCounts[item.key];
              const minValue = item.key === 'adults' ? 1 : 0;
              return (
                <View key={index} style={{marginTop: heightPixel(8)}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <View>
                      <Text size={14}>{item.label}</Text>
                      {!!item.sub && (
                        <Text size={12} color={colors.gray600}>
                          {item.sub}
                        </Text>
                      )}
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: widthPixel(10),
                      }}>
                      <TouchableOpacity
                        onPress={() => decreaseGuestCount(item.key)}
                        disabled={count <= minValue}>
                        <Image
                          source={appIcons.minusCircle}
                          style={{
                            width: 30,
                            height: 30,
                            opacity: count <= minValue ? 0.3 : 1,
                          }}
                        />
                      </TouchableOpacity>
                      <Text
                        style={{width: widthPixel(22), textAlign: 'center'}}
                        size={16}>
                        {count}
                      </Text>
                      <TouchableOpacity
                        onPress={() => increaseGuestCount(item.key)}>
                        <Image
                          source={appIcons.plusCircle}
                          style={{
                            width: widthPixel(24),
                            height: widthPixel(24),
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  {index !== 3 && (
                    <View
                      style={[
                        styles.separator,
                        {backgroundColor: colors.border1},
                      ]}
                    />
                  )}
                </View>
              );
            })}
          </View>
        )}
        <Spacer height={80} />
      </Wrapper>

      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={false}
        title={showGuest ? 'Apply' : 'Search'}
        onPress={() =>
          !showGuest
            ? router.navigate({
                pathname: '/(tabs)/Home/BookAFlight/FlightDetails',
              })
            : setShowGuest(false)
        }
      />
    </>
  );
};

export default BookAFlight;

const styles = StyleSheet.create({
  flexible: {flex: 1, alignItems: 'center'},
  regionMap: (colors: any, isSelected: boolean) => ({
    width: wp(40),
    height: wp(36),
    borderRadius: heightPixel(16),
    overflow: 'hidden',
  }),
  separator: {
    height: 1,
    marginVertical: heightPixel(15),
  },
});
