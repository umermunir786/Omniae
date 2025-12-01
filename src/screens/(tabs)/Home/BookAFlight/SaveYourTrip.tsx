import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const SaveYourTrip = () => {
  const colors = useThemeColor();
  const [showModal, setShowModal] = useState<boolean>(false);
  const [value, setValue] = useState<string>('');
  const [editingItemIndex, setEditingItemIndex] = useState<number | null>(null);
  const [tripName, setTripName] = useState<string>('Enter Trip Name');

  const handleOpenTripNameModal = () => {
    setValue(tripName === 'Enter Trip Name' ? '' : tripName);
    setShowModal(true);
  };

  const handleEditItem = (
    categoryIndex: number,
    itemIndex: number,
    currentValue: string,
  ) => {
    setEditingItemIndex({categoryIndex, itemIndex});
    setValue(currentValue);
    setShowModal(true);
  };

  const handleSaveItem = () => {
    if (editingItemIndex && value.trim()) {
      setPackingData(prev => {
        const updated = [...prev];
        updated[editingItemIndex.categoryIndex].items[
          editingItemIndex.itemIndex
        ] = value.trim();
        return updated;
      });
    } else if (!editingItemIndex) {
      // This is for trip name editing
      setTripName(value.trim() || 'Enter Trip Name');
    }
    setShowModal(false);
    setValue('');
    setEditingItemIndex(null);
  };

  const handleDeleteItem = () => {
    if (editingItemIndex) {
      setPackingData(prev => {
        const updated = [...prev];
        updated[editingItemIndex.categoryIndex].items.splice(
          editingItemIndex.itemIndex,
          1,
        );
        return updated;
      });
    }
    setShowModal(false);
    setValue('');
    setEditingItemIndex(null);
  };

  return (
    <Wrapper scrollable={false}>
      <Header canGoBack title="Save Your Trip" />
      <Spacer height={10} />

      <Text size={16} color={colors.gray600}>
        Lorem ipsum dolor sit amet, consectetur adipis cing elit.
      </Text>
      <Spacer height={10} />
      <View style={globalStyles.flex}>
        <View
          style={[
            {backgroundColor: colors.card, padding: wp(3), borderRadius: 12},
          ]}>
          <View style={[globalStyles.rowBetween, {gap: heightPixel(20)}]}>
            <Text size={16} font="medium">
              {tripName}
            </Text>
            <TouchableOpacity onPress={handleOpenTripNameModal}>
              <Image
                source={appIcons.pencil}
                style={{
                  width: widthPixel(24),
                  height: widthPixel(24),
                  tintColor: colors.primary,
                }}
              />
            </TouchableOpacity>
          </View>
          <Spacer height={10} />
          <View style={[globalStyles.rowBetween, {gap: heightPixel(20)}]}>
            <Text size={14} font="medium" color={colors.primary}>
              <Text size={14} color={colors.gray600} font="thin">
                Melbourne - Dubai /
              </Text>{' '}
              Birmingham Airport
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </View>
          <Spacer height={10} />
          <Text size={14} color={colors.gray600}>
            06 Mar, Mon - 05:10 pm
            <Text size={14} font="semiBold" color={colors.primary}>
              {' '}
              $280(5 Days)
            </Text>
          </Text>
        </View>
      </View>
      <Button
        variant="primary"
        title="Save Name"
        onPress={() => {
          router.back();
          // router.navigate({
          //   pathname: "/(tabs)/Home/BookAFlight/BookATripStatus",
          //   params: {
          //     booked: true,
          //   },
          // });
        }}
      />
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
          setValue('');
          setEditingItemIndex(null);
        }}
        title={editingItemIndex ? 'Edit Item' : 'Enter Trip Name'}
        field={true}
        fieldValue={value}
        onChangeTextField={setValue}
        description={''}
        placeholder={'Trip Name'}
        primaryButton={{
          title: 'Save',
          style: {marginTop: 30},
          onPress: handleSaveItem,
        }}
        variantRed
        secondaryButton={
          editingItemIndex
            ? {
                title: 'Delete Item',
                onPress: handleDeleteItem,
              }
            : undefined
        }
      />
    </Wrapper>
  );
};

export default SaveYourTrip;

const styles = StyleSheet.create({});
