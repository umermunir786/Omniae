import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const FlightFilter = () => {
  const colors = useThemeColor();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [selectedAirlineIndex, setSelectedAirlineIndex] = useState<
    number | null
  >(0);

  const [sliderValues, setSliderValues] = useState([100, 250]);
  const {bottom} = useSafeAreaInsets();
  const {theme} = useThemeStore();
  const globalThemeStyles = getThemedGlobalStyles(colors);
  // Custom Marker with Label Above
  const Marker = ({currentValue}) => {
    return (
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
        <View
          style={[
            styles.marker,
            {
              borderColor: colors.primary,
              backgroundColor: theme == 'dark' ? '#3C3C3C' : colors.white,
            },
          ]}
        />
      </View>
    );
  };

  return (
    <>
      <Wrapper scrollable={true}>
        <Header canGoBack title="Filter" />
        <Spacer height={20} />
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
          <View
            style={[globalThemeStyles.spacer, {marginBottom: heightPixel(20)}]}
          />
          <Spacer height={30} />

          <MultiSlider
            min={100}
            max={500}
            step={50}
            values={sliderValues}
            onValuesChange={values => setSliderValues(values)}
            selectedStyle={{
              backgroundColor: colors.primary,
              height: hp(1.3),
              borderRadius: wp(1),
            }}
            unselectedStyle={{
              backgroundColor: theme == 'dark' ? '#3C3C3C' : colors.grayLight,
              height: hp(1.3),
              borderRadius: wp(1),
              borderWidth: wp(0.3),
              borderColor: theme == 'dark' ? '#3C3C3C' : colors.grayLight,
            }}
            containerStyle={{alignSelf: 'center'}}
            customMarker={e => <Marker currentValue={e.currentValue} />}
            allowOverlap={false}
            snapped
            enableLabel={false}
          />
          <Spacer height={20} />
        </View>
        <Spacer height={20} />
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
            Stops
          </Text>
          <View
            style={{
              marginTop: heightPixel(10),
            }}>
            <View
              style={[
                globalThemeStyles.spacer,
                {marginBottom: heightPixel(20)},
              ]}
            />
            {[
              {label: 'Non Stop', value: 'Non Stop'},
              {label: 'One Stop', value: 'One Stop'},
              {label: 'Two Stops', value: 'Two Stops'},
              {label: 'Multiple Stops', value: 'Multiple Stops'},
            ].map((item, index) => {
              return (
                <>
                  <Pressable
                    onPress={() => setSelectedIndex(index)}
                    key={index}
                    style={{
                      // marginHorizontal: 10,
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
                    <Text style={{marginTop: heightPixel(5)}}>
                      {item.label}
                    </Text>
                  </Pressable>
                  {index !== 3 && (
                    <View
                      style={[
                        globalThemeStyles.spacer,
                        {marginVertical: heightPixel(20)},
                      ]}
                    />
                  )}
                </>
              );
            })}
          </View>
        </View>
        <Spacer height={20} />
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
            Airline
          </Text>
          <View
            style={{
              marginTop: heightPixel(10),
            }}>
            <View
              style={[
                globalThemeStyles.spacer,
                {marginBottom: heightPixel(20)},
              ]}
            />
            {[
              {label: 'Qatar Airline', value: 'Qatar Airline'},
              {label: 'British Airline', value: 'British Airline'},
              {label: 'Emirates Airline', value: 'Emirates Airline'},
              {label: 'Etihad Airline', value: 'Etihad Airline'},
              {label: 'Saudi Airline', value: 'Saudi Airline'},
            ].map((item, index) => {
              return (
                <>
                  <Pressable
                    onPress={() => setSelectedAirlineIndex(index)}
                    key={index}
                    style={{
                      // marginHorizontal: 10,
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
                    <Text style={{marginTop: heightPixel(5)}}>
                      {item.label}
                    </Text>
                  </Pressable>
                  {index !== 4 && (
                    <View
                      style={[
                        globalThemeStyles.spacer,
                        {marginVertical: heightPixel(20)},
                      ]}
                    />
                  )}
                </>
              );
            })}
          </View>
        </View>
        <Spacer height={heightPixel(120)} />
      </Wrapper>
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
          isLoading={false}
          title={'Reset'}
          onPress={() => {
            router.back();
            // router.navigate({
            //   pathname: "/(tabs)/Home/BookAFlight/FlightDetails",
            // });
          }}
          disabled={false}
        />
        <Button
          style={{width: wp(44), height: hp(7)}}
          isLoading={false}
          title={'Apply'}
          onPress={() => {
            router.back();
            // router.navigate({
            //   pathname: "/(tabs)/Home/BookAFlight/FlightDetails",
            // });
          }}
          disabled={false}
        />
      </View>
    </>
  );
};

export default FlightFilter;

const styles = StyleSheet.create({
  separator: {
    height: 1,
    marginVertical: heightPixel(20),
  },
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
  markerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerLabel: {
    fontSize: fontPixel(14),
    // fontFamily: FontFamily?.NunitoMedium,

    color: '#fff',
  },
  marker: {
    height: wp(6),
    width: wp(6),
    borderRadius: wp(3),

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
    // fontFamily: FontFamily.NunitoBold,
    color: '#000',
  },
});
