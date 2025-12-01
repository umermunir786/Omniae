import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const FlightDetails = () => {
  const colors = useThemeColor();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0); // One Way selection
  const [selectedCabinClassIndex, setSelectedCabinClassIndex] = useState<
    number | null
  >(0); // Cabin Class selection
  const {bottom} = useSafeAreaInsets();
  const globalThemeStyles = getThemedGlobalStyles(colors);
  return (
    <>
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title="Search Flight" />
      <Spacer height={10} />
      <View style={{}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: heightPixel(10),
          }}>
          {[
            {label: 'One Way', value: 'One Way'},
            {label: 'Round Trip', value: 'Round Trip'},
            {label: 'Multi City', value: 'Multi City'},
          ].map((item, index) => {
            return (
              <Pressable
                onPress={() => setSelectedIndex(index)}
                key={index}
                style={[
                  {
                    alignItems: 'center',
                    borderRadius: 10,
                    overflow: 'hidden',
                    padding: wp(3),
                    backgroundColor: colors.background,
                    borderWidth: 1,
                    borderColor: colors.border1,
                  },
                  globalStyles.rowBetween,
                ]}>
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
                <Text
                  font={selectedIndex === index ? 'medium' : 'regular'}
                  style={[
                    {marginTop: heightPixel(5), marginLeft: wp(2)},
                    selectedIndex === index && {color: colors.primary},
                  ]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Spacer height={20} />
      <Text font="semiBold" size={16}>
        Destination
      </Text>
      <View
        style={[
          globalStyles.rowBetween,
          {alignItems: 'center', gap: 10, marginHorizontal: wp(1)},
        ]}>
        <View
          style={[
            {
              flex: 1,
              justifyContent: 'space-between',
              alignSelf: 'stretch',
              marginVertical: heightPixel(40),
              alignItems: 'center',
            },
          ]}>
          <Image
            source={appIcons.fromDot}
            style={{
              width: widthPixel(20.5),
              height: widthPixel(20.5),
            }}
          />
          <View
            style={{
              height: 'auto',
              flex: 1,
              borderStyle: 'dashed',
              borderWidth: 1,
              width: wp(0.05),
              borderColor: colors.border1,
            }}
          />
          <Image
            source={appIcons.pinLocation}
            style={{
              width: widthPixel(20),
              height: widthPixel(20.5),
            }}
          />
        </View>
        <View>
          <TextInput
            title="From"
            inputContainerStyle={{width: wp(76)}}
            placeholder="From"
            value={'MEB (Melbourne)'}
            editable={false}
            titleStyle={{fontFamily: 'Poppins-Medium', fontSize: 14}}
          />

          <TextInput
            title="To"
            inputContainerStyle={{width: wp(76)}}
            placeholder="To"
            value={'MSI (South Aari Atoll)'}
            editable={false}
            titleStyle={{fontFamily: 'Poppins-Medium', fontSize: 14}}
          />
        </View>
        <Image
          source={appIcons.toWay}
          resizeMode="contain"
          style={{
            width: widthPixel(20),
            height: heightPixel(20),
            tintColor: colors.text,
          }}
        />
      </View>
      <Spacer height={15} />
      <View style={[globalThemeStyles.spacer]} />
      <Spacer height={10} />
      <Text font="semiBold" size={16}>
        Departure
      </Text>
      <TextInput
        title="Date"
        placeholder="Dropdown to select"
        editable={false}
        value="Mon, 6 Mar"
        titleStyle={{fontFamily: 'Poppins-SemiBold', fontSize: 14}}
      />
      <TextInput
        linear
        title="Passenger"
        placeholder="Dropdown to select"
        editable={false}
        rightIcon={appIcons.ChevronDownThinIcon}
        rightIconPress={() => {}}
        rightIconStyle={{tintColor: colors.text}}
        value="1 Adult"
        titleStyle={{fontFamily: 'Poppins-SemiBold', fontSize: 14}}
      />
      <Spacer height={10} />
      <View style={[globalThemeStyles.spacer]} />
      <Spacer height={10} />
      <View
        style={{
          borderRadius: 10,
          overflow: 'hidden',
          padding: wp(4),
          backgroundColor: colors.background,
          marginHorizontal: wp(0.4),
          borderWidth: 1,
          borderColor: colors.border1,
        }}>
        <Text font="semiBold" size={16}>
          Cabin Class
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: heightPixel(10),
          }}>
          {[
            {label: 'Economy', value: 'Economy'},
            {label: 'Business', value: 'Business'},
            {label: 'First Class', value: 'First Class'},
          ].map((item, index) => {
            return (
              <Pressable
                onPress={() => setSelectedCabinClassIndex(index)}
                key={index}
                style={{alignItems: 'center', marginHorizontal: 10}}>
                <View
                  style={[
                    styles.circle,
                    {
                      borderColor: colors.primary,
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}>
                  {selectedCabinClassIndex === index && (
                    <View
                      style={[
                        styles.innerCircle,
                        {backgroundColor: colors.primary},
                      ]}
                    />
                  )}
                </View>
                <Text style={{marginTop: heightPixel(5)}}>{item.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Spacer height={20} />
     
    </Wrapper>
    <View style={{paddingBottom: bottom+heightPixel(10), backgroundColor:colors?.background}}>
     <Button

        // isLoading={loader}
        title={'Search'}
        onPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAFlight/FlightSearch',
          });
        }}
      />
      </View>
    </>
  );
};

export default FlightDetails;

const styles = StyleSheet.create({
  separator: {
    height: 1,
    marginVertical: heightPixel(20),
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderWidth: 1,
    borderRadius: widthPixel(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(12),
  },
});
