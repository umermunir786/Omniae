import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '@/components/basic/Text';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

interface CustomCardProps {
  item: any;
  onPress: () => void;
  index?: number;
  rightIcon?: boolean;
  titleStyle?: any;
  rightIconImage?: any;
  component?: boolean;
}

const MyTripCard: React.FC<CustomCardProps> = ({
  item,
  rightIcon = true,
  onPress,
  index = 0,
  titleStyle,
  rightIconImage,
  component = false,
}) => {
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  const [favourite, setFavourite] = useState(false);
  // console.log('----->', item);
  // ✅ Slice text safely
  const getSlicedText = (text: string, maxLength: number) => {
    if (!text) return '';
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, {backgroundColor: colors.card}]}>
      {/* === Parent row with space-between === */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        {/* ==== Left Text + Icon Section ==== */}
        {item.icon && (
          <View>
            <Image
              source={item.icon}
              style={{
                width: wp(17),
                height: wp(17),
                borderRadius: wp(3),
                overflow: 'hidden',
                marginRight: wp(2),
              }}
              resizeMode="cover"
            />
            {item.insaurance && (
              <Image
                source={appIcons.greenShield}
                resizeMode="contain"
                style={{
                  width: heightPixel(26),
                  height: heightPixel(26),
                  position: 'absolute',
                  right: 0,
                  top: -heightPixel(10),
                }}
              />
            )}
          </View>
        )}
        <View
          style={{
            gap: item.icon ? heightPixel(15) : heightPixel(20),
            flexDirection: item.icon ? 'row' : 'column',
            flex: 1, // ✅ makes sure text takes equal horizontal space
          }}>
          {/* ==== Text Section ==== */}
          <View
            style={[{flex: 1, justifyContent: 'space-between'}, titleStyle]}>
            {item.titleIcon ? (
              <View
                style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
                <Text style={{lineHeight: 24}} size={16} font="medium">
                  {getSlicedText(item.title, 20)}
                </Text>
                <TouchableOpacity onPress={() => {}}>
                  <Image
                    source={item.titleIcon}
                    resizeMode="contain"
                    style={{width: heightPixel(24), height: heightPixel(24)}}
                  />
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={{lineHeight: 24}} size={16} font="medium">
                {getSlicedText(item.title, 25)}
              </Text>
            )}

            {/* ==== Conditional Rendering for type ==== */}
            {item.type === 'activity' ? (
              <>
                <Text
                  style={{lineHeight: 22, width: wp(60)}}
                  color={colors.gray600}
                  size={14}
                  font="thin">
                  {getSlicedText(item.subtitle, 28)}
                </Text>
                {item?.date && (
                  <Text
                    size={14}
                    font="medium"
                    color={theme === 'dark' ? colors.gold : colors.primary}>
                    Price:
                    <Text
                      style={{lineHeight: 22}}
                      color={colors.text}
                      size={14}
                      font="thin">
                      {item.price}
                    </Text>
                  </Text>
                )}
              </>
            ) : item.type === 'stay' ? (
              <>
                <Text
                  style={{lineHeight: 22, width: wp(65)}}
                  color={colors.gray600}
                  size={14}
                  font="thin">
                  {getSlicedText(item.city, 20)}
                  <Text
                    style={{lineHeight: 22}}
                    color={theme === 'dark' ? colors.gold : colors.primary}
                    size={14}
                    font="medium">
                    {getSlicedText(item.airport, 10)}
                  </Text>
                </Text>
                {item?.date && (
                  <Text font="thin">
                    <Text color={colors.gray600} size={14}>
                      {item.date}
                    </Text>
                    <Text
                      style={{lineHeight: 22}}
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.price}
                    </Text>
                    <Text
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.day}
                    </Text>
                    {item.night && (
                      <Text
                        size={12}
                        style={{lineHeight: 20}}
                        color={colors.gray600}>
                        {item.night}
                      </Text>
                    )}
                  </Text>
                )}
              </>
            ) : item?.type === 'trip' ? (
              <>
                <Text
                  style={{lineHeight: 22, width: wp(80)}}
                  color={colors.gray600}
                  size={14}
                  font="thin">
                  {getSlicedText(item.subtitle, 60)}
                </Text>
                {item?.date && (
                  <Text font="thin">
                    <Text color={colors.gray600} size={14}>
                      {item.date}
                    </Text>
                    <Text
                      style={{lineHeight: 22}}
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.price}
                    </Text>
                    <Text
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.day}
                    </Text>
                    {item.night && (
                      <Text
                        size={12}
                        style={{lineHeight: 20}}
                        color={colors.gray600}>
                        {item.night}
                      </Text>
                    )}
                  </Text>
                )}
              </>
            ) : (
              <>
                <Text
                  style={{lineHeight: 22, width: wp(65)}}
                  color={colors.gray600}
                  size={14}
                  font="thin">
                  {getSlicedText(item.city, 20)}
                  <Text
                    style={{lineHeight: 22}}
                    color={theme === 'dark' ? colors.gold : colors.primary}
                    size={14}
                    font="medium">
                    {getSlicedText(item.airport, 10)}
                  </Text>
                </Text>
                {item?.date && (
                  <Text font="thin">
                    <Text color={colors.gray600} size={14}>
                      {item.date}
                    </Text>
                    <Text
                      style={{lineHeight: 22}}
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.price}
                    </Text>
                    <Text
                      color={theme === 'dark' ? colors.gold : colors.primary}
                      size={14}
                      font="semiBold">
                      {item.day}
                    </Text>
                    {item.night && (
                      <Text
                        size={12}
                        style={{lineHeight: 20}}
                        color={colors.gray600}>
                        {item.night}
                      </Text>
                    )}
                  </Text>
                )}
              </>
            )}
          </View>
        </View>

        {/* ==== Right Icon (Space-between aligned) ==== */}
        <TouchableOpacity onPress={() => setFavourite(!favourite)}>
          <Image
            source={
              item.rightIconImage
                ? item.rightIconImage
                : appIcons.chevronRightThin
            }
            resizeMode="contain"
            style={{
              width: heightPixel(24),
              height: heightPixel(24),
              tintColor: item.rightIconImage
                ? theme === 'dark'
                  ? colors.gold
                  : colors.primary
                : theme === 'dark'
                  ? colors.gold
                  : colors.primary,
            }}
          />
        </TouchableOpacity>
      </View>
    </Pressable>
  );
};

export default MyTripCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginTop: heightPixel(15),
  },
});
