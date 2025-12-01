import React from 'react';
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {Ionicons} from '@expo/vector-icons';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {TRAVEL_TIPS} from '@/constants/constants';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {fontPixel, heightPixel, widthPixel} from '@/services/responsive';

const TravelTips = () => {
  const colors = useThemeColor();

  const renderItem = ({item, index}: {item: any; index: number}) => {
    return (
      <LinearGradient
        colors={['#E0C7C6', '#C9A86B', '#153E36']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={[
          {
            borderRadius: heightPixel(18),
            padding: 2,

            marginTop: heightPixel(16),
          },
        ]}>
        <Pressable
          onPress={item.onPress}
          style={[
            globalStyles.rowBetween,
            styles.itemContainer,
            {backgroundColor: colors.card},
          ]}>
          <View style={[globalStyles.rowCenter, styles.contentContainer]}>
            <Image
              resizeMode="contain"
              source={item.icon}
              style={styles.iconImage}
            />
            <Text size={16}>{item.title}</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={fontPixel(20)}
            color={colors.text}
          />
        </Pressable>
      </LinearGradient>
    );
  };

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Travel Tips'} />
      <Spacer height={20} />
      <FlatList
        data={TRAVEL_TIPS}
        keyExtractor={KeyExtractor}
        contentContainerStyle={styles.listContainer}
        renderItem={renderItem}
      />
    </Wrapper>
  );
};

export default TravelTips;

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: heightPixel(20),
  },
  itemContainer: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    height: heightPixel(75),
  },
  contentContainer: {
    gap: heightPixel(20),
  },
  iconImage: {
    width: widthPixel(40),
    height: heightPixel(40),
  },
});
