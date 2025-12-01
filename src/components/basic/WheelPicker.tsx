import React, {useRef} from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import {fontPixel} from '@/services/responsive';
import Text from './Text';

const ITEM_SIZE = 50;
const VISIBLE_ITEMS = 7;

interface WheelPickerProps {
  data: number[];
  selectedValue: number;
  onValueChange: (value: number) => void;
  horizontal?: boolean;
}

const WheelPicker: React.FC<WheelPickerProps> = ({
  data,
  selectedValue,
  onValueChange,
  horizontal = false,
}) => {
  const listRef = useRef<FlatList>(null);

  const scrollToIndex = (index: number) => {
    listRef.current?.scrollToOffset({
      offset: index * ITEM_SIZE,
      animated: true,
    });
  };

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = horizontal
      ? event.nativeEvent.contentOffset.x
      : event.nativeEvent.contentOffset.y;

    const index = Math.round(offset / ITEM_SIZE);
    onValueChange(data[index]);
  };

  const contentPadding = (ITEM_SIZE * (VISIBLE_ITEMS - 1)) / 2;

  return (
    <View
      style={[
        styles.container,
        horizontal
          ? {width: ITEM_SIZE * VISIBLE_ITEMS, height: ITEM_SIZE}
          : {height: ITEM_SIZE * VISIBLE_ITEMS},
      ]}>
      <View
        style={[
          styles.selectorOverlay,
          horizontal
            ? {
                top: ITEM_SIZE / 5,
                bottom: 0,
                left: ITEM_SIZE * 3,
                width: ITEM_SIZE,
                borderLeftWidth: 4,
                borderRightWidth: 4,
                borderTopWidth: 0,
                borderBottomWidth: 0,
                height: ITEM_SIZE / 1.5,
                alignSelf: 'center',
              }
            : {},
        ]}
      />
      <FlatList
        horizontal={horizontal}
        ref={listRef}
        data={data}
        keyExtractor={item => item.toString()}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_SIZE}
        decelerationRate="fast"
        onMomentumScrollEnd={handleScrollEnd}
        contentContainerStyle={
          horizontal
            ? {paddingHorizontal: contentPadding}
            : {paddingVertical: contentPadding}
        }
        getItemLayout={(_, index) => ({
          length: ITEM_SIZE,
          offset: ITEM_SIZE * index,
          index,
        })}
        initialScrollIndex={data.indexOf(selectedValue)}
        renderItem={({item}) => (
          <View
            style={[
              horizontal
                ? {
                    width: ITEM_SIZE,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }
                : styles.item,
              item === selectedValue && styles.selectedItem,
            ]}>
            <Text
              style={[
                styles.itemText,
                item === selectedValue
                  ? styles.selectedText
                  : styles.unselectedText,
              ]}>
              {item}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default WheelPicker;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  item: {
    height: ITEM_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedItem: {},
  itemText: {
    fontSize: fontPixel(20),
  },
  selectedText: {
    color: '#000',
  },
  unselectedText: {
    color: '#aaa',
  },
  selectorOverlay: {
    position: 'absolute',
    top: ITEM_SIZE * 2,
    left: 0,
    right: 0,
    height: ITEM_SIZE,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: 'green',
    zIndex: 1,
  },
});
