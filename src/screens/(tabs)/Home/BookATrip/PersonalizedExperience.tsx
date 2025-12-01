import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import Popover from 'react-native-popover-view';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons} from '@/constants/assets';
import {TYPE_TRIP_DATA} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const PersonalizedExperience = () => {
  const colors = useThemeColor();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [popoverVisible, setPopoverVisible] = useState<{
    [key: number]: boolean;
  }>({});
  const [showModal, setShowModal] = useState(false);

  const renderItem = ({item, index}) => {
    const isSelected = selectedIndex === index;

    return (
      <Popover
        statusBarTranslucent
        isVisible={popoverVisible[index] || false}
        onRequestClose={() =>
          setPopoverVisible(prev => ({...prev, [index]: false}))
        }
        popoverStyle={{backgroundColor: colors.pink, borderRadius: wp(2)}}
        from={
          <Pressable
            onPress={() => setSelectedIndex(index)}
            style={[
              globalStyles.rowBetween,
              {
                backgroundColor: colors.card,
                borderRadius: 12,
                paddingHorizontal: widthPixel(16),
                height: heightPixel(52),
                marginBottom: heightPixel(18),
              },
            ]}>
            <View style={[globalStyles.rowCenter, {gap: heightPixel(20)}]}>
              <View
                style={[
                  styles.circle,
                  {
                    borderColor: colors.primary,
                  },
                ]}>
                {isSelected && (
                  <View
                    style={[
                      styles.innerCircle,
                      {
                        backgroundColor: colors.primary,
                      },
                    ]}
                  />
                )}
              </View>

              <Text size={14} font="thin" color={colors.text}>
                {item.title}
              </Text>
            </View>

            <Pressable
              hitSlop={15}
              onPress={() =>
                setPopoverVisible(prev => ({...prev, [index]: true}))
              }
              style={styles.infoCircle}>
              <Image
                source={appIcons.information}
                style={{width: widthPixel(24), height: widthPixel(24)}}
              />
            </Pressable>
          </Pressable>
        }>
        <View
          style={{
            width: wp(93),
            paddingHorizontal: wp(4),
            paddingVertical: wp(2),
          }}>
          <Text size={14} font="bold" color={colors.black}>
            {item?.heading}
          </Text>
          <Text
            size={14}
            font="regular"
            style={{alignItems: 'center'}}
            color={colors.black}>
            {item?.description}
          </Text>
        </View>
      </Popover>
    );
  };

  return (
    <Wrapper scrollable={false}>
      <Header
        canGoBack
        title="Personalized Experience"
        titleStyle={{width: wp(60)}}
      />
      <Spacer height={10} />
      <Text size={16} color={colors.gray600}>
        What type of trip are you planning?
      </Text>
      <Spacer height={20} />
      <FlatList
        data={TYPE_TRIP_DATA}
        keyExtractor={KeyExtractor}
        renderItem={renderItem}
        ListFooterComponent={null}
      />
      <Button
        isLoading={false}
        title="Next"
        onPress={() => {
          router.navigate({pathname: '/(tabs)/Home/BookATrip/TripType'});
        }}
        disabled={
          selectedIndex !== 0 && selectedIndex !== 1 && selectedIndex !== 2
        }
        // fullWidth
      />
      <Button
        isLoading={false}
        variant="secondary"
        title="Skip"
        onPress={() => {
          setShowModal(true);
        }}
        style={{marginTop: heightPixel(18)}}
        // fullWidth
      />
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        title={'Skip Personalized\nExperience'}
        description="Donec vestibulum, velit sit amet dapibus retrum, elit felis bibendum tellus, euismod elit felis "
        primaryButton={{
          title: 'Skip Now',
          onPress: () => {
            setShowModal(false);
            setShowModal(false);
            router.navigate({pathname: '/(tabs)/Home/BookATrip/BookATrip'});
          },
        }}
        secondaryButton={{
          title: 'Skip for all',
          onPress: () => {
            setShowModal(false);
            router.navigate({pathname: '/(tabs)/Home/BookATrip/BookATrip'});
          },
        }}
      />
    </Wrapper>
  );
};

export default PersonalizedExperience;

const styles = StyleSheet.create({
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
  infoCircle: {
    padding: widthPixel(4),
  },
});
