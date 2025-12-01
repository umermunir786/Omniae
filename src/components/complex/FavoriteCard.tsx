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
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import Spacer from '../basic/Spacer';

interface CustomCardProps {
  item: any;
  onPress: () => void;
  index?: number;
  rightIcon?: boolean;
  titleStyle?: any;
  rightIconImage?: any;
  component?: boolean;
}

const FavoriteCard: React.FC<CustomCardProps> = ({
  item,
  rightIcon = true,
  onPress,
  index = 0,
  titleStyle,
  rightIconImage,
  component = false,
}) => {
  const colors = useThemeColor();
  const [favourite, setFavourite] = useState(false);
  const globalTheme = getThemedGlobalStyles(colors);
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, {backgroundColor: colors.card}]}>
      <View style={[globalStyles.rowBetween]}>
        <View style={[{gap: heightPixel(20), flexDirection: 'row'}]}>
          <Image
            source={item.icon}
            style={{
              width: wp(17),
              height: wp(17),
              borderRadius: wp(3),
              overflow: 'hidden',
            }}
            resizeMode="cover"
          />
          <View style={[{flex: 1, justifyContent: 'center'}, titleStyle]}>
            <Text style={{width: wp(60)}} size={16} font="medium">
              {item.title.length > 23
                ? item.title.slice(0, 23) + '...'
                : item.title}
            </Text>

            {item?.location && (
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={appIcons.pinLocation}
                  style={{
                    height: heightPixel(22),
                    width: widthPixel(22),
                    tintColor: colors.primary,
                  }}
                />
                <Text font="thin" size={14} color={colors.gray600}>
                  {' ' + item.location}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
      {rightIcon && (
        <TouchableOpacity
          style={{
            alignSelf: 'flex-start',
            position: 'absolute',
            right: wp(3.5),
            top: hp(2),
          }}
          onPress={() => {
            setFavourite(!favourite);
          }}>
          <Image
            source={
              rightIconImage
                ? rightIconImage
                : favourite
                  ? appIcons.heartShine
                  : appIcons.heartFill
            }
            resizeMode="contain"
            style={{
              width: wp(5),
              height: wp(5),
            }}
          />
        </TouchableOpacity>
      )}
      <Spacer height={10} />
      <View style={globalTheme.spacer} />
      <Spacer height={15} />
      <View
        style={{
          gap: heightPixel(2),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        {item?.price && (
          <Text font="thin">
            <Text color={colors.primary} font="medium">
              Price:
            </Text>

            {' ' + item.price}
          </Text>
        )}
        {item?.date && (
          <Text font="thin">
            <Text color={colors.primary} font="medium">
              Date:
            </Text>

            {' ' + item.date}
          </Text>
        )}
      </View>
      <Spacer height={5} />
    </Pressable>
  );
};

export default FavoriteCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginTop: heightPixel(15),
  },
});
