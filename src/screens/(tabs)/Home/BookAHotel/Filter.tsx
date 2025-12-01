import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import dayjs from 'dayjs';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import InfiniteScrollCalender from '@/components/complex/auth/InfiniteScrollCalender';
import {appIcons} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';

const Filter = () => {
  const colors = useThemeColor();
  const themedGlobalStyles = getThemedGlobalStyles(colors);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [selectedAirlineIndex, setSelectedAirlineIndex] = useState<
    number | null
  >(0);
  const [selectedAmenetiesIndex, setSelectedAmenetiesIndex] = useState<
    number | null
  >(0);
  const [customBed, setCustomBed] = useState('');
  const [sliderValues, setSliderValues] = useState([100, 250]);
  const {bottom} = useSafeAreaInsets();

  // --- Date state ---
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [draftEnd, setDraftEnd] = useState<string | null>(null);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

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

  // live preview marking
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

  // Custom Marker for slider
  const Marker = ({currentValue}) => (
    <View style={styles.markerWrapper}>
      <View
        style={{
          height: wp(7),
          width: wp(14),
          borderRadius: wp(1),
          backgroundColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={styles.markerLabel}>${currentValue}</Text>
      </View>
      <View style={[styles.marker, {borderColor: colors.primary}]} />
    </View>
  );

  return (
    <>
      <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title="Filter" />
        <Spacer height={20} />

        {/* Room type */}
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
            {' '}
            Room Type{' '}
          </Text>
          <View style={{}}>
            <View
              style={[
                themedGlobalStyles.spacer,
                {marginBottom: heightPixel(20)},
              ]}
            />
            {[{label: '1 Bed'}, {label: '2 Beds'}, {label: '3 Beds'}].map(
              (item, index) => {
                return (
                  <React.Fragment key={item.label}>
                    <Pressable
                      onPress={() => setSelectedIndex(index)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 10,
                      }}>
                      <View
                        style={[
                          styles.circle,
                          {
                            borderColor: colors.primary,
                            alignItems: 'center',
                            justifyContent: 'center',
                          },
                        ]}>
                        {selectedIndex === index && (
                          <View
                            style={[
                              styles.innerCircle,
                              {backgroundColor: colors.primary},
                            ]}
                          />
                        )}
                      </View>
                      <Text style={{}}> {item.label} </Text>
                    </Pressable>
                    {index !== 2 && (
                      <View
                        style={[
                          themedGlobalStyles.spacer,
                          {marginVertical: heightPixel(20)},
                        ]}
                      />
                    )}
                  </React.Fragment>
                );
              },
            )}
          </View>
          <Spacer height={20} />
          <TextInput
            placeholder="Add Custom"
            onChangeText={setCustomBed}
            value={customBed}
            inputContainerStyle={{backgroundColor: colors.border1}}
          />
        </View>
        <Spacer height={30} />

        {/* Price Range */}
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
            Price Range
          </Text>
          <Spacer height={30} />

          <MultiSlider
            min={100}
            max={500}
            step={50}
            values={sliderValues}
            onValuesChange={setSliderValues}
            selectedStyle={{
              backgroundColor: colors.primary,
              height: hp(1.3),
              borderRadius: wp(1),
            }}
            unselectedStyle={{
              backgroundColor: colors.border1,
              height: hp(1.3),
              borderRadius: wp(1),
              borderWidth: wp(0.3),
              borderColor: colors.border1,
            }}
            containerStyle={{alignSelf: 'center'}}
            customMarker={e => <Marker currentValue={e.currentValue} />}
            allowOverlap={false}
            snapped
            enableLabel={false}
          />
          <Spacer height={20} />
        </View>
        <Spacer height={30} />

        {/* Availability */}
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
            {' '}
            Availability{' '}
          </Text>
          <View style={{marginTop: heightPixel(10)}}>
            <View
              style={[
                themedGlobalStyles.spacer,
                {marginBottom: heightPixel(20)},
              ]}
            />
            {[
              {label: 'Immediate'},
              {label: 'Within 5 days'},
              {label: 'Within 10 days'},
              {label: 'Within 15 days'},
              {label: 'Within 30 days'},
            ].map((item, index) => {
              return (
                <React.Fragment key={item.label}>
                  <Pressable
                    onPress={() => setSelectedAirlineIndex(index)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                    }}>
                    <View
                      style={[
                        styles.circle,
                        {
                          borderColor: colors.primary,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}>
                      {selectedAirlineIndex === index && (
                        <View
                          style={[
                            styles.innerCircle,
                            {backgroundColor: colors.primary},
                          ]}
                        />
                      )}
                    </View>
                    <Text style={{}}> {item.label} </Text>
                  </Pressable>
                  {index !== 4 && (
                    <View
                      style={[
                        themedGlobalStyles.spacer,
                        {marginVertical: heightPixel(20)},
                      ]}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </View>
          <Spacer height={30} />
          <View style={globalStyles.rowBetween}>
            <TextInput
              inputContainerStyle={{
                width: wp(40),
                backgroundColor: colors.border1,
              }}
              placeholder="From"
              rightIcon={appIcons.calendar}
              value={startDate || ''}
              editable={false}
              rightIconPress={() => {
                setDraftStart(startDate);
                setShowStartDatePicker(true);
              }}
              rightIconStyle={{
                tintColor: startDate ? colors.pink : colors.field1,
              }}
              inputStyle={{color: startDate ? colors.pink : colors.field1}}
            />
            <TextInput
              inputContainerStyle={{
                width: wp(40),
                backgroundColor: colors.border1,
              }}
              placeholder="To"
              rightIcon={appIcons.calendar}
              value={endDate || ''}
              editable={false}
              rightIconPress={() => {
                if (startDate) {
                  setDraftEnd(endDate);
                  setShowEndDatePicker(true);
                }
              }}
              disabled={!startDate}
              rightIconStyle={{
                tintColor: endDate ? colors.pink : colors.field1,
              }}
              inputStyle={{color: endDate ? colors.pink : colors.field1}}
            />
          </View>

          <Spacer height={10} />
        </View>

        {/* Start Date Picker */}

        <InfiniteScrollCalender
          visible={showStartDatePicker}
          title="Select date"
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
          }}
        />

        <Spacer height={30} />

        {/* Amenities */}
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
            {' '}
            Amenities{' '}
          </Text>
          <View style={{marginTop: heightPixel(10)}}>
            <View
              style={[
                themedGlobalStyles.spacer,
                {marginBottom: heightPixel(20)},
              ]}
            />
            {[
              {label: 'Swimming Pool'},
              {label: 'Gym'},
              {label: 'Parking'},
              {label: 'Gated Community'},
              {label: 'Front Garden'},
            ].map((item, index) => {
              return (
                <React.Fragment key={item.label}>
                  <Pressable
                    onPress={() => setSelectedAmenetiesIndex(index)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                    }}>
                    <View
                      style={[
                        styles.circle,
                        {
                          borderColor: colors.primary,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}>
                      {selectedAmenetiesIndex === index && (
                        <View
                          style={[
                            styles.innerCircle,
                            {backgroundColor: colors.primary},
                          ]}
                        />
                      )}
                    </View>
                    <Text style={{}}> {item.label} </Text>
                  </Pressable>
                  {index !== 4 && (
                    <View
                      style={[
                        themedGlobalStyles.spacer,
                        {marginVertical: heightPixel(20)},
                      ]}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>
        <Spacer height={heightPixel(120)} />
      </Wrapper>

      {/* Bottom Buttons */}
      <View
        style={[
          globalStyles.rowBetween,
          {
            position: 'absolute',
            bottom: bottom,
            backgroundColor: colors.background,
            alignSelf: 'center',
            width: wp(100),
            padding: wp(3.5),
          },
        ]}>
        <Button
          style={{width: wp(44), height: hp(7)}}
          variant="secondary"
          title="Reset"
          onPress={() => router.back()}
        />
        <Button
          style={{width: wp(44), height: hp(7)}}
          title="Apply"
          onPress={() => router.back()}
        />
      </View>
    </>
  );
};

export default Filter;

const styles = StyleSheet.create({
  separator: {
    height: 1,
    marginVertical: heightPixel(20),
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: widthPixel(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(12),
  },
  markerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerLabel: {
    fontSize: fontPixel(14),
    color: '#fff',
  },
  marker: {
    height: wp(6),
    width: wp(6),
    borderRadius: wp(3),
    backgroundColor: 'white',
    borderWidth: wp(0.8),
    marginBottom: wp(7.5),
    marginTop: wp(3),
  },
  sliderLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: wp(3),
    paddingHorizontal: wp(2),
  },
  rangeLabel: {
    fontSize: fontPixel(16),
    color: '#000',
  },
});
