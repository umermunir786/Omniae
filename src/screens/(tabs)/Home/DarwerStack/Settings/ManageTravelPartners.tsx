import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';

const ManageTravelPartners = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  // ✅ Move menuItems into state
  const [menuItems, setMenuItems] = useState([
    {id: 1, title: 'Mother'},
    {id: 2, title: 'Sister'},
    {id: 3, title: 'Sheryl'},
    {id: 4, title: 'Benjamin'},
  ]);

  const [showModal, setShowModal] = useState(false);
  const [value, setValue] = useState('');
  const [editingItemIndex, setEditingItemIndex] = useState<number | null>(null);

  const handlePress = (title: string) => {
    router.push({
      pathname: '/(tabs)/Home/DarwerStack/Settings/PartnerDetails',
      params: {title: title},
    });
  };

  const handleSave = () => {
    if (value.trim() === '') return;

    // ✅ Add new partner
    setMenuItems(prev => [...prev, {id: prev.length + 1, title: value.trim()}]);

    // reset
    setValue('');
    setShowModal(false);
    setEditingItemIndex(null);
  };

  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Manage Travel Partners'} />
      <Spacer height={20} />

      {menuItems.map(item => (
        <Pressable
          key={item.id}
          onPress={() => handlePress(item.title)}
          style={styles(colors).card}>
          <View style={styles(colors).row}>
            <Text size={16} font="medium" style={styles(colors).cardText}>
              {item.title}
            </Text>
          </View>
          <Image
            source={appIcons.chevronRightThin}
            style={styles(colors).chevron}
          />
        </Pressable>
      ))}

      {/* Floating Add Button */}
      <Pressable
        onPress={() => setShowModal(true)}
        style={[
          styles(colors).fab,
          {bottom: bottom + heightPixel(10)}, // safe area padding
        ]}>
        <Image source={appIcons.plus} style={styles(colors).plusIcon} />
      </Pressable>

      {/* Modal */}
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
          setValue('');
          setEditingItemIndex(null);
        }}
        title="Enter Name"
        field={true}
        placeholder="Enter Name"
        fieldValue={value}
        onChangeTextField={setValue}
        description={''}
        primaryButton={{
          title: 'Save',
          style: {marginTop: 30},
          onPress: handleSave,
        }}
        secondaryButton={{
          title: 'Cancel',
          onPress: () => setShowModal(false),
        }}
      />
    </Wrapper>
  );
};

export default ManageTravelPartners;

const styles = (colors: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.field,
      paddingVertical: wp(5),
      paddingHorizontal: wp(4),
      borderRadius: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardText: {
      lineHeight: 24,
    },
    chevron: {
      width: 24,
      height: 24,
      resizeMode: 'contain',
      tintColor: colors.text,
    },
    plusIcon: {
      width: heightPixel(30),
      height: heightPixel(30),
      resizeMode: 'contain',
      tintColor: colors.text,
    },
    fab: {
      height: heightPixel(75),
      width: heightPixel(75),
      borderRadius: heightPixel(37.5),
      backgroundColor: colors.field,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      right: heightPixel(10),
      // ✅ Shadow for iOS
      shadowColor: '#000',
      shadowOffset: {width: 1, height: 4},
      shadowOpacity: 0.25,
      shadowRadius: 20,
      // ✅ Shadow for Android
      elevation: 5,
    },
  });
