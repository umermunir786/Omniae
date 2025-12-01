import React, {useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {AntDesign} from '@expo/vector-icons';
import {Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';

interface PackingItem {
  id: string;
  category: string;
  items: string[];
}

const customPackItems = [
  {id: '1', title: 'Travelling with Kids', icon: appIcons.kids},
  {id: '2', title: 'Solo Travelling', icon: appIcons.solo},
  {id: '3', title: 'Dummy', icon: appIcons.solo},
];

const WhatToPack = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [showModal, setShowModal] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [selectedPackType, setSelectedPackType] = useState<string>('1');
  const [value, setValue] = useState('');
  const [editingItemIndex, setEditingItemIndex] = useState<{
    categoryIndex: number;
    itemIndex: number;
  } | null>(null);

  const [packingData, setPackingData] = useState<PackingItem[]>([
    {
      id: 'essentials',
      category: 'Essentials:',
      items: [
        'Passport & ID',
        'Boarding Pass Documents',
        'All Other Travel Documents',
        'Copies of Passport, ID, etc.',
        'Wallet & Credit Cards',
        'Reading Glasses & Spare',
      ],
    },
    {
      id: 'clothing',
      category: 'Clothing',
      items: [
        'Socks',
        'Underwear',
        'Dress Shirts',
        'Suits',
        'Evening Jacket or Suit Top',
        'Swim Suits',
      ],
    },
    {
      id: 'electronics',
      category: 'Electronics',
      items: ['Earphones', 'Charger', 'Powerbank', 'Laptop', 'Phone', 'Tablet'],
    },
  ]);

  const toggleItem = (itemKey: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }));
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

  const renderPackingItem = ({
    item,
    category,
    categoryIndex,
    itemIndex,
  }: {
    item: string;
    category: string;
    categoryIndex: number;
    itemIndex: number;
  }) => {
    const itemKey = `${category}-${item}`;
    const isChecked = checkedItems[itemKey] || false;

    return (
      <Pressable
        style={styles.itemContainer}
        onPress={() => toggleItem(itemKey)}>
        <View style={styles.itemContent}>
          <Text size={16} color={colors.text} style={styles.itemText}>
            {item}
          </Text>
          {isChecked ? (
            <AntDesign
              name={'checkcircle'}
              size={20}
              style={{marginRight: widthPixel(7)}}
              color={colors.primary}
            />
          ) : (
            <View style={styles.itemCircle}></View>
          )}
          <Pressable
            onPress={() => handleEditItem(categoryIndex, itemIndex, item)}>
            <Image
              style={{width: 24, height: 24}}
              source={appIcons.pencilThin}
            />
          </Pressable>
        </View>
      </Pressable>
    );
  };

  const renderCategory = ({
    item,
    index,
  }: {
    item: PackingItem;
    index: number;
  }) => (
    <View style={styles.categoryContainer}>
      <View style={globalStyles.rowBetween}>
        <Text size={18} font="semiBold" color={colors.text}>
          {item.category}
        </Text>
        <Text
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/BookAFlight/EssentialsChecklist',
            });
          }}
          size={14}
          font="medium"
          color={colors.primary}>
          +Add
        </Text>
      </View>
      <Spacer height={10} />
      {item.items.map((packItem, itemIndex) => (
        <View key={itemIndex}>
          {renderPackingItem({
            item: packItem,
            category: item.category,
            categoryIndex: index,
            itemIndex: itemIndex,
          })}
          {itemIndex < item.items.length - 1 && (
            <View style={styles.separator} />
          )}
        </View>
      ))}
    </View>
  );

  return (
    <Wrapper>
      <Header canGoBack title="What to Pack" />
      <Spacer height={20} />

      <FlatList
        showsHorizontalScrollIndicator={false}
        data={customPackItems}
        horizontal
        renderItem={({item}) => {
          const isSelected = selectedPackType === item.id;
          return (
            <Pressable
              onPress={() => setSelectedPackType(item.id)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                borderWidth: 1,
                padding: 10,
                borderColor: colors.primary,
                borderRadius: 10,
                marginRight: widthPixel(10),
                backgroundColor: isSelected ? colors.primary : 'transparent',
              }}>
              <Image source={item.icon} style={{height: 19, width: 19}} />

              <Text
                size={14}
                color={isSelected ? colors.white : colors.primary}>
                {' '}
                {item.title}
              </Text>
            </Pressable>
          );
        }}
        keyExtractor={item => item.id}
      />
      <Spacer height={20} />
      <FlatList
        data={packingData}
        keyExtractor={item => item.id}
        renderItem={renderCategory}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <Spacer height={25} />}
      />
      <DetailModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
          setValue('');
          setEditingItemIndex(null);
        }}
        title="Edit Item"
        field={true}
        fieldValue={value}
        onChangeTextField={setValue}
        description={''}
        primaryButton={{
          title: 'Save',
          style: {marginTop: 30},
          onPress: handleSaveItem,
        }}
        variantRed
        secondaryButton={{
          title: 'Delete Item',
          onPress: handleDeleteItem,
        }}
      />
    </Wrapper>
  );
};

export default WhatToPack;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    listContainer: {
      paddingBottom: heightPixel(20),
    },

    itemContainer: {
      paddingVertical: heightPixel(12),
    },
    itemContent: {
      ...globalStyles.rowBetween,
      alignItems: 'center',
    },
    itemText: {
      flex: 1,
      marginRight: widthPixel(10),
    },
    separator: {},
    itemCircle: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.primary,
      marginRight: widthPixel(7),
    },
  });
