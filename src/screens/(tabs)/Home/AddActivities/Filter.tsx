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

const Filter = () => {
  const colors = useThemeColor();
  const globalStylesTheme = getThemedGlobalStyles(colors);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [selectedAirlineIndex, setSelectedAirlineIndex] = useState<
    number | null
  >(0);

  const [sliderValues, setSliderValues] = useState([100, 250]);
  const [sliderValues2, setSliderValues2] = useState([100, 250]);
  const {bottom} = useSafeAreaInsets();
  // Custom Marker with Label Above
  const Marker = ({currentValue}:{currentValue:number}) => {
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
            {borderColor: colors.primary, backgroundColor: colors.border1},
          ]}
        />
      </View>
    );
  };

  const RadiusMarker = ({currentValue}:{currentValue:number}) => {
    return (
      <View style={styles.radiusMarkerWrapper}>
        <View
          style={[
            styles.marker,
            {borderColor: colors.primary, backgroundColor: colors.border1},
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
        <Text color={colors.gray500} size={16}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean felis
          sapien, dignissim eget tortor vitae.
        </Text>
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
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text font="semiBold" size={16}>
              Radius
            </Text>
            <Text color="#8E8E93" size={16}>
              0 - 10 km
            </Text>
          </View>
          <View
            style={[globalStylesTheme.spacer, {marginBottom: heightPixel(20)}]}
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
              backgroundColor: colors.border1,
              height: hp(1.3),
              borderRadius: wp(1),
              borderWidth: wp(0.3),
              borderColor: colors.border1,
            }}
            containerStyle={{alignSelf: 'center'}}
            customMarker={e => <RadiusMarker currentValue={e.currentValue} />}
            allowOverlap={false}
            snapped
            enableLabel={false}
          />

          <Spacer height={20} />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: wp(8),
            }}>
            {['1', '5', '10', '15', '20', '25', '30'].map(item => (
              <Text key={item} color="#8E8E93" size={16}>
                {item}
              </Text>
            ))}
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
            Price Range
          </Text>
          <View
            style={[globalStylesTheme.spacer, {marginBottom: heightPixel(20)}]}
          />
          <Spacer height={30} />

          <MultiSlider
            min={100}
            max={500}
            step={50}
            values={sliderValues2}
            onValuesChange={values => setSliderValues2(values)}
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
      </Wrapper>
      <View
        style={[
          globalStyles.rowBetween,
          {
            position: 'absolute',
            bottom: bottom+heightPixel(20),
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
  radiusMarkerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: wp(6),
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
